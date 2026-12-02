import type {FilmFrame} from '../../studio/film'
import {surface,rect,label,smooth} from '../../motion/core'
import {landscapePlate,personLayer} from '../../motion/editorial-plates'
import {looks,gradePlate} from '../../motion/cinematic-grades'
import {cinemaScore} from '../../motion/cinema-score'
let plates:HTMLCanvasElement[]|undefined
function prepareLooks(){const bg=landscapePlate(720,1280),fg=personLayer(720,1280),base=surface(720,1280,q=>{q.drawImage(bg,0,0);q.drawImage(fg,0,0)});return looks.map(l=>gradePlate(base,720,1280,l))}
export async function prepare(){plates??=prepareLooks()}
export async function beforeFrame(){if(!plates)await prepare()}
export function release(){plates?.forEach(p=>{p.width=p.height=1});plates=undefined}
export function draw({ctx:c,index,local:t}:FilmFrame){if(!plates)throw Error('Grade plates not prepared');const w=1120+45*smooth(t/4),h=w*16/9,x=(1080-w)/2,y=(1920-h)/2;c.drawImage(plates[0],x,y,w,h);if(index>0){const u=smooth((t-.35)/1.35);c.save();c.beginPath();c.rect(0,0,1080*u,1920);c.clip();c.drawImage(plates[index],x,y,w,h);c.restore();if(u>0&&u<1)rect(c,1080*u-2,420,4,920,0,'#fff')}rect(c,0,160,1080,260,0,'#142330e8');label(c,'COLOUR COLLECTION  /  '+String(index+1).padStart(2,'0'),76,230,28,'#e2ad76');label(c,looks[index].name,76,305,74,'#f4efe6','Georgia',920);rect(c,70,1350,940,100,12,'#142330e8');label(c,index===0?'Unmodified original illustration':'Same source · 3D LUT · No relighting',92,1380,36,'#f4efe6','Arial',900)}
export function audio(ctx:OfflineAudioContext){cinemaScore(ctx,[4,4,4,4,4,4,4],[98,130.81,146.83,196],.1)}
