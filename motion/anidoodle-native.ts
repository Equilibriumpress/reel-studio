// Native portrait host for new productions only. Upstream art and film runtime untouched.
import {renderFrame,validate,type Film} from '../.anidoodle-generated/engine/src/canvas-core/film'
import type {Env,Layer} from '../.anidoodle-generated/engine/src/canvas-core/core'
import type {FrameRequest,FilmFrame} from '../studio/film'
import {createArtRenderer} from './anidoodle-workbench'
import {markInteractive} from './production-preview-mode'
import {schedulePCM} from './anidoodle-adapter'
import {disposeAnidoodleCache} from './anidoodle-cache'
type AssetRecord={sha256:string,bytes:number,source:string,license:string}
type Manifest=Record<string,AssetRecord>
let assetBase:string|undefined
export function setNativeAssetBase(url:string){assetBase=url}
const BASE=()=>new URL(import.meta.env.BASE_URL,assetBase||location.href)
const makeCanvas=(w:number,h:number)=>{const c=typeof document==='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas');c.width=w;c.height=h;return c}
const fontSet=()=>typeof document!=='undefined'?document.fonts:(globalThis as any).fonts
async function verified(path:string,manifest:Manifest){if(!/^[a-zA-Z0-9_./-]+$/.test(path)||path.split('/').includes('..')||path.startsWith('/')||!manifest[path])throw Error('Undeclared Anidoodle asset '+path);const url=new URL(path,BASE());if(url.origin!==location.origin||!url.href.startsWith(BASE().href))throw Error('Asset must be same-origin');const r=await fetch(url,{signal:AbortSignal.timeout(20000),redirect:'error'});if(!r.ok)throw Error('Asset HTTP '+r.status+' '+path);const bytes=await r.arrayBuffer(),m=manifest[path];if(bytes.byteLength!==m.bytes||bytes.byteLength>24*1024*1024)throw Error('Asset size mismatch '+path);const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(digest!==m.sha256)throw Error('Asset hash mismatch '+path);return bytes}
export function nativeAnidoodle(film:Film,warmPreview?:(env:Env,frame:number)=>void){
const problems=validate(film);if(problems.length)throw Error(film.meta.title+': '+problems.join('; '));if(film.meta.W!==1080||film.meta.H!==1920)throw Error('Cinema Masters must be authored natively at 1080 x 1920')
let root:HTMLCanvasElement|OffscreenCanvas|undefined,env:Env|undefined,scale=0,last=-1,prepared=false,pending:Promise<void>|undefined;const images=new Map<string,ImageBitmap|HTMLImageElement>(),fonts:FontFace[]=[]
async function prepare(){if(prepared)return;if(pending)return pending;pending=(async()=>{try{const paths=[...Object.values(film.assets.images),...Object.values(film.assets.fonts||{})];if(paths.length){const res=await fetch(new URL('licenses/anidoodle/assets.json',BASE()),{signal:AbortSignal.timeout(15000)});if(!res.ok)throw Error('Missing Anidoodle asset manifest');const manifest:Manifest=await res.json();for(const [name,path] of Object.entries(film.assets.images)){const b=await verified(path,manifest);const blob=new Blob([b],{type:path.endsWith('.svg')?'image/svg+xml':path.endsWith('.png')?'image/png':'image/jpeg'});let bmp:ImageBitmap|HTMLImageElement;try{bmp=await createImageBitmap(blob)}catch{if(typeof document==='undefined')throw Error('Image decoder unavailable in preview worker');const u=URL.createObjectURL(blob);try{const img=new Image();img.src=u;await img.decode();bmp=img}finally{URL.revokeObjectURL(u)}}images.set(name,bmp)}for(const [family,path] of Object.entries(film.assets.fonts||{})){const b=await verified(path,manifest);const font=new FontFace(family,b);await font.load();if(!fontSet())throw Error('Worker font set unavailable');fontSet().add(font);fonts.push(font)}}prepared=true}catch(e){release();throw e}})();try{await pending}finally{pending=undefined}}
function surface(w:number,h:number):Layer{const c=makeCanvas(Math.max(1,Math.round(w)),Math.max(1,Math.round(h)));const ctx=c.getContext('2d',{willReadFrequently:film.meta.raster==='cpu'}) as CanvasRenderingContext2D|null;if(!ctx)throw Error('No 2D canvas');return {canvas:c,ctx}}
let interactive=false
function allocate(k:number,fast=false){if(env&&scale===k&&interactive===fast)return;interactive=fast;disposeAnidoodleCache(env);last=-1;if(root){root.width=root.height=1}scale=k;const l=surface(film.meta.W*k,film.meta.H*k);root=l.canvas as HTMLCanvasElement|OffscreenCanvas;env={W:film.meta.W,H:film.meta.H,scale:k,cache:new Map(),canvas:surface,image:name=>images.get(name),root:true,webgl:(w,h)=>makeCanvas(w,h)};if(fast)markInteractive(env)}
async function beforeFrame(r:FrameRequest){await prepare();allocate(r.mode==='export'?1:r.mode==='thumbnail'?.25:r.previewScale??.5,r.mode==='preview'&&!r.strictPreview);if(warmPreview&&env&&r.mode==='preview'&&!r.strictPreview)warmPreview(env,Math.max(0,Math.min(film.meta.durationFrames-1,Math.floor(r.time*film.meta.fps+1e-6))))}
function draw({ctx,time}:FilmFrame){if(!root||!env)throw Error('Native Anidoodle film not prepared');const n=Math.max(0,Math.min(film.meta.durationFrames-1,Math.floor(time*film.meta.fps+1e-6)));if(last!==n){if(renderFrame(film,root.getContext('2d')! as CanvasRenderingContext2D,n,env)===null)throw Error('Missing source frame '+n);last=n}ctx.drawImage(root,0,0,1080,1920)}
function release(){disposeAnidoodleCache(env);last=-1;env=undefined;if(root){root.width=root.height=1}root=undefined;images.forEach(i=>{if('close'in i)i.close()});images.clear();fonts.forEach(f=>fontSet()?.delete(f));fonts.length=0;prepared=false;scale=0}
function createPreview(target:HTMLCanvasElement,k:number){return createArtRenderer(film,k,target,{interactive:true,warm:warmPreview})}
const supportsDirect=!Object.keys(film.assets.images).length&&!Object.keys(film.assets.fonts||{}).length
return {prepare,beforeFrame,draw,release,createPreview:supportsDirect?createPreview:undefined,...(film.audio?{audio:(ctx:OfflineAudioContext)=>schedulePCM(ctx,film.audio!(ctx.sampleRate),film.meta.durationFrames/film.meta.fps)}:{})}
}
