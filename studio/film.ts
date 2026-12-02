import type {Project,Scene} from './model'
export type FilmFrame={ctx:CanvasRenderingContext2D,project:Project,scene:Scene,index:number,time:number,local:number,width:number,height:number}
export type FilmModule={draw:(frame:FilmFrame)=>void,prepare?:(project:Project)=>Promise<void>,audio?:(context:OfflineAudioContext,project:Project)=>void}
const modules=import.meta.glob<FilmModule>('../films/*/film.ts',{eager:true})
export function filmFor(p:Project):FilmModule|undefined{if(p.renderer!=='custom')return;const m=modules['../films/'+p.id+'/film.ts'];if(!m||typeof m.draw!=='function')throw Error('Missing custom film module: '+p.id);return m}
export function audioExpected(p:Project){return !!(p.voice||p.music||p.score||p.scenes.some(s=>s.sfx&&s.sfx!=='none')||filmFor(p)?.audio)}
export async function prepareFilm(p:Project){await filmFor(p)?.prepare?.(p)}
