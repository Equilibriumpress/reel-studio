import type {Project} from './model'
import {preload,renderAsync} from './render'
import {releaseFilm,enqueueFilm} from './film'
export type Quality='auto'|'performance'|'balanced'|'high'
export type PreviewFrame={index:number,image:ImageBitmap|HTMLCanvasElement,ms:number}
export function disposeFrame(f:PreviewFrame){if('close' in f.image)f.image.close();else f.image.width=f.image.height=1}
const workerEligible=(p:Project)=>p.renderer==='custom'&&/^(acm-|ani-|printed-journeys-|dt-lab-)/.test(p.id)
export function previewSize(q:Quality,p:Project){return q==='high'?720:q==='balanced'?540:q==='performance'?360:workerEligible(p)||/^(ani-|aal-|history-of-|map-)/.test(p.id)?360:540}
const yieldUI=()=>new Promise<void>(r=>setTimeout(r,0))
export class PreviewSession{
 private worker?:Worker
 private seq=0
 private pending=new Map<number,{ok:(v:any)=>void,no:(e:Error)=>void,timer:ReturnType<typeof setTimeout>}>()
 private scratch?:HTMLCanvasElement
 private closed=false
 private mainUsed=false
 private preparing?:Promise<void>
 private closing?:Promise<void>
 private ac=new AbortController()
 private task:Promise<unknown>=Promise.resolve()
 backend='Main thread'
 readonly width:number
 readonly height:number
 constructor(private p:Project,quality:Quality,private safe:boolean,private strictPreview=false){this.width=previewSize(quality,p);this.height=this.width*16/9}
 private rejectAll(e:Error){for(const p of this.pending.values()){clearTimeout(p.timer);p.no(e)}this.pending.clear()}
 private dropWorker(){this.worker?.terminate();this.worker=undefined;this.rejectAll(Error('Preview worker closed'))}
 private call(m:any,timeout=45000):Promise<any>{return new Promise((ok,no)=>{const id=++this.seq;const timer=setTimeout(()=>{this.pending.delete(id);no(Error('Preview worker timed out'))},timeout);this.pending.set(id,{ok,no,timer});try{this.worker!.postMessage({...m,id})}catch(e){clearTimeout(timer);this.pending.delete(id);no(e)}})}
 prepare(){return this.preparing??=this.open()}
 private async open(){if(this.closed)throw Error('Preview closed');if(workerEligible(this.p)&&typeof Worker!=='undefined'&&typeof OffscreenCanvas!=='undefined'){try{this.worker=new Worker(new URL('./preview.worker.ts',import.meta.url),{type:'module'});this.worker.onmessage=({data:m})=>{const p=this.pending.get(m.id);if(!p){m.bitmap?.close();return}this.pending.delete(m.id);clearTimeout(p.timer);m.ok?p.ok(m):p.no(Error(m.error))};this.worker.onerror=e=>this.rejectAll(Error(e.message||'Preview worker failed'));await this.call({type:'init',project:this.p,page:location.href,width:this.width,height:this.height});this.backend='Worker';return}catch(e){this.dropWorker();if(this.closed)throw e;this.backend='Main thread (worker fallback)'}}
 this.mainUsed=true;await preload(this.p);if(this.closed)throw Error('Preview closed');this.scratch=document.createElement('canvas');this.scratch.width=this.width;this.scratch.height=this.height}
 frame(index:number,valid:()=>boolean=()=>true):Promise<PreviewFrame>{const job=this.task.catch(()=>{}).then(async()=>{if(this.closed||!valid())throw Error('Preview frame superseded');const t=index/30;if(this.worker){try{const m=await this.call({type:'frame',time:t,safe:this.safe,strictPreview:this.strictPreview});if(this.closed){m.bitmap.close();throw Error('Preview closed')}return {index,image:m.bitmap as ImageBitmap,ms:m.ms as number}}catch(e){if(this.closed)throw e;this.dropWorker();this.backend='Main thread (worker fallback)';this.mainUsed=true;await preload(this.p);this.scratch=document.createElement('canvas');this.scratch.width=this.width;this.scratch.height=this.height}}
 await yieldUI();if(this.closed||!valid())throw Error('Preview frame superseded');const start=performance.now(),c=this.scratch!;await renderAsync(c,this.p,t,this.safe,'preview',this.ac.signal,this.width/1080,this.strictPreview);if(this.closed)throw Error('Preview closed');let image:ImageBitmap|HTMLCanvasElement;try{image=await createImageBitmap(c)}catch{const copy=document.createElement('canvas');copy.width=c.width;copy.height=c.height;copy.getContext('2d')!.drawImage(c,0,0);image=copy}const f={index,image,ms:performance.now()-start};if(this.closed){disposeFrame(f);throw Error('Preview closed')}return f});this.task=job;return job}
 close(){if(this.closing)return this.closing;this.closed=true;this.ac.abort();this.dropWorker();this.closing=(async()=>{await this.preparing?.catch(()=>{});await this.task.catch(()=>{});if(this.scratch){this.scratch.width=this.scratch.height=1;this.scratch=undefined}if(this.mainUsed){releaseFilm(this.p);await enqueueFilm(this.p,async()=>{})}})();return this.closing}
}
