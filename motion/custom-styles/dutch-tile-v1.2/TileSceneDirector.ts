import type {Film} from '../../../.anidoodle-generated/engine/src/canvas-core/film'
export function direct(film:Film, scenes:{id:string,seconds:number}[],draw:Film['shots'][number]['draw']){
 let start=0
 film.shots=scenes.map(({id,seconds})=>{const end=start+seconds*30
 const shot={id,start,end,draw};start=end;return shot})
 film.meta.durationFrames=start
}