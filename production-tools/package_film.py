"""Package a custom original film; explicit redistribution terms required."""
import argparse, hashlib, json, pathlib, re, zipfile, io
ROOT=pathlib.Path(__file__).resolve().parent.parent
a=argparse.ArgumentParser()
a.add_argument("id");a.add_argument("out");a.add_argument("--license-id",required=True);a.add_argument("--license-file",required=True)
args=a.parse_args()
if not re.fullmatch(r"[a-z0-9][a-z0-9-]*",args.id): raise SystemExit("Invalid film ID")
project=ROOT/"projects"/(args.id+".json");film=ROOT/"films"/args.id
p=json.loads(project.read_text())
if p.get("renderer")!="custom" or p.get("assets"): raise SystemExit("Custom films without embedded imported assets only")
if not (film/"film.ts").is_file(): raise SystemExit("Missing film source")
payload={}
def add(name,data,role): payload[name]=(data,role)
terms=pathlib.Path(args.license_file).read_bytes()
if not terms.strip() or not args.license_id.strip(): raise SystemExit("Explicit licence required")
add("LICENSE",terms,"license")
add("DESIGN.md",("# Design\n\n"+json.dumps(p["style"],indent=2)).encode(),"design")
add("MOTION.md",(film/"MOTION.md").read_bytes(),"motion")
add("presets/project.json",project.read_bytes(),"preset")
buf=io.BytesIO()
with zipfile.ZipFile(buf,"w",zipfile.ZIP_DEFLATED) as z:
    for folder in [film,ROOT/"motion",ROOT/"studio",ROOT/"LICENSES",ROOT/"public"/"media"/args.id]:
        for path in folder.rglob("*"):
            if path.is_file(): z.write(path,path.relative_to(ROOT).as_posix())
    for name in ["NOTICE","package.json","vite.config.ts","index.html","skills/recreate/assets/reconstruction.js"]:
        path=ROOT/name
        if path.is_file(): z.write(path,name)
    z.write(project,project.relative_to(ROOT).as_posix())
add("assets/reelcraft-source.zip",buf.getvalue(),"asset")
manifest={"specVersion":"0.2","name":args.id,"version":"1.0.0","description":p["title"],"license":args.license_id,"licenseFile":"LICENSE","motion":"MOTION.md","design":{"path":"DESIGN.md","format":"markdown"},"files":[{"path":name,"role":role,"sha256":hashlib.sha256(data).hexdigest()} for name,(data,role) in payload.items()],"extensions":{"org.reelcraft":{"project":"presets/project.json","source":"assets/reelcraft-source.zip"}}}
with zipfile.ZipFile(args.out,"w",zipfile.ZIP_DEFLATED) as z:
    for name,(data,role) in payload.items():z.writestr(name,data)
    z.writestr("motion-package.json",json.dumps(manifest,indent=2))
print(args.out)
