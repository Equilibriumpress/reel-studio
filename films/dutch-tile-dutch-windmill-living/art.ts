import {oval,type P} from '../../.anidoodle-generated/engine/src/canvas-core/core'
import {design} from '../../motion/custom-styles/dutch-tile-v1.1/brushes'
import {ornaments} from '../../motion/custom-styles/dutch-tile-v1.1/ornaments'
const closed=(p:P[]):P[]=>[...p,p[0]]
const rect=(x:number,y:number,w:number,h:number):P[]=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]
export function windmillMarks(){
 const d=design(1762),o=(p:P[],width=3)=>d.outline(p,{width,smooth:false}),detail=(p:P[],width=1.8)=>d.detail(p,{width,smooth:false})
 // Original generic tower mill: tapered masonry body, rotating cap, four lattice sails.
 const tower:P[]=[[342,626],[362,329],[438,329],[466,626]],cap:P[]=[[350,330],[355,309],[375,278],[404,267],[434,285],[449,314],[454,330]]
 o(closed(tower),4);d.outline(cap,{width:4});d.area(tower,{width:32,alpha:.12,angle:83});d.area([...cap,[350,330]],{width:19,alpha:.26,angle:45})
 d.area([[414,331],[438,331],[466,625],[430,625]],{width:22,alpha:.19,angle:83})
 detail([[349,612],[459,612]],3);detail([[354,550],[454,550]],2);detail([[361,402],[446,402]],2)
 o(rect(385,562,33,64),2.6);d.area([[392,569],[411,569],[411,625],[392,625]],{width:12,alpha:.30,angle:90})
 for(const y of [373,456,516]){o(rect(389,y,23,31),2.2);detail([[400.5,y],[400.5,y+31]]);detail([[389,y+15],[412,y+15]]);d.area([[404,y+3],[409,y+3],[409,y+27],[404,y+27]],{width:4,alpha:.26,angle:90})}
 const masonry:P[][]=[];for(let j=0;j<14;j++){const y=352+j*18,x=363-(y-329)*.062;masonry.push([[x+3,y],[x+19,y-1]]);if(j%2)masonry.push([[436,y],[448+(y-329)*.04,y]])}d.hatch(masonry,{width:1.1,alpha:.4})
 const center:P=[400,308]
 const rotor=d.marks.length
 // Four sail frames rotate about the same hub; leading spar and lattice remain distinct.
 for(let j=0;j<4;j++){const a=-Math.PI*.73+j*Math.PI/2,cs=Math.cos(a),sn=Math.sin(a),t=(u:number,v:number):P=>[center[0]+u*cs-v*sn,center[1]+u*sn+v*cs]
 o([t(0,0),t(216,0)],5);o([t(54,0),t(59,38),t(206,38),t(216,0)],2.8)
 d.area([t(63,5),t(208,5),t(201,34),t(65,34)],{width:13,alpha:.13,angle:(a*180/Math.PI)+90})
 const grid:P[][]=[];for(let u=68;u<212;u+=13)grid.push([t(u,1),t(u,37)]);for(const v of [13,26])grid.push([t(60,v),t(209,v)]);d.hatch(grid,{width:1.6,alpha:.82})
 }
 d.outline(closed(oval(400,308,13,13,28)),{width:3.6});d.wet([[393,308],[407,308]],{width:12,alpha:.35})
 const tag=(i:number,key:string)=>d.marks.slice(i).forEach(m=>Object.assign(m,{motion:key}))
 tag(rotor,'rotor')
 // Low polder landscape with a ditch and reeds; no claim to a specific real site.
 d.outline([[96,617],[178,606],[267,613],[343,626],[466,626],[578,612],[700,621]],{width:2.6})
 d.outline([[108,682],[219,654],[300,653],[338,668],[265,704],[171,716]],{width:2.5})
 for(const x of [234,538]){
 o(rect(x,568,68,39),2);const roof:P[]=[[x-5,568],[x+14,546],[x+52,546],[x+73,568]]
 o(closed(roof),2);d.area(roof,{width:9,alpha:.25,angle:12})
 for(const dx of [7,46]){detail(rect(x+dx,578,12,16));detail([[x+dx+6,578],[x+dx+6,594]])}
 detail(rect(x+25,579,13,28))
 }
 for(const x of [130,174,660]){
 o([[x-6,607],[x,545],[x+9,541],[x+4,607]],2)
 const twigs:P[][]=[]
 for(let i=-6;i<=6;i++){const y=475+Math.abs(i)*6;twigs.push([[x,550],[x+i*4,y+12],[x+i*6,y],[x+i*7,y+24]])}
 d.hatch(twigs,{width:2,alpha:.68});d.wet([[x-22,533],[x,503],[x+25,530]],{width:24,alpha:.14})
 }
 for(let i=0;i<6;i++)detail([[362+i*5,326],[377+i*4,291],[397+i*3,275]],1.3)
 const water=d.marks.length
 d.wet([[125,692],[203,670],[275,666],[301,670],[239,693],[166,707]],{width:24,alpha:.17})
 for(let i=0;i<8;i++){const x=238-i*10,y=673+i*4;d.dry([[x,y],[x+35+i%3*7,y+1]],{width:2,alpha:.45})}
 tag(water,"water")
 for(let i=0;i<9;i++){const x=112+i*68,y=640+i%3*13;d.dry([[x,y],[x+22,y-5],[x+42,y-1]],{width:6,alpha:.38})}
 for(const [x,y] of [[153,630],[212,645],[602,643],[645,632]]){const reed=d.marks.length;d.detail([[x,y],[x-8,y-29],[x-17,y-39]],{width:2.3});d.detail([[x,y],[x+5,y-25],[x+12,y-36]],{width:2});d.wet([[x-12,y-5],[x+11,y-6]],{width:8,alpha:.19});tag(reed,"reed"+y)}
 const sky=d.marks.length
 d.wet([[115,177],[155,167],[198,177],[232,174]],{width:20,alpha:.09});d.wet([[560,212],[597,202],[640,213],[674,210]],{width:18,alpha:.09})
 for(const x of [91,559])d.detail([[x,245],[x+22,239],[x+48,216],[x+79,231],[x+97,227],[x+130,246]],{width:2,alpha:.42})
 tag(sky,"sky")
 ornaments(d,'oxhead');return d.marks
}
