import type {FrameRequest} from './film'
const plates=new Map<string,HTMLImageElement>()
const keyAt=(t:number)=>t>=24.5?'plate':String(1+Math.min(19,Math.floor(t<23?t*20/23:(t-23)*20/1.5))).padStart(2,'0')
const sources=import.meta.glob('./orm-plates/*.jpg',{query:'?url',import:'default',eager:true}) as Record<string,string>
export async function beforeFrame(r:FrameRequest){
 if(r.project.id!=='orm-04'||!Object.keys(sources).length)return
 const key=keyAt(r.time)
 if(plates.has(key))return
 const src=sources['./orm-plates/'+key+'.jpg']
 if(!src)throw Error('Missing ORM-04 plate '+key)
 const img=new Image();img.src=src;await img.decode()
 if(r.signal?.aborted)return
 if(plates.size>=3)plates.delete([...plates.keys()][0])
 plates.set(key,img)
}
export function release(){plates.clear()}
import type {FilmFrame} from './film'
import type {Project} from './model'
import {names} from './masters'
import {cue} from '../motion/audio'
import {shapeGlitch} from '../motion/effects'
const gold='#f2e279',milk='#f7f1e4',night='#152438',red='#bf4a42'
const hues=[36,204,17,175,40,0,265,30,152,229,48,212,340,0,190,8,55,96,290,210]
export function draw({ctx:c,project:p,scene,local,time}:FilmFrame){
 const i=Number(p.id.slice(-1))-1,list=names[i],k=list.indexOf(scene.title),a=Math.max(0,Math.min(1,local/scene.seconds)),e=1-(1-a)**3
 const box=(x:number,y:number,w:number,h:number,f:string,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 const dot=(x:number,y:number,r:number,f:string)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 const txt=(s:string,x:number,y:number,n:number,f=milk,w=940)=>{c.font='800 '+n+'px system-ui';c.fillStyle=f;c.textAlign='center';c.fillText(s,x,y,w)}
 const face=(x:number,y:number,z:number)=>{c.save();c.translate(x,y);c.scale(z,z);box(-260,143,520,550,'#317778',135);box(-58,70,116,140,'#bc7955',40);dot(0,0,160,'#ecad80');box(-160,-174,320,105,'#352623',62);dot(-118,-86,42,'#352623');for(const j of [-1,1]){dot(j*59,-9,24,milk);dot(j*59,-9,11,night)}box(-33,64,66,9+8*Math.abs(Math.sin(time*8)),night,9);c.restore()}
 function effect(s:string){
 c.save();c.beginPath();c.rect(0,0,600,900);c.clip()
 box(0,0,600,900,s==='green screen'?'#65ae87':'#2f4961')
 const z=s==='vertigo'?1+e*.8:1
 for(let j=0;j<7;j++)box(297+(j-3)*95*z,0,6,900,'#ffffff25')
 if(s==='depth scatter')txt('DEPTH',300,333,160,milk,590)
 if(s==='paper cut'){box(0,0,600,900,'#e5dbc6');dot(300,392,162,'white');box(189,175,214,44,gold)}
 if(s==='frame break')box(45,305,510,550,milk,25)
 const scale=s==='zoom through'?1+2*a*a:s==='digital zoom'?1+.36*e:s==='pull back'?1.9-e:s==='frame break'?.72:.87
 if(s==='before + after'){box(0,0,600*a,900,'#b67c52');box(600*a,0,5,900,gold)}
 face(300,395,scale)
 if(s==='headline wall'||s==='editor UI'||s==='checklist'||s==='comment'){
 const labels=s==='headline wall'?['BREAKING','ON AIR','NEWS']:s==='editor UI'?['Timeline','Edit clip','Export']:s==='comment'?['Your pick?','Orbit','Nice choice']:['Select','Edit','Done']
 labels.forEach((v,j)=>{const x=(j%2?316:12)+(j%2?1:-1)*315*(1-e);box(x,90+j*277,270,86,s==='editor UI'?night:milk,12);txt(v,x+135,146+j*277,36,s==='editor UI'?milk:night,255)})}
 if(s==='phone flip'){const w=220*Math.abs(Math.cos(a*6.28));box(390-w/2,379,w,405,night,24);box(390-w*.43,399,w*.86,360,a<.5?gold:milk,12)}
 if(s==='orbit')for(let j=0;j<6;j++){let v=a*6.28+j*1.047;box(250+209*Math.cos(v),438+150*Math.sin(v),95,138,j%2?gold:red,13)}
 if(s==='doodle boil'){c.strokeStyle=gold;c.lineWidth=7;c.beginPath();for(let j=0;j<80;j++){let v=j*.08,r=176+8*Math.sin(j*3+Math.floor(a*10));c.lineTo(300+r*Math.cos(v),386+r*Math.sin(v))}c.stroke()}
 if(s==='chart grow')for(let j=0;j<5;j++)box(60+j*98,820-(j+1)*81*e,74,(j+1)*81*e,gold)
 if(s==='cover story'){txt('PORTRAIT',300,150+60*e,98,milk,560);txt('THE ART ISSUE',300,788,48)}
 if(s==='sticky text'||s==='paper cut'||s==='depth scatter'||s==='digital zoom'){box(70,800-e*180,460,93,gold,9);txt(s==='digital zoom'?scale.toFixed(2)+'×':s.toUpperCase(),300,863-e*180,53,night,440)}
 c.restore()
 }
 c.save()
 try{
 box(0,0,1080,1920,night)
 if(i>=4){
 
 if(i===4){for(let j=0;j<9;j++){const v=k===0?0:k===1?0:k===2?e:1,x=126+(j%3)*280+(1-v)*60*Math.sin(j*31),y=540+Math.floor(j/3)*268+(1-v)*85*Math.cos(j*11);c.globalAlpha=k===4&&j!==0?.18:1;box(x,y,236,215,j%3===0&&k>0?gold:milk,22);txt(['Write','Read','Plan','Call','Check','Sort','Send','Print','File'][j],x+118,y+118,46,night,220);if(k>=3)txt(String(j+1),x+38,y+49,28,red)}c.globalAlpha=1}
 if(i===5){box(85,800,910,150,'#446078',65);for(let j=0;j<3;j++){box(118+j*302,1170,238,182,'#30445b',24);txt(['Small','Large','Green'][j],237+j*302,1290,37)}
 for(let j=0;j<9;j++){const v=k<3?0:k===3?e:1;dot((122+103*j)*(1-v)+(230+(j%3)*302+48*(Math.floor(j/3)-1))*v,875+v*(238-64*Math.floor(j/3)),j%3===1?40:25,j%3===2?'#99be69':red)}
 if(k===1||k===2){box(105+800*a,705,7,345,gold);txt(k===1?'RED / GREEN':'25 / 40',540,630,65,gold)}}
 if(i===6){box(0,0,1080,1920,'#2c1b19');box(286,585,508,754,'#e2b78a',92);box(310,610,460,703,'#3f2825',74);if(k>=2)box(326,1270-590*(k===2?e:1),428,590*(k===2?e:1),'#91522e',35)
 for(let j=0;j<86;j++)dot(360+(j*83)%354,1180-(j*41)%126-(k===1?(1-e)*600:0),10,'#201211')
 if(k===3)txt('OVERNIGHT',540,947,53,milk)
 if(k===4)for(let j=0;j<4;j++)box(369+j%2*157,746+Math.floor(j/2)*155+12*Math.sin(time+j),130,130,'#fff2dc99',22)
 if(k>0&&local<.35){const stage=surface(),q=stage.getContext('2d')!;q.drawImage(c.canvas,0,0,540,960);shapeGlitch(c,stage,stage,Math.floor(local*30),11,k)}}
 txt(p.title,540,321,66,gold);txt(scene.title,540,1525,56);return
 }
 const card=i===1||i===2
 if(i===0&&k>=0){c.save();c.translate(0,455);c.scale(1.8,1.8);effect(scene.title);c.restore()}
 else{box(0,0,1080,1920,'#354861');face(540,969,1.32)}
 const recap=i===3&&time>=23&&time<24.5
 const photo=i===3?plates.get(keyAt(time)):undefined
 if(photo){c.drawImage(photo,0,0,1080,1920);if(recap)return;if(k>=0)txt(scene.title,540,1540,64)}
 else if(i===3&&(k>=0||recap)){const k=recap?Math.min(19,Math.floor((time-23)*20/1.5)):list.indexOf(scene.title);c.save();c.globalCompositeOperation=k===5||k===13?'color':'overlay';box(0,0,1080,1920,'hsl('+hues[k]+' '+(k===5||k===13?0:64)+'% '+(k===13?22:47)+'%)');c.restore();if(k===13)box(0,0,1080,1920,'#0005');if(!recap)txt(String(k+1).padStart(2,'0')+'   '+list[k],540,1540,64);else return}
 if(k<0){
 if(time<2||i===3){box(50,1280,980,154,'#0e1726da',35);txt(scene.title,540,1377,54,gold,900);return}
 const f=Math.floor((time-[477,544,700][i]/30)*30+.001)
 const top=1290+250*Math.pow(1-Math.min(1,f/10),3)
 const sent=f>=51,word='STUDIO'.slice(0,Math.max(0,Math.floor((f-18)/2)))
 box(106,top,868,140,sent?milk:'#152438eb',70)
 dot(184,top+70,43,'#317778')
 c.textAlign='left';c.fillStyle=sent?night:milk;c.font='700 44px system-ui'
 c.fillText(sent?'STUDIO':f<18?'Add a comment…':word+(f%16<8?'|':''),262,top+87)
 if(!sent){dot(895,top+70,47,word.length===6?gold:'#728093');txt('↑',895,top+85,46,night)}
 else{dot(926,top+16,16,red);if(f>=58){box(198,1460,760,126,night,55);txt('Which effect is your favourite?',578,1538,39,milk,710)}}
 return}
 if(card){c.save();c.translate(372,1060+6*Math.sin(time*3));c.shadowColor='#0007';c.shadowBlur=22;box(-5,-5,346,607,milk,29);c.shadowBlur=0;c.beginPath();c.roundRect(0,0,336,597,24);c.clip();box(0,0,336,597,night);txt(scene.title,168,564,29,milk,306);c.scale(.56,.56);effect(scene.title);box(20,18,150,62,night,26);txt((k+1)+'/'+list.length,95,65,39);c.restore()}
 box(0,0,1080,274,'#101722db');txt(String(list.length),240,157,65,gold);txt(i===3?'colour grades':'video effects',588,157,64,milk,570);txt(['on a portrait','on a card','in motion','on one shot'][i],540,222,62,milk);for(const x of [70,535])box(x,247,453,32+46*Math.ceil(list.length/2),'rgba(28,28,28,.62)',20)
 const half=Math.ceil(list.length/2)
 list.forEach((v,j)=>{const x=85+465*Math.floor(j/half),y=286+(j%half)*46;txt(String(j+1).padStart(2,'0'),x+30,y,24,'#c7c9cd');if(i!==3||j<=k){c.textAlign='left';c.font='750 32px system-ui';c.fillStyle=j===k?gold:milk;c.fillText(v,x+66,y,375)}})
 }finally{c.restore()}
}
function surface(){const a=document.createElement('canvas');a.width=540;a.height=960;return a}
export function audio(ctx:OfflineAudioContext,p:Project){let t=0;p.scenes.forEach((s,j)=>{if(p.id==='orm-04'&&Math.abs(t-23)<.01)cue(ctx,ctx.destination,t,62,.045,1.8);else cue(ctx,ctx.destination,t,160+j%4*52,.024,.12);t+=s.seconds})}
