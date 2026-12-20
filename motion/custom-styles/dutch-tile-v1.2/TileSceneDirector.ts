import type {Film} from '../../../.anidoodle-generated/engine/src/canvas-core/film'
export function direct(film:Film, scenes:{id:string,seconds:number}[],draw:Film['shots'][number]['draw']){
 let start=0
 film.shots=scenes.map(({id,seconds})=>{const end=start+seconds*30
 const offset=start
 const shot:Film['shots'][number]={id,start,end,draw:(ctx,local,env)=>draw(ctx,offset+local,env)};start=end;return shot})
 film.meta.durationFrames=start
}