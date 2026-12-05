import {makeTileFilm} from '../../motion/custom-styles/dutch-tile-v1.1/film'
import {nativeAnidoodle} from '../../motion/anidoodle-native'
import {windmillMarks} from './art'
export const tileSpec={title:'The Dutch Windmill',seed:1762,marks:windmillMarks,seconds:45,ceramic:'aged' as const}
export const {film,plan}=makeTileFilm(tileSpec)
const host=nativeAnidoodle(film)
export const prepare=host.prepare,beforeFrame=host.beforeFrame,draw=host.draw,release=host.release,createPreview=host.createPreview
