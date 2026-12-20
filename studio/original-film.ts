import type {FilmFrame} from './film'
import type {Project} from './model'
const tau=2*Math.PI,clamp=(n:number)=>Math.max(0,Math.min(1,n)),ease=(n:number)=>{let x=clamp(n);return x*x*(3-2*x)}
export function draw({ctx:c,project:p,time:t}:FilmFrame){
 const [g,k]=p.id.split('-').slice(-2).map(Number),u=t/12,b=Math.floor(t*2),phase=t*2-b,pulse=Math.exp(-phase*5),w=Math.sin(t*2),m=ease((t-2)/6)
 const ink='#102638',paper='#f7ecd5',red='#f77352',gold='#ffd276',mint='#60c2b0',colors=[red,gold,mint],light=g===1||g===6||g===0&&k===1,fg=light?ink:paper
 function rect(x:number,y:number,a:number,h:number,f:string){c.fillStyle=f;c.fillRect(x,y,a,h)}
 function dot(x:number,y:number,r:number,f:string){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 function line(x:number,y:number,a:number,h:number,f:string,d=9){c.beginPath();c.strokeStyle=f;c.lineWidth=d;c.moveTo(x,y);c.lineTo(a,h);c.stroke()}
 function label(s:string,x:number,y:number,size:number,f=fg){c.fillStyle=f;c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillText(s,x,y,900)}
 function landscape(offset:number,look:number){
 c.save();c.beginPath();c.rect(90,470,900,830);c.clip()
 const palette=[['#c4dddb','#728e86','#234554'],['#ffb888','#b45246','#441e36'],['#c4bfd9','#796f9b','#233554'],['#d7d4cb','#8b8881','#363735']][look%4]
 rect(90,470,900,830,palette[0]);dot(670,690,112,look===3?paper:gold)
 for(let j=0;j<4;j++){c.beginPath();c.moveTo(0,1390);for(let x=0;x<=1100;x+=10)c.lineTo(x,830+j*113+95*Math.sin(x/155+j*4+offset*(j+1))+24*Math.sin(x/41+j));c.lineTo(1100,1390);c.fillStyle=j%2?palette[2]:palette[1];c.fill()}
 c.restore()
 }
 c.save();rect(0,0,1080,1920,light?paper:ink)
 label(p.series!.toUpperCase(),540,215,32);label(p.title,540,335,72)
 if(g===0&&k===0){
 for(let i=0;i<36;i++){const j=i%3,a=ease((t-i*.12)/3),x=540+370*Math.sin(i*17+t*.4),y=910+370*Math.cos(i*13+t*.4);dot(x+(210+60*Math.floor(i/3)-x)*a,y+(680+225*j-y)*a,24+3*w,colors[j])}
 }else if(g===0&&k===1){const a=ease(t/3)-ease((t-9)/3);c.translate(540,920);c.rotate((1-a)*.7);for(let i=0;i<240;i++){const x=i-120;rect(x*3,-300*a,3,600*a,'hsl(32 46% '+(46+25*Math.cos(x/44+t*.36))+'%)')}label('FORM',0,35,102,paper)
 }else if(g===0&&k===2||g===4&&k===1){
 const words=g===0?['ONE','TWO','THREE']:['MOVE','WITH','TYPE'];words.forEach((s,i)=>{const a=ease((t%4-i*.5)*3);c.globalAlpha=a;label(s,540+(1-a)*(i%2?300:-300),710+i*212,150+24*pulse,colors[i])})
 }else if(g===0&&(k===3||k===6)||g===2&&k===1){
 const data=[34,62,47,83,70];line(115,1270,960,1270,fg)
 data.forEach((v,i)=>{const x=210+165*i,h=v*8*ease((t-i*.5)/3);if(k===6&&t>=6){for(let j=0;j<Math.round(h/20);j++)dot(x,1258-j*20,8,colors[i%3])}else rect(x-49,1270-h,98,h,colors[i%3]);label(String(Math.round(h/8)),x,1220-h,46);if(g===2&&i)line(x-165,1270-data[i-1]*8*ease((t-(i-1)*.5)/3),x,1270-h,paper,5)})
 }else if(g===0&&k===4||g===1||g===6||g===3&&k===3){
 landscape(g===1?t*(k===2?.016:.068):t*.04,g===0||g===3?Math.floor(t/3):0)
 if(g===6){const x=540+420*Math.sin(t*.6);c.save();c.beginPath();c.rect(x,470,1000,830);c.clip();landscape(t*.04,1);c.restore();line(x,470,x,1300,paper)}
 if(g===1&&k===0){c.save();c.translate(390,1040+20*w);c.rotate(-.11);rect(-265,-85,530,155,paper);label('FIELD NOTES',0,20,61,ink);c.restore();c.beginPath();c.arc(670,690,145,0,tau*ease(t/4));c.strokeStyle=red;c.lineWidth=11;c.stroke()}
 if(g===1&&k===1){for(let j=0;j<6;j++){let x=100+j*190-65*Math.sin(t*.55);line(x,1310,x,1080,ink,18);dot(x,1050,76,ink)}}
 }else if(g===0&&k===5){for(let j=0;j<9;j++){let a=j===4?ease((t-3)/4):1;rect(135+j*90,880-(1-a)*260,70,95,j===4?red:mint)}line(492,1020,568,1020,gold,6)
 }else if(g===4||g===0&&k===7){rect(155,590,770,620,paper);const a=.5-.5*Math.cos(t*.8);label(Math.round(a*100)+'%',540,850,132,ink);rect(250,980,580,22,ink);rect(250,980,a*580,22,mint);dot(250+a*580,991,39,red)
 }else if(g===2&&k===0){c.translate(540,900);for(let i=4;i>=0;i--){const y=(i-2)*(36+132*(.5-.5*Math.cos(t*.55)));c.beginPath();c.ellipse(0,y,306,81,.08*w,0,tau);c.fillStyle=colors[i%3];c.fill();c.strokeStyle=ink;c.stroke();label('0'+(i+1),0,y+16,46,ink)}
 }else if(g===2&&k===3){for(let i=0;i<9;i++)line(120,500+i*100,960,500+i*100,'#264354',3);for(let i=0;i<180;i++){const x=(n:number)=>540+280*Math.sin(n/33),y=(n:number)=>1280-n*4;line(x(i),y(i),x(i+1),y(i+1),i<180*u?gold:'#506475',15)}dot(540+280*Math.sin(180*u/33),1280-720*u,30,red)
 }else if(g===2&&k===4){let x=215+650*u,y=850+14*Math.cos(t*10);line(100,1150,980,1150,mint);dot(x,y-155,58,gold);line(x,y-90,x,y+100,paper,25);for(let j of [-1,1]){let d=j*Math.sin(t*5);line(x,y-50,x-105*d,y+68,red,20);line(x,y+100,x+98*d,1135,paper,23)}
 }else if(g===7){for(let i=0;i<820;i++){const a=ease((t-i%30*.09)/5),r=310+75*Math.sin(i*5);dot(540+(1-a)*480*Math.sin(i*71+t)+a*r*Math.cos(i),900+(1-a)*445*Math.cos(i*13+t)+a*r*Math.sin(i),4+2*pulse,colors[i%3])}
 }else if(g===3||g===5){
 c.save();if(g===5&&k===1){c.beginPath();c.arc(540+210*Math.sin(t),900,270,0,tau);c.clip()}
 if(g===3&&k>0){c.translate(540,915);c.rotate(k===2?.22*Math.sin(t*3):.04*w);rect(-340,-350,680,700,paper);label('0'+(1+Math.floor(t/3)),0,55,240,ink);for(let j of [-1,1])dot(j*330,175,60,gold)}
 else{for(let j of [-1,0,1]){let x=540+j*(g===5?90*pulse:50*w),f=colors[j+1];dot(x,795,185,f);dot(x,1250,248,f)}for(let j of [-1,1])dot(540+j*65,790,18,ink);rect(483,887,114,11,ink)}
 c.restore()
 }else if(g===2){for(let i=0;i<12;i++){let a=t*.55+i*tau/12;dot(540+300*Math.cos(a),900+300*Math.sin(a),20+15*Math.sin(t*3+i),colors[i%3])}}
 else{for(let i=0;i<8;i++){const h=i===b%8?180+360*pulse:90;rect(145+i*102,910-h/2,76,h,i%4===0?gold:mint)}label(b%4===0?'ACCENT':'BEAT',540,1300,60)}
 c.restore();rect(100,1460,880,6,light?'#d5c9b3':'#365366');rect(100,1460,880*u,6,red);label('INDEPENDENT STUDY   /   '+String(Math.min(12,Math.floor(t))).padStart(2,'0')+' S',540,1540,31)
}
export function audio(ctx:OfflineAudioContext,p:Project){
 const rhythm=['original-lab-8-0','original-lab-0-8','original-lab-0-2'].includes(p.id)
 for(let i=0;i<24;i+=rhythm?1:8){const t=i*.5,o=ctx.createOscillator(),v=ctx.createGain();o.frequency.value=i%4?330:165;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(i%4?.035:.075,t+.008);v.gain.exponentialRampToValueAtTime(.0001,t+.23);o.connect(v).connect(ctx.destination);o.start(t);o.stop(t+.24)}
}
