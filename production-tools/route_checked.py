"""Run the retained upstream route tool with an explicit mode, provenance and cache.
No requests from viewer. Never label guessed geometry as a route.
"""
import argparse,json,pathlib,subprocess,sys,datetime,hashlib,math
ROOT=pathlib.Path(__file__).resolve().parent.parent
a=argparse.ArgumentParser()
a.add_argument("origin");a.add_argument("destination");a.add_argument("--mode",required=True,choices=["walk","bike","drive","fly"]);a.add_argument("--out",required=True);a.add_argument("--duration",type=float,default=10);a.add_argument("--style",choices=["light","dark","color"],default="light");a.add_argument("--labels",nargs=2);a.add_argument("--terrain",action="store_true");a.add_argument("--provider-attribution",required=True,help="Record actual router or airport data provenance")
p=a.parse_args()
out=pathlib.Path(p.out)
if out.exists():raise SystemExit("Cached output exists; use or review it rather than re-querying")
if not 0<p.duration<=60 or not p.provider_attribution.strip():raise SystemExit("Invalid duration or provenance")
if p.terrain and p.mode=="fly":raise SystemExit("No globe terrain")
raw=out.with_suffix(".raw.json")
cmd=[sys.executable,str(ROOT/"skills/animator/modes/map-route/scripts/route.py"),p.origin,p.destination,"--mode",p.mode,"--style",p.style,"--out",str(raw)]
if p.labels:cmd+=["--labels",*p.labels]
subprocess.run(cmd,check=True)
d=json.loads(raw.read_text())
if d["mode"]!=p.mode or len(d["route"])<2:raise SystemExit("Route mismatch")
if any(len(x)!=2 or not all(math.isfinite(v) for v in x) or abs(x[1])>85 for x in d["route"]):raise SystemExit("Invalid coordinate")
d["duration"]=p.duration
d["provenance"]=p.provider_attribution
d["attribution"]="© OpenStreetMap contributors · OpenFreeMap"+(" · "+p.provider_attribution if p.mode!="fly" else "")
if p.mode=="fly":d.pop("duration_s",None) # no scheduled flight time implied
if p.terrain:d["terrain"]={"tiles":["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],"attribution":"Mapzen / AWS Terrain Tiles (sources vary by location)","maxzoom":12,"exaggeration":1}
d["retrievedAt"]=datetime.datetime.now(datetime.timezone.utc).isoformat()
d["rawSha256"]=hashlib.sha256(raw.read_bytes()).hexdigest()
out.write_text(json.dumps(d,indent=2))
print("Review endpoint matches and rights before committing",out)
