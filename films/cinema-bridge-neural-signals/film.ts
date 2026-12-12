import type {FilmFrame} from '../../studio/film'
import {SCENARIOS,MODEL_END,THRESHOLD,voltage,crossing} from '../../motion/cinema-bridge/synaptic-model'
import {E} from '../../motion/cinema-bridge/swiss-ease.js'
import {chapterReveal} from '../../motion/cinema-bridge/chapter-reveal'
import {cinemaScore} from '../../motion/cinema-score'
const W=1080,H=1920,ink='#081821',teal='#75d9ce',gold='#efbd72',paper='#e9efea',muted='#a5bbc4'
const outcomes=SCENARIOS.map(crossing)
const clamp=(x:number)=>Math.max(0,Math.min(1,x))
const X=(t:number)=>140+t/MODEL_END*800,Y=(v:number)=>1170-(v+.35)/1.9*600
export function draw({ctx:c,index,local:t,time}:FilmFrame){
 const i=Math.min(3,index),s=SCENARIOS[i],fire=outcomes[i],mt=MODEL_END*clamp((t-.45)/4.8)
 const text=(v:string,x:number,y:number,n:number,col=paper)=>{c.fillStyle=col;c.font='600 '+n+'px Arial';c.textAlign='left';c.fillText(v,x,y,900)}
 const line=(x:number,y:number,X:number,Y:number,col:string,w=2)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 const dot=(x:number,y:number,r:number,col:string)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 c.fillStyle=ink;c.fillRect(0,0,W,H);c.setLineDash([])
 text('CINEMA BRIDGE / SCIENTIFIC STUDY',85,245,27,teal);text(s.title,85,365,76)
 c.save();c.globalAlpha=E(clamp(t/.5));text('ILLUSTRATIVE SUMMED INPUT',140,500,28,muted)
 c.fillStyle='#102b36';c.fillRect(140,570,800,600)
 for(const v of [0,.5,1,1.5]){line(140,Y(v),940,Y(v),'#294650');text(String(v),85,Y(v)+10,24,muted)}
 c.setLineDash([12,10]);line(140,Y(THRESHOLD),940,Y(THRESHOLD),gold,3);c.setLineDash([]);text('THRESHOLD',710,Y(1)-15,24,gold)
 c.strokeStyle=teal;c.lineWidth=5;c.beginPath()
 for(let n=0;n<=Math.floor(mt*100);n++){const x=n/100,y=voltage(s,x);n?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y))}
 c.lineTo(X(mt),Y(voltage(s,mt)));c.stroke();dot(X(mt),Y(voltage(s,mt)),9,teal)
 const fired=fire!==null&&mt>=fire;if(fired&&fire!==null)dot(X(fire),Y(1),13,gold)
 text(fired?'SPIKE TRIGGERED':mt>=3.9?'NO SPIKE':'INPUTS ARRIVING',85,1280,48,fired?gold:paper)
 const words=s.copy.split(' ');let row='',y=1370;for(const word of words){const v=row?row+' '+word:word;c.font='600 35px Arial';if(row&&c.measureText(v).width>900){text(row,85,y,35,muted);row=word;y+=47}else row=v}if(row)text(row,85,y,35,muted)
 c.restore();text('Conceptual model · not measured data',85,1585,26,muted)
 c.fillStyle='#294650';c.fillRect(85,1650,910,4);c.fillStyle=teal;c.fillRect(85,1650,910*clamp(time/24),4)
 chapterReveal(c,t+1,1,W,210,ink,.35)
}
export function audio(ctx:OfflineAudioContext){cinemaScore(ctx,[6,6,6,6],[110,164.81,220,293.66],.08)}
