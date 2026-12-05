import {rng,sample,type P,type Ctx} from '../../../.anidoodle-generated/engine/src/canvas-core/core'
export type Phase='outline'|'wash'|'detail'|'ornament'
export type Brush='pointed'|'wet'|'dry'|'hatch'|'area'
export type Stroke={points:P[],dist:number[],length:number,width:number,pressure:number[],seed:number}
export type Mark={phase:Phase,brush:Brush,strokes:Stroke[],length:number,alpha:number,clip?:P[],seed:number}
export const BLUE='#204c83',DEEP='#153665',PALE='#668db2'
export const clamp=(n:number)=>Math.max(0,Math.min(1,n))
function geometry(p:P[],w:number,seed:number,smooth:boolean,pressure:number[]):Stroke{
 if(p.length<2||p.some(q=>q.length!==2||q.some(v=>!Number.isFinite(v)))||!Number.isFinite(w)||w<=0||pressure.length<2||pressure.some(v=>!Number.isFinite(v)||v<.05||v>2))throw Error('Invalid tile stroke')
 const src=smooth&&p.length>2?sample(p,false,5):p,points:P[]=[src[0]],dist=[0]
 for(let i=1;i<src.length;i++){const a=src[i-1],b=src[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/3);for(let j=1;j<=n;j++){const q:P=[a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n],last=points[points.length-1];points.push(q);dist.push(dist[dist.length-1]+Math.hypot(q[0]-last[0],q[1]-last[1]))}}
 const length=dist[dist.length-1];if(length<.1)throw Error('Zero-length tile stroke')
 return {points,dist,length,width:w,pressure:[...pressure],seed}
}
type Options={width?:number,alpha?:number,smooth?:boolean,pressure?:number[]}
export function design(seed=101){
 const marks:Mark[]=[];if(!Number.isSafeInteger(seed))throw Error('Invalid seed')
 function add(phase:Phase,brush:Brush,paths:P[][],opts:Options={},clip?:P[]){
 const s=seed+137*marks.length,alpha=opts.alpha??.82;if(!(alpha>0&&alpha<=1)||!paths.length)throw Error('Empty or invalid paint mark')
 const strokes=paths.map((p,i)=>geometry(p,opts.width??3,s+i*31,opts.smooth??true,opts.pressure??[.35,1,.85,.25]))
 marks.push({phase,brush,strokes,length:strokes.reduce((n,x)=>n+x.length,0),alpha,seed:s,clip})
 }
 function area(poly:P[],opt:{width?:number,alpha?:number,angle?:number}={}){
 if(poly.length<3||poly.some(p=>p.length!==2||p.some(v=>!Number.isFinite(v))))throw Error('Invalid wash polygon')
 const a=(opt.angle??75)*Math.PI/180,cs=Math.cos(a),sn=Math.sin(a),to=([x,y]:P):P=>[x*cs+y*sn,-x*sn+y*cs],back=([x,y]:P):P=>[x*cs-y*sn,x*sn+y*cs],q=poly.map(to),w=opt.width??24
 if(!Number.isFinite(w)||w<4||w>80||!Number.isFinite(a))throw Error('Invalid wash parameters')
 const min=Math.min(...q.map(p=>p[1])),max=Math.max(...q.map(p=>p[1])),paths:P[][]=[]
 for(let y=min+w*.20;y<max;y+=w*.55){const hits:number[]=[];for(let i=0;i<q.length;i++){const u=q[i],v=q[(i+1)%q.length];if((u[1]<=y&&v[1]>y)||(v[1]<=y&&u[1]>y))hits.push(u[0]+(v[0]-u[0])*(y-u[1])/(v[1]-u[1]))}hits.sort((a,b)=>a-b);for(let i=0;i+1<hits.length;i+=2){if(hits[i+1]-hits[i]<.2)continue;const line:P[]=[back([hits[i]-w*.25,y]),back([hits[i+1]+w*.25,y])];paths.push(paths.length%2?line.reverse():line)}}
 if(paths.length)add('wash','area',paths,{width:w,alpha:opt.alpha??.18,smooth:false,pressure:[.8,1,.95,.7]},poly.map(p=>[...p] as P));else throw Error('Wash area too small for selected brush')
 }
 return {marks,outline:(p:P[],o:Options={})=>add('outline','pointed',[p],o),wet:(p:P[],o:Options={})=>add('wash','wet',[p],{width:24,alpha:.22,...o}),dry:(p:P[],o:Options={})=>add('detail','dry',[p],{width:9,alpha:.48,...o}),detail:(p:P[],o:Options={})=>add('detail','pointed',[p],{width:2,...o}),hatch:(p:P[][],o:Options={})=>add('detail','hatch',p,{width:1.6,alpha:.65,smooth:false,...o}),ornament:(p:P[],o:Options={})=>add('ornament','pointed',[p],o),area}
}
export type Design=ReturnType<typeof design>
function path(c:Ctx,p:P[],closed=false){c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length;i++)c.lineTo(...p[i]);if(closed)c.closePath()}
function ribbon(c:Ctx,s:Stroke,p:number,scale:number,alpha:number,col:string,offset=0){
 const target=s.length*clamp(p);if(target<=0)return;const l:P[]=[],r:P[]=[],rand=rng(s.seed)
 for(let i=0;i<s.points.length;i++){const prev=s.points[Math.max(0,i-1)],cur=s.points[i],next=s.points[Math.min(i+1,s.points.length-1)],end=s.dist[i]>=target;let q=cur
 if(end&&i>0){const u=(target-s.dist[i-1])/(s.dist[i]-s.dist[i-1]||1);q=[prev[0]+(cur[0]-prev[0])*u,prev[1]+(cur[1]-prev[1])*u]}
 const t=Math.min(target,s.dist[i])/s.length,z=t*(s.pressure.length-1),k=Math.min(s.pressure.length-2,Math.floor(z)),pressure=s.pressure[k]+(s.pressure[k+1]-s.pressure[k])*(z-k)
 const dx=next[0]-prev[0],dy=next[1]-prev[1],n=Math.hypot(dx,dy)||1,w=s.width*scale*.5*pressure*(.85+.11*Math.sin(t*19+s.seed)+.12*rand()),nx=-dy/n,ny=dx/n
 l.push([q[0]+nx*(offset+w),q[1]+ny*(offset+w)]);r.push([q[0]+nx*(offset-w),q[1]+ny*(offset-w)]);if(end)break}
 if(l.length<2)return;path(c,[...l,...r.reverse()],true);c.globalAlpha=clamp(alpha);c.fillStyle=col;c.fill()
}
export function paintMark(c:Ctx,m:Mark,p:number){
 if(p<=0)return;c.save();if(m.clip){path(c,m.clip,true);c.clip()}let remaining=m.length*clamp(p)
 for(const s of m.strokes){if(remaining<=0)break;const u=clamp(remaining/s.length);remaining-=s.length
 if(m.brush==='dry'){const r=rng(s.seed+55);for(let i=0;i<5;i++){const offset=(i-2)*s.width*.16;ribbon(c,s,u,.11+r()*.08,m.alpha*(.45+r()*.45),BLUE,offset)}}
 else if(m.brush==='wet'||m.brush==='area'){ribbon(c,s,u,1,m.alpha*.40,DEEP);ribbon(c,s,u,.89,m.alpha,PALE);ribbon(c,s,u,.32,m.alpha*.55,BLUE,s.width*.20);ribbon(c,s,u,.12,m.alpha*.35,DEEP,-s.width*.36)}
 else{ribbon(c,s,u,1,m.alpha*.48,DEEP);ribbon(c,s,u,.73,m.alpha*.90,BLUE)}
 }c.restore()
}
