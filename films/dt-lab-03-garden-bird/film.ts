import {makeTileFilm} from '../../motion/custom-styles/dutch-tile/film'
import {nativeAnidoodle} from '../../motion/anidoodle-native'
const host=nativeAnidoodle(makeTileFilm("bird","Dutch Tile · Garden Bird"))
export const prepare=host.prepare,beforeFrame=host.beforeFrame,draw=host.draw,release=host.release,createPreview=host.createPreview
