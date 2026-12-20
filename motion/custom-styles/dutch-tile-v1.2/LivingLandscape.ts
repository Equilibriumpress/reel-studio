import type {Ctx} from '../../../.anidoodle-generated/engine/src/canvas-core/core'
export function landscape(a:Ctx,k:string|undefined,u:number){
 if(k==='sky')a.translate(u*3,0)
 if(k==='water')a.translate(3*Math.sin(u*2),Math.sin(u*3))
 if(k?.startsWith('reed')){const y=Number(k.slice(4)),v=.105*Math.sin(u*2.1);a.transform(1,0,v,1,-v*y,0)}

}