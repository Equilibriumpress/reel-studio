import {acm07} from '../../motion/acm-films'
import {nativeAnidoodle} from '../../motion/anidoodle-native'
const host=nativeAnidoodle(acm07)
export const prepare=host.prepare,beforeFrame=host.beforeFrame,draw=host.draw,release=host.release
export const audio=host.audio!\n