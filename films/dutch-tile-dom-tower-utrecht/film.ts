import type {Film} from '../../.anidoodle-generated/engine/src/canvas-core/film'
import {renderTile,schedule} from '../../motion/custom-styles/dutch-tile/engine'
import {nativeAnidoodle} from '../../motion/anidoodle-native'
import {domMarks} from './art'
const frames=1350,ops=schedule(domMarks(),frames)
const film:Film={meta:{title:"The Dom Tower of Utrecht",W:1080,H:1920,fps:30,bpm:120,durationFrames:frames,kind:'drawing',raster:'cpu',poster:1349,holds:[[1260,1350,'Finished tile']]},assets:{images:{}},shots:[{id:'painting',start:0,end:frames,draw:(c,f,e)=>renderTile(c,e,f,ops,11232)}]}
const host=nativeAnidoodle(film)
export const prepare=host.prepare,beforeFrame=host.beforeFrame,draw=host.draw,release=host.release,createPreview=host.createPreview
