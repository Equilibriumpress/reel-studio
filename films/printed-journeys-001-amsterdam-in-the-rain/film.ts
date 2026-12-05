// PRINTED JOURNEYS / 001 — original portrait plate, not a recoloured upstream picture.
// Physical recipe: carved cherry-wood keyline, separate light-to-dark colour blocks rubbed with
// a baren onto damp kozo, kento registration, plank grain, cloth-wiped bokashi. NOT risograph,
// watercolor or a digitally faded drawing. Source photographs inform landmarks only.
// All geometry is authored here; no reference pixels, no AI, no network during rendering.
import {isInteractive} from '../../motion/production-preview-mode'
import {rng,fractal,type P,type Ctx,type Env,type Layer} from '../../.anidoodle-generated/engine/src/canvas-core/core'
import type {Film} from '../../.anidoodle-generated/engine/src/canvas-core/film'
import {carved,fillAll,grain,washi,rubPath,rubMask,even,bokashi,clamp,path} from '../../.anidoodle-generated/engine/src/canvas-core/woodcutKit'
import {nativeAnidoodle} from '../../motion/anidoodle-native'

const W=1080,H=1920, X=58,Y=272,R=1022,B=1585
const IN={x0:X,y0:Y,x1:R,y1:B}, SUMI='#252724', SEAL='#a03c32'
const PALETTE={sky:'#c8c9bc',light:'#d6c6a5',ochre:'#c4a06d',brick:'#a87560',leaf:'#84917a',water:'#92afb5',slate:'#667a7c',deep:'#536365',gold:'#d5b16b'}
type Colour=keyof typeof PALETTE
type Stroke={pts:P[],w:number,smooth?:boolean}
type Shape={p:P[],colour:Colour|null,edge:number,lines:Stroke[]}
const shapes:Shape[]=[],details:Stroke[]=[]
const rect=(x:number,y:number,w:number,h:number):P[]=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
const closed=(p:P[]):P[]=>[...p,p[0]]
const stroke=(pts:P[],w=1.6,smooth=false):Stroke=>({pts,w,smooth})
function shape(p:P[],colour:Colour|null,edge=2.2,lines:Stroke[]=[]){shapes.push({p,colour,edge,lines});return p}
const line=(pts:P[],w=1.6,smooth=false)=>details.push(stroke(pts,w,smooth))
const ellipse=(x:number,y:number,rx:number,ry:number,n=36):P[]=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*Math.PI*2)*rx,y+Math.sin(i/n*Math.PI*2)*ry])
const outline=(c:Ctx,p:P[],w:number,seed:number,smooth=false)=>{if(w>0)fillAll(c,[carved(p,w,seed,{smooth,step:.12,tail:.82})],SUMI)}
const knock=(c:Ctx,p:P[])=>{c.save();c.globalCompositeOperation='destination-out';fillAll(c,[p],'#000');c.restore()}
// The canal recedes into the low central bridge. Westerkerk rises to the right of the water.
shape(rect(X,Y,R-X,B-Y),'sky',0)
shape([[X,1000],[445,960],[663,960],[R,1080],[R,B],[X,B]],'water',0)
const back=[{x:390,w:33,h:110,c:'light'},{x:425,w:31,h:128,c:'brick'},{x:459,w:38,h:107,c:'ochre'},{x:499,w:31,h:121,c:'slate'},{x:532,w:33,h:100,c:'light'},{x:568,w:35,h:140,c:'brick'},{x:605,w:35,h:107,c:'ochre'}] as const
for(const [i,d] of back.entries()){
 const y=965-d.h,p:P[]=[[d.x,965],[d.x,y+17],[d.x+d.w*.5,y],[d.x+d.w,y+17],[d.x+d.w,965]]
 shape(p,d.c,1.2);for(let n=0;n<3;n++)for(let j=0;j<2;j++)shape(rect(d.x+5+j*(d.w-7)/2,y+26+n*24,7,13),'deep',.65)
}
// Westerkerk: masonry shaft, pilastered bell stages, clock, open lantern, crown and finial.
// Separate architectural silhouettes and ornaments, not an anonymous spire.
const tx=765
shape([[650,1012],[650,794],[713,737],[815,737],[889,790],[889,1012]],'brick',2.4)
shape([[639,795],[711,720],[817,720],[901,795],[891,805],[649,805]],'slate',2.4)
for(let i=0;i<3;i++){const x=674+i*66;shape([[x,972],[x,844],[x+22,819],[x+44,844],[x+44,972]],'deep',2);line([[x+22,824],[x+22,969]],1.2)}
shape(rect(tx-57,602,114,384),'brick',2.7)
shape(rect(tx-69,578,138,27),'light',2.3)
shape(rect(tx-53,488,106,92),'ochre',2.5)
shape(rect(tx-65,472,130,16),'light',2.1)
shape(rect(tx-45,390,90,82),'slate',2.4)
shape(rect(tx-56,374,112,16),'light',2.1)
shape(rect(tx-35,328,70,47),'slate',2.3)
shape([[tx-40,328],[tx-34,315],[tx-19,308],[tx,304],[tx+19,308],[tx+34,315],[tx+40,328]],'deep',2.4)
shape([[tx-19,306],[tx-24,292],[tx-15,282],[tx-5,292],[tx,279],[tx+7,292],[tx+16,282],[tx+24,292],[tx+19,306]],'gold',2.2)
line([[tx,280],[tx,275]],2.2);line([[tx-5,277],[tx+5,277]],1.6)
for(const [y,h,ww] of [[612,350,112],[494,79,106],[396,70,90],[332,39,70]]){
 for(const dx of [-ww/2+8,ww/2-8]){shape(rect(tx+dx-4,y,8,h),'light',1.2)}
}
for(const dx of [-25,25]){shape([[tx+dx-12,450],[tx+dx-12,414],[tx+dx,402],[tx+dx+12,414],[tx+dx+12,450]],'deep',1.6);line([[tx+dx,408],[tx+dx,448]],1.1)}
shape([[tx-15,369],[tx-15,344],[tx,334],[tx+15,344],[tx+15,369]],'deep',1.6)
shape(ellipse(tx,533,27,27),'deep',2.2)
for(let j=0;j<12;j++){const a=j*Math.PI/6;line([[tx+20*Math.sin(a),533-20*Math.cos(a)],[tx+24*Math.sin(a),533-24*Math.cos(a)]],1.3)}
line([[tx,533],[tx-7,519]],1.9);line([[tx,533],[tx+15,537]],1.7)
for(const y of [650,762,862]){for(const dx of [-19,19])shape([[tx+dx-11,y+77],[tx+dx-11,y+14],[tx+dx,y],[tx+dx+11,y+14],[tx+dx+11,y+77]],'deep',1.6)}
for(let i=0;i<15;i++)line([[tx-51,620+i*22],[tx-42,620+i*22]],1)
for(let i=0;i<10;i++)line([[tx+42,632+i*32],[tx+52,632+i*32]],1)
// Narrow canal houses: varied gables, perspective, sills, transoms, lintels, brick courses.
type House={x:number,w:number,top:number,bottom:number,g:'step'|'bell'|'neck'|'triangle',c:Colour,rows:number,bays:number}
function house(d:House,idx:number){
 const {x,w,top,bottom,g,c,rows,bays}=d,sh=w*.25,yy=top+sh
 const tops:P[]=g==='step'?[[x,yy],[x+w*.15,yy],[x+w*.15,yy-sh*.33],[x+w*.31,yy-sh*.33],[x+w*.31,top],[x+w*.69,top],[x+w*.69,yy-sh*.33],[x+w*.85,yy-sh*.33],[x+w*.85,yy],[x+w,yy]]:g==='bell'?[[x,yy],[x+w*.15,yy-5],[x+w*.26,top+sh*.32],[x+w*.40,top],[x+w*.60,top],[x+w*.74,top+sh*.32],[x+w*.85,yy-5],[x+w,yy]]:g==='neck'?[[x,yy],[x+w*.25,yy],[x+w*.32,top+sh*.2],[x+w*.39,top],[x+w*.61,top],[x+w*.68,top+sh*.2],[x+w*.75,yy],[x+w,yy]]:[[x,yy],[x+w*.5,top],[x+w,yy]]
 shape([[x,bottom],...tops,[x+w,bottom]],c,2.4)
 const lint=yy+12;shape(rect(x+1,lint,w-2,6),'light',1.2)
 const fh=(bottom-lint-22)/rows
 for(let r=0;r<rows;r++){
  const floor=lint+12+r*fh;line([[x+2,floor+fh*.83],[x+w-2,floor+fh*.83]],1.1)
  for(let col=0;col<bays;col++){
   const bw=w/(bays+.55),wx=x+bw*.27+col*bw,wy=floor+5,ww=bw*.66,hh=fh*.61
   if(r===rows-1&&col===0&&w>90){shape(rect(wx,wy,ww,hh+fh*.16),'deep',1.6);shape(rect(wx+ww*.12,wy+5,ww*.76,hh*.23),'light',1);line([[wx+ww*.5,wy+hh*.6],[wx+ww*.5,wy+hh]],1)}
   else {shape(rect(wx-3,wy-3,ww+6,hh+7),'light',.9);shape(rect(wx,wy,ww,hh),((idx+r+col)%5===0?'gold':'deep'),1.4);line([[wx+ww*.5,wy],[wx+ww*.5,wy+hh]],1);line([[wx,wy+hh*.40],[wx+ww,wy+hh*.40]],1);line([[wx-4,wy+hh+3],[wx+ww+4,wy+hh+3]],1.3)}
  }
 }
 if(w>66){shape(rect(x+w*.39,top+sh*.48,w*.22,sh*.38),'deep',1.2);line([[x+w*.5,top+sh*.48],[x+w*.5,top+sh*.86]],1)}
 const r=rng(600+idx);for(let j=0;j<Math.floor(w*(bottom-top)/1900);j++){const xx=x+6+r()*(w-12),y=lint+8+r()*(bottom-lint-18);if(j%3===0)line([[xx,y],[xx+Math.min(w*.09,8),y]],.7)}
}
// Left facade rhythm from distant to foreground, right side opens around the church.
const hs:House[]=[
{x:335,w:74,top:711,bottom:1007,g:'triangle',c:'ochre',rows:4,bays:2},
{x:248,w:90,top:647,bottom:1055,g:'neck',c:'brick',rows:4,bays:2},
{x:142,w:109,top:555,bottom:1103,g:'bell',c:'slate',rows:5,bays:3},
{x:44,w:103,top:450,bottom:1164,g:'step',c:'brick',rows:5,bays:2},
{x:887,w:64,top:758,bottom:1091,g:'neck',c:'ochre',rows:4,bays:2},
{x:948,w:87,top:678,bottom:1166,g:'bell',c:'brick',rows:4,bays:2}];
hs.forEach(house)
// Quays and brick retaining walls converge on the bridge.
shape([[X,1118],[412,982],[466,988],[X,1218]],'light',2.1)
shape([[X,1218],[466,988],[466,1030],[X,1300]],'brick',2.4)
shape([[R,1110],[670,984],[624,988],[R,1215]],'light',2)
shape([[R,1215],[624,988],[624,1033],[R,1300]],'brick',2.4)
for(let j=0;j<8;j++){const t=j/8;line([[X,1227+t*62],[466,995+t*34]],1);line([[R,1224+t*62],[624,995+t*34]],1)}
// Three brick arches are open to the water. Lower arch lip is carved as one compound silhouette.
const arch=(cx:number,rx:number,y:number,ry:number):P[]=>Array.from({length:25},(_,j)=>{const a=Math.PI+j/24*Math.PI;return [cx+rx*Math.cos(a),y+ry*Math.sin(a)]})
const bridgeTop:P[]=[[328,984],[415,959],[540,953],[665,959],[752,984]]
const arches=[arch(396,48,1051,49),arch(540,74,1051,75),arch(684,48,1051,49)]
const bridge:P[]=[...bridgeTop,[752,1051],...arches[2].slice().reverse(),...arches[1].slice().reverse(),...arches[0].slice().reverse(),[328,1051]]
shape(bridge,'brick',2.8)
line(bridgeTop,3.8);line([[328,992],[415,971],[540,965],[665,971],[752,992]],1.5)
for(const a of arches){line(a,3,true);const cx=(a[0][0]+a[a.length-1][0])/2;for(let j=2;j<a.length-2;j+=3){const p=a[j];line([p,[p[0]+(p[0]-cx)*.13,p[1]+(p[1]-1051)*.13]],1)}}
for(let j=0;j<25;j++){const t=j/24,x=332+t*416,y=953+31*Math.abs(t-.5)*2;line([[x,y-24],[x,y]],1.8)}
line([[330,960],[415,935],[540,929],[665,935],[750,960]],2.4)
// Bare-limbed canal trees: authored branching stems, selective foliage at edges.
function tree(x:number,y:number,s:number,seed:number,dir:number){
 const T=(p:P):P=>[x+p[0]*s*dir,y+p[1]*s];const r=rng(seed)
 shape([[-10,0],[-4,-105],[-12,-212],[0,-315],[11,-220],[8,-95],[13,0]].map(p=>T(p as P)),'deep',1.9)
 const br:P[][]=[[[0,-175],[-48,-244],[-94,-282],[-125,-342]],[[0,-216],[45,-287],[85,-334]],[[0,-128],[62,-199],[104,-234]],[[0,-252],[-22,-322],[-12,-380]],[[8,-90],[-36,-154],[-73,-170]]]
 for(const [i,a] of br.entries()){line(a.map(T),3.7*s,true);const p=a[a.length-2],q=a[a.length-1];for(let j=0;j<4;j++){const t=.25+j*.21,v:P=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],end:P=[v[0]+(i%2?1:-1)*(12+r()*31),v[1]-16-r()*30];line([T(v),T(end)],1.35*s,true)}}
}
tree(171,1167,1.14,901,1);tree(922,1167,1.04,902,-1);tree(299,1068,.57,903,1);tree(866,1085,.59,904,-1)
// Parked bicycles: thin carved wheel rims, real frame triangles, forks, pedals and handlebars.
function bicycle(x:number,y:number,s:number,seed:number){
 const T=(p:P):P=>[x+p[0]*s,y+p[1]*s], l=(p:P[],w=1.8)=>line(p.map(T),w*s,true)
 for(const cx of [0,56]){line(closed(ellipse(cx,0,21,21,32)).map(T),2.1*s);for(let j=0;j<8;j++){const a=j*Math.PI/4;l([[cx,0],[cx+20*Math.cos(a),20*Math.sin(a)]],.65)}}
 l([[0,0],[17,-29],[33,0],[0,0],[48,-26],[17,-29]],2.4);l([[33,0],[48,-26],[56,0]],2.4);l([[48,-26],[47,-39],[56,-41]],2.1);l([[12,-33],[24,-33]],3.2);l([[33,0],[39,6],[46,6]],1.4)
}
bicycle(104,1168,.88,40);bicycle(213,1113,.67,41);bicycle(883,1153,.78,42)
// Moored canal boats, including cabin glazing and gunwales, sit against the quay.
shape([[64,1294],[105,1274],[282,1192],[320,1200],[296,1230],[117,1328],[79,1320]],'deep',2.6)
shape([[90,1291],[116,1285],[277,1211],[285,1219],[114,1310]],'light',1.7)
shape([[136,1273],[159,1239],[245,1197],[258,1216],[173,1262]],'slate',2)
for(let j=0;j<4;j++){const x=164+j*20,y=1236-j*9;shape([[x,y],[x+15,y-7],[x+15,y+9],[x,y+16]],'light',1.1)}
line([[74,1293],[67,1252]],1.4)
shape([[1020,1320],[961,1297],[825,1217],[790,1222],[805,1243],[963,1334],[1018,1347]],'deep',2.4)
shape([[1000,1322],[964,1309],[820,1231],[811,1236],[968,1328]],'ochre',1.2)
line([[1007,1332],[1010,1270]],1.3)
// Rain-printed figures: a coat, visible boots, umbrella rib structure; no floating limbs.
function person(x:number,y:number,s:number,coat:Colour,umb:Colour){
 const T=(p:P):P=>[x+p[0]*s,y+p[1]*s];const q=(p:P[],c:Colour,e=1.4)=>shape(p.map(T),c,e*s)
 q([[-8,-34],[-12,-13],[-9,-3],[-15,0],[-6,0],[1,-28]],'deep');q([[2,-29],[6,-4],[2,0],[13,0],[10,-15],[12,-34]],'deep')
 q([[-10,-69],[8,-68],[16,-44],[12,-24],[-14,-24],[-17,-46]],coat)
 q(ellipse(0,-77,8,10,20),'light')
 line([T([8,-61]),T([15,-49]),T([22,-59])],2*s)
 line([T([19,-94]),T([20,-48])],1.7*s)
 q([[-37,-89],[-28,-103],[-13,-114],[7,-118],[26,-111],[42,-96],[37,-91],[18,-95],[0,-91],[-19,-94]],umb,1.8)
 for(const p of [[-19,-94],[0,-91],[18,-95],[37,-91]] as P[])line([T([7,-118]),T(p)],1.05*s,true)
}
person(431,954,.53,'slate','deep');person(614,956,.52,'brick','ochre');person(266,1087,.72,'deep','leaf')
// Reflection marks and rain are cut in the ink, not a halftone screen.
const r=rng(1491)
for(let j=0;j<112;j++){const y=1080+r()*490,xx=90+r()*900,span=(9+r()*48)*(0.35+(y-1080)/500);if((xx<340&&y<1310)||(xx>785&&y<1350))continue;line([[xx-span,y],[xx,y+(r()-.5)*4],[xx+span,y+1]],.9+r()*1.25,true)}
const rainR=rng(241);const rainMarks:Stroke[]=[]
for(let j=0;j<154;j++){const x=X-35+rainR()*(R-X+85),y=Y-70+rainR()*(B-Y+80),len=25+rainR()*76;rainMarks.push(stroke([[x,y],[x-11-len*.21,y+len]],.65+rainR()*.8))}
const frame=closed(rect(X,Y,R-X,B-Y))
function clipped(c:Ctx,fn:()=>void){c.save();path(c,rect(X,Y,R-X,B-Y));c.clip();fn();c.restore()}

