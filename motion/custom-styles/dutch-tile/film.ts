import type {Film} from '../../../.anidoodle-generated/engine/src/canvas-core/film'
import {createSubject,type Subject} from './subjects'
import {renderTile,schedule} from './engine'
export function makeTileFilm(subject:Subject,title:string,seconds=36):Film{
 const frames=seconds*30;if(!Number.isSafeInteger(frames)||frames<300)throw Error('Invalid Dutch Tile duration')
 const ops=schedule(createSubject(subject),frames),seed=subject==='canal'?101:subject==='ship'?203:307
 return {meta:{title,W:1080,H:1920,fps:30,bpm:120,durationFrames:frames,kind:'drawing',raster:'cpu',poster:frames-1,holds:[[frames-90,frames,'Finished tile']]},assets:{images:{}},shots:[{id:'painting',start:0,end:frames,draw:(c,f,e)=>renderTile(c,e,f,ops,seed)}]}
}
