import {finish} from './editorial-finish'
import type {FilmModule,FilmFrame} from './film'
import {phone} from '../motion/ui'
import {showcase} from '../motion/showcase'
import {particleField} from '../motion/reconstruction'
import {createBreakdown,type Part} from '../motion/breakdown'
import {graph,minimal,stick} from '../motion/animator'
import {paperTexture,cutout,markerCircle,typeOn,underline} from '../motion/vox'
import {applyCube,parseCube,shapeGlitch,matte} from '../motion/effects'
import {phrase} from '../motion/typography'
import {cue} from '../motion/audio'
import {duration} from './model'
import type {createMapRoute} from '../motion/maplibre'
const cream='#f6ead3',blue='#102738',amber='#ffbd60',sea='#72d3bc'
function surface(w=900,h=900){const a=document.createElement('canvas');a.width=w;a.height=h;return a}
async function still(i:number){
 const base=import.meta.env.BASE_URL+'media/editorial28/'+i
 const v=new Image();v.src=base+'.jpg'
 const [meta]=await Promise.all([fetch(base+'.json').then(r=>{if(!r.ok)throw Error('Missing archive credit '+i);return r.json()}),v.decode()])
 const a=surface(),n=Math.min(v.naturalWidth,v.naturalHeight)
 a.getContext('2d')!.drawImage(v,(v.naturalWidth-n)/2,(v.naturalHeight-n)/2,n,n,0,0,900,900)
 return {a,credit:'NASA / '+meta.credit+' · '+decodeURIComponent(meta.source.split('/').pop())}
}
async function look(src:HTMLCanvasElement,i:number){
 const a=surface(),c=a.getContext('2d')!
 const table=['LUT_3D_SIZE 3']
 for(let b=0;b<3;b++)for(let g=0;g<3;g++)for(let r=0;r<3;r++){
 const l=(.2126*r+.7152*g+.0722*b)/2
 table.push((i===0?[r*.46+.08,g*.47+.025,b*.39]:i===1?[r*.39,g*.49,b*.47+.06]:[l,l,l]).join(' '))
 }
 const lut=parseCube(table.join('\n'))
 c.drawImage(src,0,0)
 const data=c.getImageData(0,0,900,900)
 for(let y=0;y<900;y+=30){if(y%120===0)await new Promise(r=>setTimeout(r,0));applyCube(new ImageData(data.data.subarray(y*3600,(y+30)*3600),900,30),lut)}
 c.putImageData(data,0,0);return a
}
export function make(id:string):FilmModule{
 const code=id.slice('original-lab-'.length),photo=['1-0','1-1','1-2','3-3','5-0','5-1','6-0','0-4','3-1','3-2','7-0'].includes(code)
 let maskLayer:HTMLCanvasElement|undefined
 let credit=''
 let field:ReturnType<typeof particleField>|undefined,portrait:HTMLCanvasElement|undefined
 let model:ReturnType<typeof createBreakdown>|undefined,map:ReturnType<typeof createMapRoute>|undefined
 let img:HTMLCanvasElement|undefined,paper:ReturnType<typeof paperTexture>|undefined,grades:HTMLCanvasElement[]=[]
 return {
 async prepare(p){
 if(code==='2-3'){
 const {createMapRoute,greatCircle}=await import('../motion/maplibre')
 map=createMapRoute({from:{name:'Amsterdam',lon:4.9041,lat:52.3676},to:{name:'Lisbon',lon:-9.1393,lat:38.7223},route:greatCircle([4.9041,52.3676],[-9.1393,38.7223]),duration:duration(p),mode:'fly',style:'light',attribution:'© OpenStreetMap contributors · OpenFreeMap · OpenMapTiles',provenance:'City centres · great-circle illustration'})
 await map.prepare()
 }
 if(code==='3-0'){
 portrait=surface();const q=portrait.getContext('2d')!
 q.fillStyle=blue;q.fillRect(0,0,900,900)
 for(const [x,y,r,f] of [[450,970,365,sea],[450,350,236,amber],[370,345,19,blue],[530,345,19,blue]] as const){q.beginPath();q.arc(x,y,r,0,Math.PI*2);q.fillStyle=f;q.fill()}
 q.beginPath();q.arc(450,395,80,.2,2.94);q.strokeStyle=blue;q.lineWidth=12;q.stroke()
 }
 if(photo){const asset=await still((p as Project & {editorialIndex:number}).editorialIndex);img=asset.a;credit=asset.credit;
 if(code==='7-0'){const sprite=surface(22,22);sprite.getContext('2d')!.drawImage(img,432,432,22,22,0,0,22,22)
 field=particleField({image:img,sprite,box:[90,420,900,900],pitch:12,density:.32,seed:27,release:[0,2],lifetime:[1.2,2.8],spriteMatte:'alpha'})}
 if(code.startsWith('1-'))paper=paperTexture('#f3e7d0',81)
 if(['0-4','3-3','1-1','6-0','5-0'].includes(code)){grades=[];for(let i=0;i<(['3-3','0-4'].includes(code)?3:1);i++){await new Promise(r=>setTimeout(r,0));grades.push(await look(img,i))}}}
 },
 async beforeFrame(r){if(map)await map.frame(r.time,r)},
 release(){maskLayer=undefined;field=undefined;portrait=undefined;model?.dispose();model=undefined;map?.release();map=undefined;grades=[];img=undefined;paper=undefined},
 draw(f:FilmFrame){
 const {ctx:c,time:t,project:p}=f,T=duration(p),u=t/T
 
 const text=(s:string,y:number,size=52,color=cream)=>{c.fillStyle=color;c.textAlign='center';c.font='bold '+size+'px system-ui';c.fillText(s,540,y,900)}
 if(map){map.draw(c);finish(f,code,'','');return}
 const ramp=(x:number)=>{const v=Math.min(1,Math.max(0,x));return v*v*(3-2*v)}
 c.save()
 try{
 c.fillStyle=blue;c.fillRect(0,0,1080,1920)
 if(paper)c.drawImage(paper,0,0,1080,1920)
 const ink=paper?blue:cream
 
 let caption=''
 c.save();c.beginPath();c.rect(0,325,1080,1110);c.clip();try{
 if(code==='0-7'||code==='4-0'){
 const edit=code==='0-7',done=u>.72
 c.textAlign='left';phone(c,{title:edit?'Edit duration':'Choose a look',rows:(edit?['Duration','Frame rate','Size']:['Natural','Warm','Cool']).map((name,i)=>({name,value:edit?[Math.round(10+14*ramp((u-.22)*2))+' seconds','30 fps','1080 × 1920'][i]:i===Math.min(2,Math.floor(u*4))?'Selected':'Preview',selected:edit?i===0:i===Math.min(2,Math.floor(u*4))})),action:done?'Saved':'Apply',done},t);caption=done?'Change saved':'Preview the change'
 }else if(code==='7-0'&&field){field.draw(c,4.7*(1-u));caption='Source-derived particles';}
 else if(['3-0','3-1','3-2'].includes(code)){
 const kinds=code==='3-0'?['digital-zoom','doodle-boil','sticky-text','before-after'] as const:code==='3-1'?['held-card','paper-cut','frame-break','depth-scatter'] as const:['orbit','green-screen','comment-cta','grade-ledger'] as const
 c.textAlign='left';showcase(c,kinds[Math.min(3,Math.floor(u*4))],t%(T/4),(portrait||img)!);c.restore();finish(f,code,credit,'');c.save();return
 }else if(code==='2-0'){
 if(!model){const parts:Part[]=['Crown','Shell','Rotor','Bearing','Base'].map((name,i)=>({name,shape:i===1||i===3?'ring':'cylinder',size:i===1||i===3?[1.23,.14,0]:[i===2?.86:1.46,.21,0],position:[0,(2-i)*.32,0],explode:[0,(2-i)*.94,0],color:[0xb2c6cb,0xeaab55,0x458694,0xeaab55,0x687a8b][i],metalness:.63,roughness:.27}));model=createBreakdown(parts,1000,1000)}
 model.draw(c,t,40,395,ramp((u-.12)/.28)-ramp((u-.72)/.25));caption=u<.3?'Assembly':u<.72?'Five component layers':'Reassembly'
 }else if(code==='2-1'){
 graph(c,[34,62,47,83,70].map((value,i)=>({value,label:'Q'+(i+1)})),t%(T/2),[170,605,750,600],u<.5?'bars':'line',sea,cream);caption='Illustrative values · same scale'
 }else if(code==='2-2'){
 const i=Math.min(4,Math.floor(t/3)),a=(['spread','flow','cycle','converge','compare'] as const)[i];minimal(c,a,t%3,[540,925],amber);caption=a.toUpperCase()
 }else if(code==='2-4'){
 const pose=(['walk','wave','think','point','talk','jump'] as const)[Math.min(5,Math.floor(t/2))]
 stick(c,240+300*ramp(t/2),890,t,pose,cream,1.65);caption=pose
 }else if(img){
 const x=90,y=430
 if(code==='1-0'){cutout(c,img,125,510,830,830,t,-.055,41);markerCircle(c,530,900,240,190,Math.max(0,t-2));c.textAlign='left';typeOn(c,'Apollo 8',150,1420,Math.max(0,t-4),56);underline(c,150,1490,425,Math.max(0,t-5))}
 else if(code==='1-1'){c.shadowBlur=32;c.shadowColor='#21202366';c.shadowOffsetY=16
 for(let j=0;j<3;j++){c.save();c.translate(540+(j+1)*16*Math.sin(t*.47),890);c.rotate((j-1)*.07);const n=435-j*76;c.fillStyle=cream;c.fillRect(-n-10,-n-10,2*n+20,2*n+20);c.shadowBlur=0;c.drawImage(j===1?grades[0]:img,450-n,450-n,n*2,n*2,-n,-n,n*2,n*2);c.restore()}c.shadowColor='transparent';caption='Three independently moving planes'}
 else if(code==='1-2'){const z=900+180*ramp(u);c.save();c.beginPath();c.rect(x,y,900,900);c.clip();c.drawImage(img,x-(z-900)*.7,y-(z-900)*.35,z,z);c.restore();caption='Slow push · fixed crop'}
 else if(code==='5-1'){const mask=maskLayer??(maskLayer=surface()),q=mask.getContext('2d')!;q.clearRect(0,0,900,900);q.beginPath();q.arc(450+190*Math.sin(t)*(1-ramp(u)),450,130+540*ramp(u),0,Math.PI*2);q.fill();matte(c,img,mask,x,y,900,900);caption='Animated alpha mask'}
 else if(code==='5-0'){const n=Math.floor(t*30)%90,odd=Math.floor(t/3)%2;c.save();c.translate(x,y);const a=odd?img:grades[0],b=odd?grades[0]:img;c.drawImage(n<18?a:b,0,0);shapeGlitch(c,a,b,n,18,17,900,900);c.restore();caption='Shape glitch · 18 frames'}
 else if(code==='6-0'){c.drawImage(img,x,y);const edge=90+900*(.5+.5*Math.cos(u*2*Math.PI));c.save();c.beginPath();c.rect(edge,y,990-edge,900);c.clip();c.drawImage(grades[0],x,y);c.restore();c.fillStyle=cream;c.fillRect(edge,y,3,900);caption='Source  /  Warm 3D LUT'}
 else{const i=Math.min(3,Math.floor(u*4));const n=code==='0-4'?900+i*120:900;c.save();c.beginPath();c.rect(x,y,900,900);c.clip();c.drawImage([img,...grades][i],540-n/2,880-n/2,n,n);c.restore();caption=['Source','Warm','Cool','Monochrome'][i]}
 
 }else if(code==='4-1'||code==='0-2'){
 c.textAlign='left';const words=(code==='4-1'?'Shape the pause before the final word':'One two three ').split(' ')
 phrase(c,words.map((text,i)=>({text,start:i*.5,end:i*.5+.5})),t%(words.length*.5),110,655,860,{size:118,highlight:amber});caption='One word per beat'
 }else if(code==='8-0'||code==='0-8'){
 for(let j=0;j<3;j++){let v=t*[4,2,.5][j];c.fillStyle=[amber,sea,cream][j];c.fillRect(120,590+j*220,120+700*Math.exp(-5*(v%1)),85)}caption='Downbeat · pulse · subdivision'
 }else if(code==='0-0'){
 for(let j=0;j<36;j++){const v=ramp((u-.01*j)*2),x=540+360*Math.sin(j*13+t*.2),y=910+350*Math.cos(j*7+t*.2);c.fillStyle=[amber,cream,sea][j%3];c.beginPath();c.arc(x+(210+60*Math.floor(j/3)-x)*v,y+(660+240*(j%3)-y)*v,22,0,Math.PI*2);c.fill()}
 caption=u<.45?'Which property connects them?':'Colour determines the row'
 }else if(code==='0-1'){
 const a=ramp(u*4)-ramp((u-.77)*4),x=175+730*ramp(u*1.6);const gradient=c.createLinearGradient(x-480,600,x+480,1100)
 ;['#76462f','#be8250','#ffe2ab','#a16a38','#593625'].forEach((v,i)=>gradient.addColorStop(i/4,v))
 c.fillStyle=gradient;c.fillRect(175,900-365*a,730,730*a);if(a>.98)text('FORM',930,110,blue);caption='Brushed bronze · light study'
 }else if(code==='0-5'){
 for(let j=0;j<9;j++){const offset=j===4?300*(1-ramp((u-.25)*2)):0;c.fillStyle=j===4?amber:sea;c.fillRect(145+90*j,850-offset,68,124)}
 caption=u<.7?'Only one part moves':'Eight positions preserved'
 }else if(code==='0-3'||code==='0-6'){
 const data=[20,40,60,80,100]
 if(code==='0-6'&&u>.5){for(let j=0;j<5;j++){c.fillStyle=sea;for(let i=0;i<data[j]/5;i++){c.beginPath();c.arc(240+j*150,1200-27*i*ramp((u-.5)*4),10,0,Math.PI*2);c.fill()}}}
 else graph(c,data.map((value,i)=>({label:'ABCDE'[i],value})),t,[160,600,760,620],'bars',sea,cream)
 caption=code==='0-6'?'20 · 40 · 60 · 80 · 100   /   each dot = 5':'All five bars start at zero'
 }else throw Error('Unknown reference study '+code)
 }finally{c.restore()}
 finish(f,code,credit,caption)
 }finally{c.restore()}
 },
 audio(ctx,p){let start=0;for(const [i,s] of p.scenes.entries()){if(i&&code!=='0-2')cue(ctx,ctx.destination,start,[220,294,392][i],.026,.35);start+=s.seconds}const beat=['8-0','0-8','0-2','4-1'].includes(code);for(let i=0;i<duration(p)*4;i++){const t=i/4;if(beat){if(code==='0-2'&&i%8>=6)continue;if(i%8===0)cue(ctx,ctx.destination,t,98,.07,.35);if(i%2===0)cue(ctx,ctx.destination,t,330,.035,.15);if(code==='8-0'||code==='0-8')cue(ctx,ctx.destination,t,1250,.012,.05)}else if(i%12===0)cue(ctx,ctx.destination,t,165+Number(code[0])*15,.022,.28)}}
 }
}