type Block={id:string,seed:number,alpha:number,reg:P,grain:number,bounds:{x0:number,y0:number,x1:number,y1:number},paint:(c:Ctx)=>void,start:number,end:number}
const blocks:Block[]=[]
function add(id:string,seed:number,start:number,end:number,alpha:number,reg:P,gr:number,paint:(c:Ctx)=>void,bounds=IN){blocks.push({id,seed,start,end,alpha,reg,grain:gr,paint,bounds})}
function key(c:Ctx){
 clipped(c,()=>{
  // Occlusion: solid new shapes remove earlier lines; the palette shares these same polygons.
  for(const [i,s] of shapes.entries()){knock(c,s.p);outline(c,closed(s.p),s.edge,100+i);for(const [j,l] of s.lines.entries())outline(c,l.pts,l.w,10000+i*10+j,l.smooth)}
  for(const [i,l] of details.entries())outline(c,l.pts,l.w,20000+i,l.smooth)
  outline(c,frame,2.6,3939)
 })
}
function colour(c:Ctx,k:Colour){clipped(c,()=>{for(const s of shapes){knock(c,s.p);if(s.colour===k)fillAll(c,[s.p],PALETTE[k])}})}
function gradient(c:Ctx,k:Colour,from:number,to:number,col:string,seed:number){clipped(c,()=>{for(const s of shapes){knock(c,s.p);if(s.colour===k)bokashi(c,X,R,from,to,col,seed,s.p)}})}
// Marked timing: bare sheet, keyblock, pigment in successive pulls, two bokashi pulls, rain and seal.
add('key',1,30,480,.97,[0,0],.065,key)
const order:[Colour,number,number,P,number][]=[['sky',490,575,[1,-.8],.28],['light',580,650,[-1,1],.13],['gold',655,705,[.8,1],.10],['ochre',710,760,[1.4,1],.24],['brick',765,825,[-1.2,.7],.25],['leaf',830,875,[.7,-1],.17],['water',880,940,[-1.2,1.1],.30],['slate',945,985,[1,1],.17],['deep',990,1035,[.8,-.4],.12]]
order.forEach(([k,a,b,reg,g],i)=>add(k,10+i,a,b,.89,reg,g,c=>colour(c,k)))
add('sky-bokashi',30,1040,1150,.9,[.5,0],.22,c=>gradient(c,'sky',Y,760,'#40586d',701),{x0:X,y0:Y,x1:R,y1:800})
add('water-bokashi',31,1155,1260,.9,[-.5,1],.23,c=>gradient(c,'water',B,1140,'#2c5069',702),{x0:X,y0:1030,x1:R,y1:B})
add('rain',32,1265,1350,.72,[0,0],.04,c=>clipped(c,()=>rainMarks.forEach((l,i)=>fillAll(c,[carved(l.pts,l.w,41000+i,{smooth:false,tail:.65})],'#59676a'))))
add('seal',33,1355,1395,.96,[.5,.4],.08,c=>{
 const sx=855,sy=1500;fillAll(c,[rect(sx,sy,62,54)],SEAL)
 c.globalCompositeOperation='destination-out';fillAll(c,[rect(sx+7,sy+7,48,40)],'#000');c.globalCompositeOperation='source-over'
 c.fillStyle=SEAL;c.font='bold 22px Georgia, serif';c.textAlign='center';c.textBaseline='middle';c.fillText('PJ',sx+31,sy+28)
 },{x0:842,y0:1486,x1:929,y1:1570})

