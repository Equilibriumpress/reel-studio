"""Run retained upstream measurement and technical verification on a supplied real export.
Does not start rendering or use Actions. Never substitute a source fixture for a final film.
"""
import argparse,json,pathlib,subprocess,sys
ROOT=pathlib.Path(__file__).resolve().parent.parent
a=argparse.ArgumentParser()
a.add_argument("project");a.add_argument("video");a.add_argument("--out",required=True);a.add_argument("--audio",choices=["required","silent","optional"],required=True);a.add_argument("--zones",action="store_true");a.add_argument("--elements");a.add_argument("--captions");a.add_argument("--roi",help="Upstream measure.py ROI syntax; for a manually selected motion region");a.add_argument("--curve-start",type=float,default=0);a.add_argument("--curve-end",type=float,default=1)
p=a.parse_args()
project=json.loads(pathlib.Path(p.project).read_text());duration=sum(x["seconds"] for x in project["scenes"])
video=pathlib.Path(p.video).resolve();out=pathlib.Path(p.out)
if out.exists():raise SystemExit("Choose a new evidence directory")
if not video.is_file():raise SystemExit("Supply an actual exported MP4")
out.mkdir(parents=True)
results={}
def run(name,path,args):
    cmd=[sys.executable,str(ROOT/path),*map(str,args)]
    try:
        r=subprocess.run(cmd,capture_output=True,text=True,timeout=900)
        (out/(name+".stdout")).write_text(r.stdout);(out/(name+".stderr")).write_text(r.stderr)
        results[name]={"status":"passed" if r.returncode==0 else "failed","returncode":r.returncode}
    except Exception as e:results[name]={"status":"blocked","detail":str(e)}
verify="skills/production/scripts/verify_export.py";measure="skills/production/scripts/measure.py"
run("verify",verify,[video,"--width",1080,"--height",1920,"--fps",30,"--duration",duration,"--audio",p.audio])
run("probe",measure,["probe",video])
run("cuts",measure,["cuts",video])
run("frames",measure,["frames",video,"--max",16,"--out",out/"frames.jpg"])
if p.roi:run("curve",measure,["curve",video,"--start",p.curve_start,"--end",p.curve_end,"--roi",p.roi])
else:results["curve"]={"status":"not_run","detail":"No observed ROI supplied"}
if p.zones:
    options=[video,"--platform","universal","--out-dir",out/"zones"]
    if p.elements:options+=["--elements",p.elements]
    if p.captions:options+=["--captions",p.captions]
    run("zones","skills/qa-delivery/scripts/zone_check.py",options)
else:results["zones"]={"status":"not_run","detail":"Visual inspection/declared boxes preferred; explicit --zones invokes upstream OCR"}
for k in ["visual_review","normal_speed_playback","listening","creative_approval"]:results[k]={"status":"not_run","detail":"Manual evidence required; not implied by tool output"}
report={"project":project["id"],"video":str(video),"duration_expected":duration,"checks":results}
(out/"report.json").write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
if any(v["status"] in ["failed","blocked"] for v in results.values()):sys.exit(1)
