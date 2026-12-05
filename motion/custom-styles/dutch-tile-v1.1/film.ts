import type {Film} from '../../../.anidoodle-generated/engine/src/canvas-core/film'
import type {Mark} from './brushes'
import type {Ceramic} from './materials'
import {schedule,type Timing} from './timing'
import {renderTile} from './engine'
export type TileSpec={title:string,seed:number,marks:Mark[]|(()=>Mark[]),seconds?:number,ceramic?:Ceramic,timing?:Timing}
export function makeTileFilm(spec:TileSpec,exactRedraw=false){
 const frames=(spec.seconds??45)*30;if(!spec.title.trim()||!Number.isSafeInteger(spec.seed)||!Number.isSafeInteger(frames))throw Error('Invalid tile spec')
 const marks=typeof spec.marks==='function'?spec.marks():spec.marks
 // Snapshot caller-owned geometry so seek order cannot change a production.
 const plan=schedule(JSON.parse(JSON.stringify(marks)) as Mark[],frames,spec.timing),seed=spec.seed,ceramic=spec.ceramic??'ivory'
 const film:Film={meta:{title:spec.title,W:1080,H:1920,fps:30,bpm:120,durationFrames:frames,kind:'drawing',raster:'cpu',poster:frames-1,holds:[[frames-plan.hold,frames,'Finished tile']]},assets:{images:{}},shots:[{id:'painting',start:0,end:frames,draw:(c,f,e)=>renderTile(c,e,f,plan,seed,ceramic,exactRedraw)}]}
 return {film,plan}
}
