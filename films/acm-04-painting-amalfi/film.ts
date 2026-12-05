import {acm04} from '../../motion/acm-films'
import {nativeAnidoodle} from '../../motion/anidoodle-native'
const host=nativeAnidoodle(acm04)
export const prepare=host.prepare,beforeFrame=host.beforeFrame,draw=host.draw,release=host.release,createPreview=host.createPreview
