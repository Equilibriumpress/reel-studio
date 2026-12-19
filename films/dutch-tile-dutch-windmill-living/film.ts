import {makeTileFilm} from '../../motion/custom-styles/dutch-tile-v1.1/film'
import {nativeAnidoodle} from '../../motion/anidoodle-native'
import {windmillMarks} from './art'
export const tileSpec={title:'The Dutch Windmill',seed:1762,marks:windmillMarks,seconds:45,ceramic:'aged' as const}
import {renderTile} from './engine'
export const {film,plan}=makeTileFilm(tileSpec)
film.meta.durationFrames=1650
film.meta.poster=1470
film.shots[0].end=1650
film.shots[0].draw=(c,f,e)=>renderTile(c,e,f,plan,1762,'aged')
const host=nativeAnidoodle(film)
export const prepare=host.prepare,beforeFrame=host.beforeFrame,draw=host.draw,release=host.release,createPreview=host.createPreview
