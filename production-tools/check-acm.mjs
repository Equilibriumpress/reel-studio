// The existing Pages build runs this bounded source/actual-browser smoke check.
// Not the full Anidoodle gate, not a new Action. No browser dependency or service in the viewer.
import {build} from 'esbuild';
import {writeFile,readFile,mkdir,mkdtemp,rm} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {spawn,execFileSync} from 'node:child_process';
import {createServer} from 'node:http';
import {tmpdir} from 'node:os';
const root=fileURLToPath(new URL('../',import.meta.url)),dir=join(root,'.anidoodle-generated'),report={scope:'Original validate, original caption rules and sampled native-host frames; not full motion gate or MP4 delivery',source:null,browser:null};
const src=`
import {masters,acmEvidence,miraRainPose,shopMix} from '../motion/acm-films';
import {sourceQA as tileSourceQA} from '../production-tools/dutch-tile-qa';
import {validate} from './engine/src/canvas-core/film';
import {readingTime} from './engine/tools/textrules.mjs';
import {mira} from './engine/src/canvas-core/characters/mira';
const films=masters.map(f=>({title:f.meta.title,width:f.meta.W,height:f.meta.H,frames:f.meta.durationFrames,errors:validate(f),reading:readingTime(f.meta.captions,f.meta.fps)}));
if(films.some(f=>f.errors.length||f.width!==1080||f.height!==1920||f.reading.status!=='PASS'))throw Error(JSON.stringify(films));
let validPoses=0;const poseIssues=[];for(let f=0;f<1800;f+=15){try{mira.pose(miraRainPose(f));validPoses++}catch(e){poseIssues.push({frame:f,error:String(e)})}}
let music;try{const m=shopMix(48000);music={frames:m.L.length,finite:m.L.every(Number.isFinite)&&m.R.every(Number.isFinite),lufs:m.lufs,dbtp:m.dbtp,ok:m.ok,cues:m.audibility.map(x=>({kind:x.kind,ok:x.ok,marginDb:x.marginDb})),harsh:m.harshness.map(x=>({kind:x.kind,ok:x.ok}))}}catch(e){music={error:String(e)}}
export const result={films,validPoses,poseIssues,evidence:acmEvidence,music,dutchTile:tileSourceQA()};
`;
await writeFile(join(dir,'acm-check-source.ts'),src);await build({entryPoints:[join(dir,'acm-check-source.ts')],outfile:join(dir,'acm-check-source.mjs'),bundle:true,platform:'node',format:'esm',target:'node22',logLevel:'warning'});
report.source=(await import(pathToFileURL(join(dir,'acm-check-source.mjs')).href)).result;console.log('ACM_SOURCE '+JSON.stringify(report.source));
const entry=`
import {masters} from '../motion/acm-films';
import {browserQA as tileBrowserQA} from '../production-tools/dutch-tile-qa';
(globalThis as any).runDutchTile=tileBrowserQA;
import {nativeAnidoodle} from '../motion/anidoodle-native';
import {createArtRenderer} from '../motion/anidoodle-workbench';
import {film as printFilm,createPreview as printPreview} from '../films/printed-journeys-001-amsterdam-in-the-rain/film';
import {safeZoneHits} from './engine/tools/textrules.mjs';
const canvas=document.createElement('canvas');canvas.width=270;canvas.height=480;document.body.appendChild(canvas);
const c=canvas.getContext('2d',{willReadFrequently:true})!;
function snapshot(){return new Uint8ClampedArray(c.getImageData(0,0,270,480).data)}
function diff(a:Uint8ClampedArray,b:Uint8ClampedArray){let changed=0,opaque=0;for(let i=0;i<a.length;i+=4){if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>12)changed++;if(b[i+3]===255)opaque++}return {changed:changed/(a.length/4),opaque:opaque/(a.length/4)}}
function exact(a:Uint8ClampedArray,b:Uint8ClampedArray){return a.every((v,i)=>v===b[i])}
(globalThis as any).runACM=async()=>{const out=[];for(const film of masters){let host:ReturnType<typeof nativeAnidoodle>|undefined;try{host=nativeAnidoodle(film);await host.prepare();const n=film.meta.durationFrames,frames=[0,Math.floor(n*.33),Math.floor(n*.68),n-1],probes:any[]=[];let current=0;const times:number[]=[];(globalThis as any).__ANIDOODLE_PROBE__=(r:any)=>probes.push({...r,frame:current});
async function draw(f:number){current=f;await host!.beforeFrame({mode:'thumbnail'} as any);c.setTransform(.25,0,0,.25,0,0);c.clearRect(0,0,1080,1920);const t=performance.now();host!.draw({ctx:c,time:f/30} as any);times.push(Math.round(performance.now()-t));return snapshot()}
const shots=[];let first=await draw(frames[0]),prev=first;for(const f of frames.slice(1)){const p=await draw(f);shots.push({frame:f,...diff(prev,p)});prev=p}
const repeated=await draw(frames[0]);const cold=exact(first,repeated);const adjacent=await draw(Math.min(n-1,frames[1]+1)),base=await draw(frames[1]);out.push({title:film.meta.title,frames,shots,repeatedIdentical:cold,adjacentChanged:diff(adjacent,base).changed,safeZones:safeZoneHits(probes,270,480),drawMs:times});}catch(e){out.push({title:film.meta.title,error:String(e),stack:String((e as Error).stack).slice(0,800)})}finally{delete (globalThis as any).__ANIDOODLE_PROBE__;host?.release()}}return out}

(globalThis as any).runProductionPreview=async()=>{
 const out=[];const cases=[{film:masters[0],frames:[240,241,242,449,450,451,660,661,662,1350,1351,1352]},{film:masters[6],frames:[477,478,479,480,481,482,900,901,902,1380,1381,1382]},{film:printFilm,frames:[120,121,122,479,480,490,575,580,581,1149,1150,1155],factory:printPreview},{film:masters[4],frames:[240,241,242,449,450,451,1140,1141,1142,1300,1301,1302],assetAware:true}];
 for(const item of cases){const samples:any[]=[];const reference:Uint8ClampedArray[]=[];for(const mode of ['composite-exact','direct-exact','direct-preview']){let release=()=>{};try{const W=360,H=640,k=1/3,canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;document.body.appendChild(canvas);const start=performance.now();let draw:(n:number)=>Promise<void>;if(mode==='composite-exact'){const host=nativeAnidoodle(item.film);await host.prepare();const c=canvas.getContext('2d',{willReadFrequently:true})!;draw=async n=>{await host.beforeFrame({mode:'preview',strictPreview:true,previewScale:k,time:n/30} as any);c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,1080,1920);host.draw({ctx:c,time:n/30} as any)};release=()=>{host.release();canvas.remove()}}else{const host=nativeAnidoodle(item.film);if(item.assetAware&&mode==='direct-exact'){canvas.remove();samples.push({mode,skipped:'Verified assets require native host; exact composite is reference'});continue}await host.prepare();const art=mode==='direct-preview'?(item.factory??host.createPreview)(canvas,k):createArtRenderer(item.film,k,canvas);draw=async n=>{art.draw(n)};release=()=>{art.release();host.release();canvas.remove()}}
 const c=canvas.getContext('2d')!;await draw(0);c.getImageData(0,0,W,H);const initMs=Math.round(performance.now()-start),ms:number[]=[],changed:number[]=[];
 for(const [i,n] of item.frames.entries()){const t=performance.now();await draw(n);const pixels=c.getImageData(0,0,W,H).data;ms.push(Math.round(performance.now()-t));if(mode==='composite-exact')reference.push(pixels);else{let diff=0;for(let j=0;j<pixels.length;j+=4)if(Math.abs(pixels[j]-reference[i][j])+Math.abs(pixels[j+1]-reference[i][j+1])+Math.abs(pixels[j+2]-reference[i][j+2])>30)diff++;changed.push(Math.round(diff/(W*H)*10000)/100)}}
 const sorted=[...ms].sort((a,b)=>a-b);samples.push({mode,initMs,medianMs:sorted[Math.floor(sorted.length/2)],p95Ms:sorted[Math.ceil(sorted.length*.95)-1],frames:item.frames,ms,changedPercent:changed})
 }catch(e){samples.push({mode,error:String(e)})}finally{release()}}
 out.push({title:item.film.meta.title,samples})}
 return out
}
`;
const browserEntry=join(dir,'acm-browser.ts'),bundle=join(dir,'acm-browser.js');await writeFile(browserEntry,entry);await build({entryPoints:[browserEntry],outfile:bundle,bundle:true,platform:'browser',format:'iife',target:'chrome120',define:{'import.meta.env.BASE_URL':JSON.stringify('/')},logLevel:'warning'});
let chrome=process.env.CHROME_BIN;for(const name of ['google-chrome','chromium','chromium-browser'])if(!chrome){try{chrome=execFileSync('which',[name],{encoding:'utf8'}).trim()}catch{}}
if(!chrome||!existsSync(chrome)){report.browser={status:'not_run',reason:'No installed Chrome binary'};}else{
const profile=await mkdtemp(join(tmpdir(),'acm-chrome-'));let server,child,socket;
try{
server=createServer(async(req,res)=>{try{const p=new URL(req.url,'http://127.0.0.1').pathname;if(p==='/'){res.setHeader('content-type','text/html');res.end('<!doctype html><meta charset="utf-8"><body><script src="/qa.js"></script>');return}if(p==='/qa.js'){res.setHeader('content-type','text/javascript');res.end(await readFile(bundle));return}const file=resolve(root,'public','.'+p);if(!file.startsWith(resolve(root,'public')+'/'))throw Error('bad path');res.setHeader('content-type',extname(file)==='.json'?'application/json':extname(file)==='.ttf'?'font/ttf':'image/svg+xml');res.end(await readFile(file))}catch(e){res.statusCode=404;res.end('Missing asset')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/';
child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});const sleep=ms=>new Promise(r=>setTimeout(r,ms));let port;for(let i=0;i<100;i++){try{port=(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0];break}catch{await sleep(100)}}if(!port)throw Error('Chrome did not start');const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();const page=pages.find(p=>p.type==='page');socket=new WebSocket(page.webSocketDebuggerUrl);await new Promise((ok,no)=>{socket.onopen=ok;socket.onerror=no});let id=0;const calls=new Map();socket.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&calls.has(m.id)){const {ok,no,timer}=calls.get(m.id);calls.delete(m.id);clearTimeout(timer);m.error?no(Error(JSON.stringify(m.error))):ok(m.result)}};
const call=(method,params={},timeout=15000)=>new Promise((ok,no)=>{const n=++id,timer=setTimeout(()=>{calls.delete(n);no(Error('CDP timeout '+method))},timeout);calls.set(n,{ok,no,timer});socket.send(JSON.stringify({id:n,method,params}))});
await call('Page.navigate',{url});let loaded=false;for(let i=0;i<100;i++){try{const v=await call('Runtime.evaluate',{expression:'typeof globalThis.runACM === "function"',returnByValue:true});if(v.result?.value){loaded=true;break}}catch{}await sleep(100)}if(!loaded)throw Error('Browser bundle failed to initialise');
const result=await call('Runtime.evaluate',{expression:'globalThis.runACM()',awaitPromise:true,returnByValue:true},180000);if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));report.browser={status:'sampled',chrome:execFileSync(chrome,['--version'],{encoding:'utf8'}).trim(),width:270,height:480,films:result.result.value};const perf=await call('Runtime.evaluate',{expression:'globalThis.runProductionPreview()',awaitPromise:true,returnByValue:true},180000);if(perf.exceptionDetails)throw Error(JSON.stringify(perf.exceptionDetails));report.browser.productionPreview={width:360,height:640,scope:'Sampled same-source frames with readback, not continuous playback or iPad',films:perf.result.value};console.log('PRODUCTION_PREVIEW '+JSON.stringify(report.browser.productionPreview));const tile=await call('Runtime.evaluate',{expression:'globalThis.runDutchTile()',returnByValue:true},180000);if(tile.exceptionDetails)throw Error(JSON.stringify(tile.exceptionDetails));report.browser.dutchTile=tile.result.value;console.log('DUTCH_TILE '+JSON.stringify(report.browser.dutchTile));
}catch(e){report.browser={status:'failed',error:String(e)}}finally{socket?.close();child?.kill('SIGTERM');if(server)await new Promise(r=>server.close(r));await rm(profile,{recursive:true,force:true}).catch(()=>{})}}
console.log('ACM_BROWSER '+JSON.stringify(report.browser));await mkdir(join(root,'public/licenses/anidoodle'),{recursive:true});await writeFile(join(root,'public/licenses/anidoodle/acm-validation.json'),JSON.stringify(report,null,2));
