import {acm06} from '../../motion/acm-films'
import {nativeAnidoodle} from '../../motion/anidoodle-native'
const host=nativeAnidoodle(acm06)
export const prepare=host.prepare,beforeFrame=host.beforeFrame,draw=host.draw,release=host.release,createPreview=host.createPreview