const make=(e:Env)=>e.canvas(Math.round(W*e.scale),Math.round(H*e.scale))
type Cache={sheet:Layer,block:Layer,mask:Layer,n:number,active:number,spare?:Layer,warmed?:number}
function reset(c:Ctx){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
function clear(l:Layer){reset(l.ctx);l.ctx.clearRect(0,0,l.canvas.width,l.canvas.height)}
function storage(e:Env):Cache{const k='pj001:work';let s=e.cache.get(k) as Cache|undefined;if(!s){s={sheet:make(e),block:make(e),mask:make(e),n:0,active:-1};s.sheet.ctx.drawImage(washi(e).canvas,0,0);e.cache.set(k,s)}return s}
function paintBlock(layer:Layer,e:Env,i:number){const b=blocks[i],c=layer.ctx,k=e.scale;clear(layer);c.setTransform(k,0,0,k,b.reg[0]*k,b.reg[1]*k);b.paint(c);grain(c,e,b.grain,[b.seed*97%512,b.seed*211%512],((b.seed%3)-1)*.004);reset(c)}
function makeBlock(s:Cache,e:Env,i:number){if(s.active===i)return;if(s.spare&&s.warmed===i){const old=s.block;s.block=s.spare;s.spare=old;s.warmed=undefined}else paintBlock(s.block,e,i);s.active=i}
function warmPrint(e:Env,f:number){if(e.scale>.5)return;const s=storage(e);let n=0;while(n<blocks.length&&f>=blocks[n].end)n++;const b=blocks[n];if(!b)return;const next=f<b.start?n:(s.active===n&&f>=b.start+Math.max(1,(b.end-b.start)*.6)?n+1:-1);if(next<0||next>=blocks.length||s.active===next||s.warmed===next)return;s.spare??=make(e);paintBlock(s.spare,e,next);s.warmed=next}
function transfer(c:Ctx,l:Layer,b:Block){reset(c);c.globalCompositeOperation='multiply';c.globalAlpha=b.alpha;c.drawImage(l.canvas,0,0);reset(c)}
function kento(c:Ctx,e:Env){c.save();c.setTransform(e.scale,0,0,e.scale,0,0);for(const [a,dx,dy] of [['#fff8e4',-1,-1],['#a9997c',1,1]] as [string,number,number][]){c.strokeStyle=a;c.lineWidth=1.4;c.beginPath();c.moveTo(R-32+dx,B+22+dy);c.lineTo(R+dx,B+22+dy);c.lineTo(R+dx,B+6+dy);c.moveTo(X+120+dx,B+22+dy);c.lineTo(X+184+dx,B+22+dy);c.stroke()}c.restore()}
const rubPaths=blocks.map(b=>rubPath(b.bounds,240))
// Same baren trajectory and seeded pad edge, sampled once at preview resolution.
const previewPads=blocks.map((b,i)=>even(rubPaths[i],12).map(([x,y])=>[x,y,120*(.9+.2*fractal(b.seed*7,x,y,.05,.05,1))] as const))
function quickMask(c:Ctx,i:number,u:number){if(u<=0)return;const pads=previewPads[i],n=Math.max(1,Math.round((pads.length-1)*clamp(u)));c.fillStyle='#000';c.beginPath();for(let j=0;j<=n&&j<pads.length;j++){const [x,y,r]=pads[j];c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2)}c.fill()}
function sheetAt(c:Ctx,e:Env,f:number){const s=storage(e);let n=0;while(n<blocks.length&&f>=blocks[n].end)n++;
 if(n<s.n){clear(s.sheet);s.sheet.ctx.drawImage(washi(e).canvas,0,0);s.n=0;s.active=-1}
 while(s.n<n){makeBlock(s,e,s.n);transfer(s.sheet.ctx,s.block,blocks[s.n]);if(s.n===0)kento(s.sheet.ctx,e);s.n++}
 reset(c);c.drawImage(s.sheet.canvas,0,0);const b=blocks[n];if(!b||f<b.start)return;
 makeBlock(s,e,n);clear(s.mask);const m=s.mask.ctx,k=e.scale;m.setTransform(k,0,0,k,0,0);
 const u=clamp((f-b.start)/(b.end-b.start));if(isInteractive(e))quickMask(m,n,u);else rubMask(m,rubPaths[n],u,240,b.seed*7);
 reset(m);m.globalCompositeOperation='source-in';m.drawImage(s.block.canvas,0,0);reset(m);transfer(c,s.mask,b)
}
function labels(c:Ctx,e:Env,f:number){if(f<15)return;c.save();c.setTransform(e.scale,0,0,e.scale,0,0);c.fillStyle=SUMI;c.textAlign='center';c.font='500 22px Georgia, serif';c.fillText('P R I N T E D   J O U R N E Y S   /   0 0 1',540,188);c.font='46px Georgia, serif';c.fillText('Amsterdam in the Rain',540,242);if(f>=1395){c.fillStyle='#645e50';c.font='21px Georgia, serif';c.fillText('P R I N S E N G R A C H T   ·   A M S T E R D A M',540,1655)}c.restore()}
const moving=rng(828);const drops=Array.from({length:78},()=>({x:X+moving()*(R-X+90),y:moving()*(B-Y),speed:1.9+moving()*2.2,len:22+moving()*39}))
function alive(c:Ctx,e:Env,f:number){if(f<1410||f>=1755)return;const t=f-1410,envl=Math.min(1,t/45,(1755-f)/45);c.save();c.setTransform(e.scale,0,0,e.scale,0,0);clipped(c,()=>{
 c.strokeStyle='#364b56';c.globalAlpha=.38*envl;c.lineWidth=1.15;c.beginPath();for(const d of drops){const y=Y+((d.y+t*d.speed)%(B-Y)),x=d.x-((t*d.speed*.23)%(R-X));const xx=x<X?x+R-X:x;c.moveTo(xx,y);c.lineTo(xx-12,y+d.len)}c.stroke()
 c.strokeStyle='#e3d6af';c.globalAlpha=.45*envl;c.lineWidth=1.35;for(let j=0;j<17;j++){const x=377+(j*61)%345,y=1120+(j*41)%415,w=9+((t*.8+j*9)%44);c.beginPath();c.moveTo(x-w,y+Math.sin(t*.04+j)*3);c.quadraticCurveTo(x,y-2,x+w,y+1);c.stroke()}
 // Small passing figure printed in the same flat pigment language. Feet follow the bridge deck.
 const u=clamp((t-30)/265);if(t>30&&t<295){const x=340+400*u,y=934+26*Math.abs(u-.5)*2,step=Math.sin(t*.24),s=.49; c.save();c.beginPath();c.rect(332,820,416,141);c.clip();c.translate(x,y);c.scale(s,s);c.globalAlpha=1;c.fillStyle='#414c4b';path(c,[[-8,-32],[-10+step*8,-3],[-14+step*8,0],[-4+step*8,0],[2,-29]]);c.fill();path(c,[[2,-29],[5-step*8,-3],[2-step*8,0],[12-step*8,0],[11,-34]]);c.fill();c.fillStyle='#986b55';path(c,[[-11,-69],[8,-69],[15,-43],[12,-25],[-14,-25],[-17,-46]]);c.fill();c.strokeStyle=SUMI;c.lineWidth=1.8;c.stroke();c.fillStyle='#d5c6a6';path(c,ellipse(0,-77,8,10,20));c.fill();c.stroke();c.beginPath();c.moveTo(16,-94);c.lineTo(16,-46);c.stroke();c.fillStyle='#4b686e';path(c,[[-37,-89],[-28,-103],[-13,-114],[7,-118],[26,-111],[42,-96],[37,-91],[18,-95],[0,-91],[-19,-94]]);c.fill();c.stroke();c.lineWidth=1.1;for(const p of [[-19,-94],[0,-91],[18,-95],[37,-91]]){c.beginPath();c.moveTo(7,-118);c.lineTo(p[0],p[1]);c.stroke()}c.restore()}
 });c.restore()}
function drawPrint(c:Ctx,f:number,e:Env){sheetAt(c,e,f);labels(c,e,f);alive(c,e,f)}
export const film:Film={meta:{title:'Printed Journeys 001 · Amsterdam in the Rain',W,H,fps:30,bpm:120,durationFrames:1800,raster:'cpu',kind:'drawing',poster:1785,holds:[[0,15,'bare paper'],[15,30,'first pull preparation'],[1395,1410,'finished print before living passage'],[1755,1800,'finished still']],quiet:[[0,1800,'silent print']]},assets:{images:{}},shots:[{id:'one-print',start:0,end:1800,draw:drawPrint}]}
const host=nativeAnidoodle(film,warmPrint)
export const prepare=host.prepare,beforeFrame=host.beforeFrame,draw=host.draw,release=host.release,createPreview=host.createPreview
