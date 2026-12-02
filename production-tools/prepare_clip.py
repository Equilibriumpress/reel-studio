"""Agent-side source media preparation, not final video rendering.
Usage: python production-tools/prepare_clip.py input.mp4 public/media/<film>/<clip> --source URL --license TERMS
Requires ffmpeg and ffprobe. Only run with explicit redistribution permission.
"""
import argparse, hashlib, json, math, pathlib, shutil, subprocess
p=argparse.ArgumentParser()
p.add_argument("input");p.add_argument("out");p.add_argument("--source",required=True);p.add_argument("--license",required=True);p.add_argument("--start",type=float,default=0);p.add_argument("--seconds",type=float);p.add_argument("--fps",type=int,default=30)
a=p.parse_args()
if a.start<0 or a.fps!=30 or not a.source.strip() or not a.license.strip(): raise SystemExit("Require source, rights, nonnegative start and 30 fps")
if not shutil.which("ffmpeg") or not shutil.which("ffprobe"): raise SystemExit("ffmpeg and ffprobe required")
src=pathlib.Path(a.input).resolve()
out=pathlib.Path(a.out).resolve()
if out.exists(): raise SystemExit("Use a new empty revision folder; do not overwrite")
def run(args): return subprocess.run(args,check=True)
def digest(path):
    h=hashlib.sha256()
    with path.open("rb") as file:
        for chunk in iter(lambda:file.read(1024*1024),b""): h.update(chunk)
    return h.hexdigest()
probe=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(src)]))
video=next((x for x in probe["streams"] if x["codec_type"]=="video"),None)
if not video: raise SystemExit("No video track")
duration=float(probe["format"]["duration"])-a.start
seconds=a.seconds if a.seconds is not None else duration
if not math.isfinite(seconds) or seconds<=0 or seconds>duration+.02 or seconds>60: raise SystemExit("Invalid clip duration (max 60s)")
count=math.floor(seconds*a.fps+1e-6)
if count<1: raise SystemExit("No complete frames")
seconds=count/a.fps
out.mkdir(parents=True)
base=["ffmpeg","-v","error","-nostdin","-ss",str(a.start),"-i",str(src),"-t",str(seconds)]
try:
    run(base+["-an","-vf","fps=30","-frames:v",str(count),"-start_number","0","-q:v","2",str(out/"%06d.jpg")])
    frames=sorted(out.glob("*.jpg"))
    if len(frames)!=count or any(f.name!=f"{i:06d}.jpg" for i,f in enumerate(frames)): raise RuntimeError("Frame inventory mismatch")
    has_audio=any(x["codec_type"]=="audio" for x in probe["streams"])
    if has_audio: run(base+["-vn","-af","apad","-ac","2","-ar","48000","-c:a","pcm_s16le",str(out/"audio.wav")])
    if has_audio and not (out/"audio.wav").is_file(): raise RuntimeError("Source audio lost")
    manifest={"source":a.source,"license":a.license,"sourceSha256":digest(src),"start":a.start,"duration":seconds,"frames":{"pattern":"{frame}.jpg","count":count,"fps":30},"audioRequired":has_audio,"audioUrl":"audio.wav" if has_audio else None,"files":[{"path":x.name,"sha256":digest(x)} for x in sorted(out.iterdir()) if x.is_file()]}
    (out/"manifest.json").write_text(json.dumps(manifest,indent=2))
    print(json.dumps(manifest,indent=2))
except Exception:
    shutil.rmtree(out)
    raise
