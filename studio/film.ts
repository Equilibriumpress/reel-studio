import {masters} from './masters'
import {examples} from './original-examples'
import type {Project,Scene} from './model'
import {at} from './model'
export type FilmFrame={ctx:CanvasRenderingContext2D,project:Project,scene:Scene,index:number,time:number,local:number,width:number,height:number}
export type FrameRequest={project:Project,scene:Scene,index:number,time:number,local:number,mode:'preview'|'export'|'thumbnail',signal?:AbortSignal,previewScale?:number,strictPreview?:boolean}
export type NativePreview={canvas:HTMLCanvasElement,draw:(frame:number)=>HTMLCanvasElement,release:()=>void}
export type FilmModule={createPreview?:(target:HTMLCanvasElement,scale:number)=>NativePreview,beforeFrame?:(request:FrameRequest)=>Promise<void>,release?:()=>void,draw:(frame:FilmFrame)=>void,prepare?:(project:Project)=>Promise<void>,audio?:(context:OfflineAudioContext,project:Project)=>void}
const loaders=import.meta.glob<FilmModule>('../films/*/film.ts')
for(const m of masters)loaders['../films/'+m.id+'/film.ts']=()=>import('./master-render')
for(const study of examples)loaders['../films/'+study.id+'/film.ts']=async()=> (await import('./native-examples')).make(study.id)
const modules=new Map<string,FilmModule>(),loading=new Map<string,Promise<FilmModule>>(),prepared=new Set<string>()
const key=(p:Project)=>'../films/'+p.id+'/film.ts'
export function hasFilm(p:Project){return p.renderer!=='custom'||Object.hasOwn(loaders,key(p))}
export function filmFor(p:Project):FilmModule|undefined{return p.renderer==='custom'?modules.get(p.id):undefined}
export async function loadFilm(p:Project):Promise<FilmModule|undefined>{if(p.renderer!=='custom')return;const old=modules.get(p.id);if(old)return old;let job=loading.get(p.id);if(!job){const load=loaders[key(p)];if(!load)throw Error('Missing custom film module: '+p.id);job=load().then(m=>{if(typeof m.draw!=='function')throw Error('Invalid film module: '+p.id);modules.set(p.id,m);return m});loading.set(p.id,job);void job.finally(()=>loading.delete(p.id)).catch(()=>{})}return job}
export function audioExpected(p:Project){return !!(p.voice||p.music||p.score||p.scenes.some(s=>s.sfx&&s.sfx!=='none')||filmFor(p)?.audio)}
export async function prepareFilm(p:Project){const m=await loadFilm(p);if(!m||prepared.has(p.id))return;await m.prepare?.(p);prepared.add(p.id)}
const queues=new Map<string,Promise<unknown>>()
export function enqueueFilm<T>(p:Project,work:()=>Promise<T>):Promise<T>{const previous=queues.get(p.id)||Promise.resolve();const task=previous.catch(()=>{}).then(work);queues.set(p.id,task);void task.finally(()=>{if(queues.get(p.id)===task)queues.delete(p.id)}).catch(()=>{});return task}
export function releaseFilm(p:Project){if(p.renderer!=='custom')return;void enqueueFilm(p,async()=>{prepared.delete(p.id);filmFor(p)?.release?.()}).catch(()=>{})}
export async function prepareFrame(p:Project,t:number,mode:FrameRequest['mode'],signal?:AbortSignal,previewScale?:number,strictPreview=false){if(signal?.aborted)throw new DOMException('Frame cancelled','AbortError');await prepareFilm(p);if(signal?.aborted)throw new DOMException('Frame cancelled','AbortError');const f=filmFor(p);if(f?.beforeFrame){const {scene,index,local}=at(p,t);await f.beforeFrame({project:p,scene,index,local,time:t,mode,signal,previewScale,strictPreview})}if(signal?.aborted)throw new DOMException('Frame cancelled','AbortError')}
