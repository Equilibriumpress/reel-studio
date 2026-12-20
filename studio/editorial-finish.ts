import type {FilmFrame} from './film'
const smooth=(v:number)=>{const a=Math.max(0,Math.min(1,v));return a*a*(3-2*a)}
const palettes=['#ffbe74','#a63f23','#70e2ca','#994225','#99c5ff','#fe9aab','#e9c882','#adc4ff','#f0b879']
export function finish(f:FilmFrame,code:string,credit:string,detail:string){
 const {ctx:c,project:p,time:t}=f
 const group=Number(code[0]),light=group===1||group===3&&code!=='3-3',map=code==='2-3'
 const fg=light?'#172734':'#faf4e9',accent=palettes[group],bg=light?'#f0e5cf':'#0b1c2b'
 const i=Math.max(0,p.scenes.findIndex(s=>s.id===f.scene.id)),s=p.scenes[i]
 const local=t-p.scenes.slice(0,i).reduce((a,b)=>a+b.seconds,0)
 const enter=smooth(local/.32),fade=smooth((s.seconds-local)/.18)
 c.save()
 try{
 c.textAlign='left';c.textBaseline='alphabetic'
 function line(str:string,y:number,size:number,color:string,weight=600,serif=false){
 let n=size
 do{c.font=weight+' '+n+'px '+(serif?'Georgia,serif':'system-ui,sans-serif');if(c.measureText(str).width<=856)break;n--}while(n>23)
 c.fillStyle=color;c.fillText(str,92,y,856)
 }
 if(map){
 const wash=c.createLinearGradient(0,0,0,440);wash.addColorStop(0,'#071522f5');wash.addColorStop(.76,'#071522df');wash.addColorStop(1,'#07152200');c.fillStyle=wash;c.fillRect(0,0,1080,440)
 }else{
 const wash=c.createLinearGradient(0,0,0,420);wash.addColorStop(0,bg);wash.addColorStop(.76,bg);wash.addColorStop(1,bg+'00');c.fillStyle=wash;c.fillRect(0,0,1080,420)
 }
 c.fillStyle=accent;c.fillRect(92,173,48+84*smooth(t/.65),6)
 line(p.title,290+14*(1-smooth(t/.5)),74,fg,650,light||group===6||group===7)
 if(map){line(s.caption,360,36,fg);return}
 const bottom=c.createLinearGradient(0,1380,0,1660);bottom.addColorStop(0,bg+'00');bottom.addColorStop(.26,bg);bottom.addColorStop(1,bg)
 c.fillStyle=bottom;c.fillRect(0,1380,1080,540)
 for(let j=0;j<3;j++){c.fillStyle=fg+'33';c.fillRect(92+j*288,1450,270,4);c.fillStyle=accent;c.fillRect(92+j*288,1450,270*(j<i?1:j===i?Math.min(1,Math.max(0,local/s.seconds)):0),4)}
 c.save();c.globalAlpha=(.4+.6*enter)*(i===2?1:.5+.5*fade)
 const y=1530+12*(1-enter)
 c.font='600 46px system-ui'
 const words=s.caption.split(' ');let split=0,best=Infinity
 if(c.measureText(s.caption).width>850)for(let k=1;k<words.length;k++){
 const score=Math.max(c.measureText(words.slice(0,k).join(' ')).width,c.measureText(words.slice(k).join(' ')).width)
 if(score<best){best=score;split=k}}
 line(split?words.slice(0,split).join(' '):s.caption,y,46,fg)
 if(split)line(words.slice(split).join(' '),y+56,46,fg)
 c.restore()
 if(credit)line(credit,1660,26,fg,400)
 else if(['2-0','2-1','2-2','2-4','0-6'].includes(code))line(detail,1650,30,accent,500)
 }finally{c.restore()}
}
