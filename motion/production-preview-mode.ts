import type {Env} from '../.anidoodle-generated/engine/src/canvas-core/core'
// Only studio production previews opt into approximations. Source examples and exports never do.
const preview=new WeakSet<Env>()
export function markInteractive(e:Env){preview.add(e)}
export function isInteractive(e:Env){return preview.has(e)}
