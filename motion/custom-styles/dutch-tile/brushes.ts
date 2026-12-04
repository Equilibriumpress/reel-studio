// MARK: wet pointed cobalt brush, geometry-based tapered edges and pigment rims.
import {rng,sample,type P,type Ctx} from '../../../.anidoodle-generated/engine/src/canvas-core/core'
import {COBALT,DEEP,LIGHT} from './materials'
export type Phase='outline'|'wash'|'detail'|'ornament'
export type Mark={points:P[],width:number,alpha:number,color:string,seed:number,phase:Phase,length:number,dist:number[]}
export type Design=ReturnType<typeof design>
export const clamp=(n:number)=>Math.max(0,Math.min(1,n))
export function design(seed=101){
 const marks:Mark[]=[]
 function add(phase:Phase,points:P[],width=3,alpha=.88,smooth=true,color=COBALT){
  if(points.length<2||width<=0||!Number.isFinite(width)||!Number.isFinite(alpha)||alpha<=0||alpha>1||points.some(p=>p.some(v=>!Number.isFinite(v))))throw Error('Invalid ceramic mark')
  const src=smooth&&points.length>2?sample(points,false,6):points;const pts:P[]=[src[0]]
  for(let i=1;i<src.length;i++){const a=src[i-1],b=src[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3);for(let j=1;j<=n;j++)pts.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}
  const dist=[0];for(let i=1;i<pts.length;i++)dist.push(dist[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const length=dist[dist.length-1];if(length<.1)return
  marks.push({points:pts,width,alpha,color,seed:seed+marks.length*137,phase,length,dist})
 }
 return {marks,outline:(p:P[],w=3,smooth=true)=>add('outline',p,w,.91,smooth,DEEP),wash:(p:P[],w=20,a=.19)=>add('wash',p,w,a,true,LIGHT),detail:(p:P[],w=2,smooth=true,a=.85)=>add('detail',p,w,a,smooth,COBALT),ornament:(p:P[],w=3)=>add('ornament',p,w,.85,true,DEEP)}
}
function ribbon(c:Ctx,m:Mark,p:number,scale:number,alpha:number,color:string){
 const target=m.length*clamp(p);if(target<=0)return;const left:P[]=[],right:P[]=[],r=rng(m.seed)
 for(let i=0;i<m.points.length;i++){const prev=m.points[Math.max(0,i-1)],cur=m.points[i],next=m.points[Math.min(i+1,m.points.length-1)];let q=cur;const t=m.dist[i]/m.length;const end=m.dist[i]>=target;if(end&&i>0){const u=(target-m.dist[i-1])/(m.dist[i]-m.dist[i-1]||1);q=[prev[0]+(cur[0]-prev[0])*u,prev[1]+(cur[1]-prev[1])*u]}
 const dx=next[0]-prev[0],dy=next[1]-prev[1],l=Math.hypot(dx,dy)||1;const taper=.24+.76*Math.min(1,t*13,(1-t)*10);const wet=.85+.13*Math.sin(t*13+m.seed)+.12*r();const w=m.width*scale*.5*taper*wet
 left.push([q[0]-dy/l*w,q[1]+dx/l*w]);right.push([q[0]+dy/l*w,q[1]-dx/l*w]);if(end)break}
 if(left.length<2)return;c.beginPath();c.moveTo(...left[0]);for(const q of left.slice(1))c.lineTo(...q);for(const q of right.reverse())c.lineTo(...q);c.closePath();c.globalAlpha=alpha;c.fillStyle=color;c.fill()
}
export function paintMark(c:Ctx,m:Mark,p:number){if(p<=0)return;c.save();if(m.phase==='wash'){ribbon(c,m,p,1,.10*m.alpha/0.2,DEEP);ribbon(c,m,p,.87,m.alpha,m.color)}else{ribbon(c,m,p,1,m.alpha*.45,DEEP);ribbon(c,m,p,.72,m.alpha*.85,m.color)}c.restore()}
export function cornerOrnaments(d:Design){for(const [x,y,sx,sy] of [[37,37,1,1],[763,37,-1,1],[37,763,1,-1],[763,763,-1,-1]]){const tr=(a:P[]):P[]=>a.map(([u,v])=>[x+sx*u,y+sy*v]);d.ornament(tr([[0,62],[12,35],[35,12],[62,0]]),3.7);d.ornament(tr([[4,38],[10,14],[30,4],[38,16],[22,27],[14,20]]),2.6);d.ornament(tr([[23,54],[41,47],[51,27],[48,17]]),2.5);d.ornament(tr([[52,52],[62,38],[67,51],[58,65],[52,52]]),2.2);d.ornament(tr([[0,79],[11,69],[17,77],[9,85],[0,79]]),2.4)}}
