import {oval,type P} from '../../../.anidoodle-generated/engine/src/canvas-core/core'
import {design,cornerOrnaments,type Design} from './brushes'
export type Subject='canal'|'ship'|'bird'
const closed=(p:P[]):P[]=>[...p,p[0]]
const rect=(x:number,y:number,w:number,h:number):P[]=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]
function waves(d:Design,y:number,rows:number){for(let j=0;j<rows;j++)for(let i=0;i<5;i++){const x=112+i*114+(j%2)*18,yy=y+j*26+(i%2)*5;d.detail([[x,yy],[x+23,yy-5],[x+47,yy+1],[x+77,yy-3]],1.8,true,.56)}}
function canal(d:Design){
 const houses=[{x:109,w:137,y:327,t:180},{x:252,w:142,y:285,t:133},{x:400,w:132,y:320,t:190},{x:538,w:151,y:349,t:230}]
 for(const [i,h] of houses.entries()){const {x,w,y,t}=h,mid=x+w/2
 const roof:P[]=i===1?[[x,y],[x,y-35],[x+19,y-35],[x+19,y-65],[x+38,y-65],[x+38,y-99],[mid,t],[x+w-38,y-99],[x+w-38,y-65],[x+w-19,y-65],[x+w-19,y-35],[x+w,y-35],[x+w,y]]:i===2?[[x,y],[x+5,y-25],[x+29,y-46],[x+35,y-78],[mid-13,t+15],[mid,t],[mid+13,t+15],[x+w-35,y-78],[x+w-29,y-46],[x+w-5,y-25],[x+w,y]]:[[x,y],[mid,t],[x+w,y]]
 d.outline([[x,535],...roof,[x+w,535]],3.5,false);d.outline([[x,y],[x+w,y]],2.5,false)
 for(let j=0;j<5;j++)d.wash([[x+9+j*9,y+8],[x+9+j*9,525]],12,.13)
 for(let row=0;row<3;row++)for(let col=0;col<2;col++){const xx=x+22+col*(w-75),yy=y+13+row*55;d.detail(rect(xx,yy,29,39),2.5,false);d.detail([[xx+14,yy],[xx+14,yy+39]],1.5,false);d.detail([[xx,yy+19],[xx+29,yy+19]],1.5,false);d.wash([[xx+22,yy+5],[xx+22,yy+34]],10,.32)}
 d.detail(rect(mid-14,488,28,47),2.4,false);d.detail([[mid-14,508],[mid+14,508]],1.3,false);d.detail( closed(oval(mid,y-25,10,14,18)),2.3)
 for(let k=0;k<4;k++)d.detail([[x+5,y+49+k*46],[x+15,y+49+k*46]],1.4,false,.6)
 }
 d.outline([[94,552],[219,548],[341,551],[500,549],[706,551]],3.7);d.outline([[104,574],[194,574],[221,554],[266,548],[311,554],[340,574],[464,574]],3.4);d.outline([[199,574],[229,594],[269,601],[309,594],[341,574]],3.2)
 for(let i=0;i<8;i++){const x=130+i*76;d.wash([[x,586],[x+9,618],[x-3,651]],13,.12)}waves(d,618,3)
}
function ship(d:Design){
 d.outline([[152,456],[213,475],[340,484],[493,474],[640,438],[604,524],[540,559],[337,579],[224,552],[152,456]],5)
 d.outline([[174,477],[306,502],[471,498],[621,466]],3.7);d.outline([[240,537],[365,554],[510,538],[591,509]],2.6)
 for(let i=0;i<8;i++){const y=489+i*9;d.wash([[234+i*5,y],[365,y+14],[500,y+1],[570-i*2,y-14]],11,.25)}
 d.outline([[371,482],[365,174]],5,false);d.outline([[510,469],[493,221]],4,false);d.outline([[244,470],[228,277]],3.7,false);d.outline([[595,450],[695,381]],3,false)
 const sails:P[][]=[[[258,234],[473,214],[450,281],[411,320],[297,326],[258,234]],[[278,341],[462,332],[438,401],[399,444],[299,429],[278,341]],[[453,255],[574,251],[560,331],[482,338],[453,255]],[[451,350],[583,342],[561,413],[486,423],[451,350]],[[179,296],[303,283],[280,344],[203,367],[179,296]],[[588,345],[674,400],[585,425],[588,345]]]
 for(const p of sails){d.outline(p,3.2);for(let i=0;i<3;i++){const a=p[0],b=p[1],z=p[p.length-2];const t=.15+i*.13;d.wash([[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+8],[a[0]+(b[0]-a[0])*t+7,(a[1]+z[1])/2],[z[0]+i*13,z[1]-8]],13,.21)}}
 d.detail([[365,174],[410,185],[449,170],[438,202],[402,204],[365,192]],2.8);for(const a of [[228,277],[365,174],[493,221]] as P[]){d.detail([a,[168,455]],1.5,false,.65);d.detail([a,[632,440]],1.5,false,.65)}
 for(let i=0;i<7;i++){const x=286+i*43;d.detail(rect(x,510,13,10),2,false)}waves(d,590,4)
}
function bird(d:Design){
 d.outline([[200,547],[304,518],[409,502],[510,482],[611,445]],7);d.outline([[207,556],[330,528],[420,514],[514,494],[617,452]],3.1)
 d.outline([[343,473],[297,444],[272,384],[294,319],[352,292],[409,305],[454,264],[501,264],[530,292],[524,330],[491,361],[467,429],[420,474],[343,473]],4.8)
 d.outline([[296,372],[224,428],[181,499],[263,475],[340,438]],4);d.outline([[524,295],[574,311],[525,323]],3.7,false)
 d.outline([[327,348],[388,329],[444,360],[425,425],[363,457],[327,348]],3.6)
 for(let i=0;i<9;i++){const x=343+i*8;d.wash([[x,356],[x+20,386],[x+13,424]],13,.23);d.detail([[x,365],[x+24,390],[x+10,424]],1.8)}
 for(let i=0;i<7;i++){d.wash([[308+i*19,415],[329+i*16,445],[355+i*12,468]],12,.16);d.detail([[207+i*13,473-i*5],[249+i*12,431-i*2],[286+i*8,399]],1.9)}
 d.detail(closed(oval(503,291,8,8,18)),3);d.detail([[503,291],[504,292]],5,false);d.detail([[399,471],[393,501],[380,513],[406,504]],3);d.detail([[431,465],[437,500],[425,510],[449,501]],3)
 const stem=(p:P[])=>{d.outline(p,2.7);for(let i=1;i<p.length-1;i++){const [x,y]=p[i],s=i%2?1:-1;const leaf:P[]=[[x,y],[x+35*s,y-35],[x+64*s,y-31],[x+42*s,y-3],[x,y]];d.outline(leaf,2.2);d.wash([[x+8*s,y-5],[x+45*s,y-22]],13,.25);d.detail([[x,y],[x+49*s,y-26]],1.4)}}
 stem([[236,548],[185,518],[153,471],[151,411],[176,363]]);stem([[540,492],[590,523],[622,574],[620,631]]);stem([[294,529],[315,580],[286,632]])
 for(const [x,y] of [[176,363],[620,631],[286,632]]){for(let i=0;i<5;i++){const a=i*Math.PI*2/5,px=x+Math.cos(a)*20,py=y+Math.sin(a)*20;d.outline(closed(oval(px,py,12,17,14)),2.1);d.wash([[px,py-6],[px,py+6]],8,.3)}d.detail(closed(oval(x,y,7,7,16)),2)}
}
export function createSubject(subject:Subject){const d=design(subject==='canal'?101:subject==='ship'?203:307);({canal,ship,bird}[subject])(d);cornerOrnaments(d);return d.marks}
