// Original deterministic Canvas implementation; no RAEA.
import '../skills/recreate/assets/reconstruction.js'
export type Layer={draw:(destination:CanvasRenderingContext2D,time:number,opacity?:number)=>void}
type API={createTextureLayer:(options:Record<string,unknown>)=>Layer,createParticleField:(options:Record<string,unknown>)=>Layer&{count:number}}
const api=()=>(globalThis as unknown as {OpenMotionReconstruction:API}).OpenMotionReconstruction
export const textureLayer=(options:Record<string,unknown>)=>api().createTextureLayer(options)
export const particleField=(options:Record<string,unknown>)=>api().createParticleField(options)
