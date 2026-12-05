// Original subject geometry. Reference-informed, not traced. Coordinates in the shared 800-unit tile.
import {oval,rng,type P} from '../../.anidoodle-generated/engine/src/canvas-core/core'
import {design,cornerOrnaments,type Design} from '../../motion/custom-styles/dutch-tile/brushes'
const close=(p:P[]):P[]=>[...p,p[0]]
const rect=(x:number,y:number,w:number,h:number):P[]=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]
// Pointed Gothic arch, deliberate cusp rather than rounded Romanesque opening.
function arch(x:number,top:number,w:number,bottom:number):P[]{const a=w/2,sh=top+w*.83;return [[x-a,bottom],[x-a,sh],[x-a*.89,sh-w*.25],[x-a*.51,top+w*.34],[x,top],[x+a*.51,top+w*.34],[x+a*.89,sh-w*.25],[x+a,sh],[x+a,bottom]]}
function band(d:Design,x:number,y:number,w:number,side:number){
 d.outline([[x,y],[x+w,y],[x+w+side,y-12]],3.1,false)
 d.detail([[x,y+7],[x+w,y+7],[x+w+side,y-5]],2,false)
 for(let j=0;j<Math.floor(w/11);j++){const xx=x+6+j*11;d.detail(arch(xx,y-15,7,y),1.25,false,.79)}
 for(let j=0;j<Math.floor(side/10);j++){const xx=x+w+5+j*10,yy=y-(xx-x-w)*12/side;d.detail([[xx,yy],[xx,yy-12]],1.2,false)}
}
function opening(d:Design,x:number,top:number,w:number,bottom:number,dark=false){
 d.outline(arch(x,top,w,bottom),2.3,false);d.detail(arch(x,top+5,w-7,bottom-3),1.4,false)
 d.detail([[x,top+10],[x,bottom]],1.5,false);if(w>26){for(const s of [-1,1])d.detail(arch(x+s*w*.19,top+w*.53,w*.26,bottom-5),1.15,false)}
 for(let k=0;k<Math.max(2,Math.floor(w/7));k++){const xx=x-w*.29+k*w*.58/Math.max(1,Math.floor(w/7)-1);d.wash([[xx,top+w*.9],[xx,bottom-5]],7,dark?.34:.17)}
 if(dark)for(let y=top+w+10;y<bottom-5;y+=12)d.detail([[x-w*.32,y],[x+w*.32,y]],1.4,false,.77)
}
function pinnacle(d:Design,x:number,y:number,h=22){d.outline([[x-4,y],[x-3,y-h+7],[x,y-h],[x+3,y-h+7],[x+4,y]],1.7,false);d.detail([[x,y-h+7],[x,y-2]],1.1,false)}
function houses(d:Design){
 const hs=[{x:112,w:72,y:588,t:550,k:0},{x:185,w:64,y:572,t:523,k:1},{x:251,w:62,y:598,t:558,k:0},{x:503,w:63,y:588,t:547,k:0},{x:568,w:76,y:568,t:520,k:1},{x:645,w:42,y:602,t:574,k:0}]
 for(const h of hs){const {x,w,y,t,k}=h,mid=x+w/2;const roof:P[]=k?[[x,y],[x,y-10],[x+11,y-10],[x+11,y-23],[x+22,y-23],[x+22,t],[x+w-22,t],[x+w-22,y-23],[x+w-11,y-23],[x+w-11,y-10],[x+w,y-10],[x+w,y]]:[[x,y],[mid,t],[x+w,y]]
 d.outline([[x,664],...roof,[x+w,664]],2.5,false);d.detail([[x,y],[x+w,y]],1.5,false);for(let n=0;n<3;n++)d.wash([[x+7+n*6,y+5],[x+7+n*6,660]],9,.13)
 if(!k)for(let n=0;n<4;n++)d.detail([[mid-n*5,t+6+n*6],[mid+n*5,t+6+n*6]],1.2,false,.55)
 for(let col=0;col<(w>50?2:1);col++)for(let row=0;row<2;row++){const xx=x+11+col*(w-31),yy=y+8+row*23;if(yy+17<660){d.detail(rect(xx,yy,13,17),1.4,false);d.detail([[xx+6.5,yy],[xx+6.5,yy+17]],1,false);d.wash([[xx+9,yy+3],[xx+9,yy+14]],5,.22)}}
 d.detail(rect(mid-7,643,14,21),1.4,false)
 }
}
export function domMarks(){const d=design(11232)
 // 3 stages. Lower square to first gallery, narrower square belfry, octagonal lantern.
 const x=313,b=667,f=139,s=44,y1=419,y2=225,y3=92
 d.outline([[x,b],[x,y1],[x+f,y1],[x+f+ s,y1-12],[x+f+s,b-12],[x+f,b],[x,b]],4,false)
 d.outline([[x+f,b],[x+f,y1]],3.2,false)
 const mx=325,mw=117,ms=40
 d.outline([[mx,y1],[mx,y2],[mx+mw,y2],[mx+mw+ms,y2-12],[mx+mw+ms,y1-12]],3.4,false);d.outline([[mx+mw,y1],[mx+mw,y2]],2.8,false)
 const a=341,c=430,edge=466
 d.outline([[a,y2],[a,112],[354,y3],[412,y3],[c,105],[edge,96],[edge,y2-12]],3.3,false)
 d.outline([[c,105],[c,y2],[edge,y2-12]],2.7,false)
 // Short roof, Gothic crown and finial (not a tall invented needle spire).
 d.outline([[354,92],[384,64],[412,92]],2.8,false);d.detail([[384,64],[384,51],[384,42]],2,false);d.detail([[374,51],[394,51]],1.5,false);d.detail([[384,42],[394,38],[399,42]],1.4,false)
 for(const [xx,yy] of [[341,112],[354,92],[412,92],[430,105],[466,96]])pinnacle(d,xx,yy,16)
 band(d,306,y1,151,46);band(d,319,y2,128,45)
 for(const xx of [313,452,496])pinnacle(d,xx,y1-12,27);for(const xx of [325,442,482])pinnacle(d,xx,y2-11,23)
 // Large lower portal and paired upper recesses.
 opening(d,382,535,51,667,true)
 opening(d,344,441,30,525);opening(d,382,438,35,525);opening(d,420,441,30,525)
 opening(d,337,540,22,657);opening(d,428,540,22,657)
 opening(d,474,435,25,520);opening(d,474,540,25,646)
 // Belfry and characteristic clock on central tall lancet.
 opening(d,345,244,27,408);opening(d,384,239,43,408,true);opening(d,423,244,26,408);opening(d,462,232,26,397,true)
 d.detail(close(oval(384,335,15.7,15.7,36)),2.9);d.detail(close(oval(384,335,12.7,12.7,32)),1.6)
 for(let n=0;n<12;n++){const q=n*Math.PI/6;d.detail([[384+10*Math.sin(q),335-10*Math.cos(q)],[384+13*Math.sin(q),335-13*Math.cos(q)]],1.2,false)}
 d.detail([[384,326],[384,335],[392,339]],2.3,false)
 // Three visible lantern facets; open sound windows, slim piers, tracery.
 opening(d,358,112,23,214,true);opening(d,389,103,34,214,true);opening(d,421,116,15,214,true);opening(d,448,111,22,203,true)
 for(const xx of [341,373,408,430,466]){d.detail([[xx,115],[xx,213]],1.8,false);d.detail([[xx-2,145],[xx-2,202]],1,false,.62)}
 for(const xx of [313,321,445,452,489,496]){d.detail([[xx,y1+12],[xx,b-5]],1.4,false,.65)}
 // Layered cobalt shading on right faces, preserving ivory highlights and architectural recesses.
 for(let i=0;i<5;i++){d.wash([[460+i*7,y1+11-i*2],[460+i*7,b-19]],11,.15+i*.015);d.wash([[446+i*7,y2+12-i*2],[446+i*7,y1-15]],9,.16);d.wash([[435+i*5,119-i],[435+i*5,y2-19]],7,.14)}
 for(let i=0;i<3;i++){d.wash([[319+i*5,y1+15],[319+i*5,b-12]],8,.10);d.wash([[329+i*5,y2+18],[329+i*5,y1-16]],8,.11)}
 // Restrained horizontal masonry joints, not a dense regular grid.
 const random=rng(1382)
 for(let n=0;n<46;n++){const y=435+random()*218,xx=random()<.5?315+random()*13:440+random()*9;d.detail([[xx,y],[xx+5+random()*5,y]],.95,false,.47)}
 for(let n=0;n<24;n++){const y=238+random()*173,xx=random()<.5?326+random()*7:433+random()*7;d.detail([[xx,y],[xx+4+random()*5,y]],.9,false,.44)}
 houses(d)
 d.outline([[98,665],[215,669],[319,667],[462,666],[577,667],[698,665]],2.6)
 for(let n=0;n<17;n++){const xx=105+n*34,y=683+(n%3)*7;d.detail([[xx,y],[xx+18,y-2]],1.5,true,.48)}
 // Open sky and modest cloud wisps; no fictitious canal at the base.
 for(const [cx,cy] of [[179,286],[565,340],[197,455]]){d.wash([[cx-52,cy+4],[cx-27,cy-5],[cx,cy+2],[cx+34,cy]],19,.10);d.detail([[cx-40,cy+9],[cx-5,cy+7],[cx+24,cy+10]],1.2,true,.33)}
 cornerOrnaments(d);return d.marks
}
