import {validate} from '../.anidoodle-generated/engine/src/canvas-core/film'
import {design} from '../motion/custom-styles/dutch-tile-v1.1/brushes'
import {makeTileFilm} from '../motion/custom-styles/dutch-tile-v1.1/film'
import {windmillMarks} from '../films/dutch-tile-dutch-windmill/art'
import {tileSpec,film,plan} from '../films/dutch-tile-dutch-windmill/film'
import {createArtRenderer} from '../motion/anidoodle-workbench'
export function sourceQA(){
 const errors=validate(film);if(errors.length)throw Error(errors.join('; '))
 if(plan.ops.length!==windmillMarks().length||plan.ops[0].from!==15||plan.ops.at(-1)?.to!==1260||plan.ops.some((o,i)=>o.to-o.from<2||(i>0&&o.from!==plan.ops[i-1].to)))throw Error('Tile schedule mismatch')
 const d=design(1);d.outline([[200,200],[600,600]]);const short=makeTileFilm({title:'Arbitrary subject',seed:1,marks:d.marks,seconds:10});if(short.plan.ops[0].to!==210||validate(short.film).length)throw Error('Empty phase redistribution failed')
 let rejected=false;try{makeTileFilm({title:'Over budget',seed:1,marks:Array.from({length:200},()=>d.marks[0]),seconds:10})}catch{rejected=true}if(!rejected)throw Error('Over budget accepted')
 const types=[...new Set(plan.ops.map(o=>o.mark.brush))];if(types.length!==5)throw Error('Brush proof incomplete')
 return {marks:plan.ops.length,brushes:types,frames:film.meta.durationFrames,hold:plan.hold,arbitrarySubject:true,overBudgetRejected:true}
}
export function browserQA(){
 const out=[];for(const scale of [.5,1]){const cached=createArtRenderer(film,scale),exact=createArtRenderer(makeTileFilm(tileSpec,true).film,scale);try{
 const sample=(a:ReturnType<typeof createArtRenderer>,f:number)=>{const t=performance.now(),c=a.draw(f),v=c.getContext('2d')!.getImageData(0,0,c.width,c.height).data;return {v,ms:Math.round((performance.now()-t)*100)/100}}
 const same=(a:Uint8ClampedArray,b:Uint8ClampedArray)=>a.every((v,i)=>v===b[i]);const seq=[0,420,810,1259,1349,810,420,1349],samples=[];let first:Uint8ClampedArray|undefined,last:Uint8ClampedArray|undefined
 for(const f of seq){const a=sample(cached,f),b=sample(exact,f);if(!same(a.v,b.v))throw Error('Cache/redraw mismatch '+scale+' frame '+f);if(f===0)first=a.v;if(f===1349){if(last&&!same(last,a.v))throw Error('Seek repeat mismatch');last=a.v}samples.push({frame:f,cachedMs:a.ms,redrawMs:b.ms})}
 if(!first||!last||same(first,last)||!same(last,sample(cached,1260).v))throw Error('Reveal or final hold failed')
 out.push({scale,samples,exactParity:true,hold:true,seekRepeat:true})
 }finally{cached.release();exact.release()}}return out
}
