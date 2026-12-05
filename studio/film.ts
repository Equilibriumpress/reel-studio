import type {Project,Scene} from './model'
import {at} from './model'
export type FilmFrame={ctx:CanvasRenderingContext2D,project:Project,scene:Scene,index:number,time:number,local:number,width:number,height:number}
export type FrameRequest={project:Project,scene:Scene,index:number,time:number,local:number,mode:'preview'|'export'|'thumbnail',signal?:AbortSignal,previewScale?:number}
export type FilmModule={beforeFrame?:(request:FrameRequest)=>Promise<void>,release?:()=>void,draw:(frame:FilmFrame)=>void,prepare?:(project:Project)=>Promise<void>,audio?:(context:OfflineAudioContext,project:Project)=>void}
const modules=import.meta.glob<FilmModule>('../films/*/film.ts',{eager:true})
export function filmFor(p:Project):FilmModule|undefined{if(p.renderer!=='custom')return;const m=modules['../films/'+p.id+'/film.ts'];if(!m||typeof m.draw!=='function')throw Error('Missing custom film module: '+p.id);return m}
export function audioExpected(p:Project){return !!(p.voice||p.music||p.score||p.scenes.some(s=>s.sfx&&s.sfx!=='none')||filmFor(p)?.audio)}
export async function prepareFilm(p:Project){await filmFor(p)?.prepare?.(p)}

const queues=new Map<string,Promise<unknown>>()
export function enqueueFilm<T>(p:Project,work:()=>Promise<T>):Promise<T>{const previous=queues.get(p.id)||Promise.resolve();const task=previous.catch(()=>{}).then(work);queues.set(p.id,task);void task.finally(()=>{if(queues.get(p.id)===task)queues.delete(p.id)}).catch(()=>{});return task}
export function releaseFilm(p:Project){if(!filmFor(p)?.release)return;void enqueueFilm(p,async()=>{filmFor(p)?.release?.()}).catch(()=>{})}
export async function prepareFrame(p:Project,t:number,mode:FrameRequest['mode'],signal?:AbortSignal,previewScale?:number){if(signal?.aborted)throw new DOMException('Frame cancelled','AbortError');const f=filmFor(p);if(f?.beforeFrame){const {scene,index,local}=at(p,t);await f.beforeFrame({project:p,scene,index,local,time:t,mode,signal,previewScale})}if(signal?.aborted)throw new DOMException('Frame cancelled','AbortError')}
