import {probeRect,type Ctx,type Env,type Layer} from '../../../.anidoodle-generated/engine/src/canvas-core/core'
import {surface,glaze,SIZE,type Ceramic} from '../../motion/custom-styles/dutch-tile-v1.1/materials'
import {paintMark,clamp} from '../../motion/custom-styles/dutch-tile-v1.1/brushes'
import type {Plan} from '../../motion/custom-styles/dutch-tile-v1.1/timing'
export const STYLE={id:'dutch-tile',version:'1.1.0',medium:'Cobalt pigment on glazed ivory ceramic'} as const
type Cache={base:Layer,work:Layer,done:number,plan:Plan,seed:number,ceramic:Ceramic,scale:number}
const KEY='living-mill'
function reset(s:Cache){const c=s.base.ctx;c.setTransform(s.scale,0,0,s.scale,0,0);c.clearRect(0,0,SIZE,SIZE);surface(c,s.seed,s.ceramic);s.done=0}
function make(e:Env,plan:Plan,seed:number,ceramic:Ceramic):Cache{const n=Math.max(1,Math.round(SIZE*e.scale)),s={base:e.canvas(n,n),work:e.canvas(n,n),done:0,plan,seed,ceramic,scale:n/SIZE};reset(s);return s}
function dispose(s:Cache){s.base.canvas.width=s.base.canvas.height=1;s.work.canvas.width=s.work.canvas.height=1}
export function renderTile(c:Ctx,e:Env,frame:number,plan:Plan,seed:number,ceramic:Ceramic='ivory',exactRedraw=false){
 let s=e.cache.get(KEY) as Cache|undefined
 if(!s||s.plan!==plan||s.seed!==seed||s.ceramic!==ceramic||s.base.canvas.width!==Math.max(1,Math.round(SIZE*e.scale))){if(s)dispose(s);s=make(e,plan,seed,ceramic);e.cache.set(KEY,s)}
 const {ops}=plan;let lo=0,hi=ops.length;while(lo<hi){const mid=(lo+hi)>>1;if(ops[mid].to<=frame)lo=mid+1;else hi=mid}const done=lo
 const live=frame>=1260
 if(live){
 reset(s)
 const t=Math.max(0,(frame-1350)/30),u=t<1?t*t/2:t-.5
 for(const {mark} of ops){
 const k=(mark as any).motion,a=s.base.ctx
 a.save()
 if(k==='rotor'){a.translate(400,308);a.rotate(-u*.54);a.translate(-400,-308)}
 if(k==='sky')a.translate(u*3,0)
 if(k==='water')a.translate(3*Math.sin(u*2),Math.sin(u*3))
 if(k?.startsWith('reed')){const y=Number(k.slice(4)),v=.105*Math.sin(u*2.1);a.transform(1,0,v,1,-v*y,0)}
 paintMark(a,mark,1);a.restore()
 }
 s.done=ops.length
 }
 if(!live&&(exactRedraw||done<s.done))reset(s)
 while(s.done<done){paintMark(s.base.ctx,ops[s.done].mark,1);s.done++}
 const w=s.work.ctx;w.setTransform(1,0,0,1,0,0);w.clearRect(0,0,s.work.canvas.width,s.work.canvas.height);w.drawImage(s.base.canvas,0,0);w.setTransform(s.scale,0,0,s.scale,0,0)
 if(done<ops.length&&frame>=ops[done].from){const op=ops[done];paintMark(w,op.mark,clamp((frame-op.from)/(op.to-op.from)))}glaze(w,seed,ceramic)
 c.save();c.setTransform(e.scale,0,0,e.scale,0,0);const bg=c.createLinearGradient(0,0,1080,1920);bg.addColorStop(0,'#e7e0d1');bg.addColorStop(1,'#c7c1b4');c.fillStyle=bg;c.fillRect(0,0,1080,1920)
 c.translate(140,510);c.shadowColor='rgba(43,38,27,.28)';c.shadowBlur=22;c.shadowOffsetY=13;c.fillStyle='#e4dac6';c.fillRect(0,0,SIZE,SIZE);c.shadowBlur=0;c.shadowOffsetY=0;c.shadowColor='transparent';probeRect(c,e,0,0,SIZE,SIZE,'complete ceramic tile');c.drawImage(s.work.canvas,0,0,SIZE,SIZE);c.restore()
}
