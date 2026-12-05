import {probeRect,type Ctx,type Env,type Layer} from '../../../.anidoodle-generated/engine/src/canvas-core/core'
import {ceramicSurface,glaze,SIZE} from './materials'
import {clamp,paintMark,type Mark,type Phase} from './brushes'
export const STYLE={id:'dutch-tile',name:'Dutch Tile',family:'Ceramic Painting',medium:'Cobalt pigment on ivory glazed ceramic',nearest:'watercolour',version:'1.0.0'} as const
const PHASES:Phase[]=['outline','wash','detail','ornament']
const weights=[.31,.27,.32,.10]
export function schedule(marks:Mark[],frames:number){if(!Number.isInteger(frames)||frames<300)throw Error('Tile needs at least 10 seconds');const first=15,last=frames-90,span=last-first;let start=first;return PHASES.flatMap((phase,i)=>{const a=marks.filter(m=>m.phase===phase),end=i===3?last:start+span*weights[i],total=a.reduce((n,m)=>n+Math.max(18,m.length),0);const phaseStart=start;let t=start;start=end;return a.map(m=>{const from=t;t+=(end-phaseStart)*Math.max(18,m.length)/total;return {mark:m,from,to:t}})})}
export type Scheduled=ReturnType<typeof schedule>
type TileCache={base:Layer,done:number}
function previewMarks(c:Ctx,e:Env,frame:number,ops:Scheduled,seed:number){const key='dutch-tile:marks:'+seed+':'+e.scale;let s=e.cache.get(key) as TileCache|undefined;const next=ops.findIndex(op=>frame<op.to),done=next<0?ops.length:next;const create=()=>{const l=e.canvas(Math.round(SIZE*e.scale),Math.round(SIZE*e.scale));l.ctx.setTransform(e.scale,0,0,e.scale,0,0);ceramicSurface(l.ctx,seed);return {base:l,done:0}};if(!s||done<s.done){if(s){s.base.canvas.width=s.base.canvas.height=1}s=create();e.cache.set(key,s)}while(s.done<done){paintMark(s.base.ctx,ops[s.done].mark,1);s.done++}c.drawImage(s.base.canvas,0,0,SIZE,SIZE);if(done<ops.length&&frame>=ops[done].from){const op=ops[done];paintMark(c,op.mark,clamp((frame-op.from)/(op.to-op.from)))}}
export function renderTile(c:Ctx,e:Env,frame:number,ops:Scheduled,seed:number){
 c.save();c.setTransform(e.scale,0,0,e.scale,0,0);const bg=c.createLinearGradient(0,0,1080,1920);bg.addColorStop(0,'#e7e0d1');bg.addColorStop(1,'#c7c1b4');c.fillStyle=bg;c.fillRect(0,0,1080,1920)
 c.translate(140,510);c.shadowColor='rgba(43,38,27,.28)';c.shadowBlur=22;c.shadowOffsetY=13;c.fillStyle='#e4dac6';c.fillRect(0,0,SIZE,SIZE);c.shadowBlur=0;c.shadowOffsetY=0;c.shadowColor='transparent'
 probeRect(c,e,0,0,SIZE,SIZE,'complete ceramic tile');c.beginPath();c.rect(0,0,SIZE,SIZE);c.clip();if(e.scale<1)previewMarks(c,e,frame,ops,seed);else{ceramicSurface(c,seed);for(const op of ops){if(frame<op.from)break;paintMark(c,op.mark,clamp((frame-op.from)/(op.to-op.from)))}}
 glaze(c,seed);c.restore()
}
