import type {FilmFrame,FrameRequest} from '../../studio/film'
import {nativeVideo} from '../../motion/native-video'
import {label,rect} from '../../motion/core'
const source={url:import.meta.env.BASE_URL+'media/native-media-001/source.mp4',source:'Original FFmpeg geometric fixture',license:'Original test asset',mute:true}
const a=nativeVideo({...source,duration:1}),b=nativeVideo({...source,duration:2,rate:.5})
export async function prepare(){await Promise.all([a.prepare(),b.prepare()])}
export async function beforeFrame(r:FrameRequest){const t=r.index===0?r.local:r.local*.5;await Promise.all([a.frame(t,r),b.frame(r.index===0?r.local*2:r.local,r)])}
export function draw({ctx:c,index}:FilmFrame){c.fillStyle='#192e42';c.fillRect(0,0,1080,1920);label(c,'NATIVE MP4 / TWO LAYERS',80,240,28,'#dfb779');label(c,index===0?'5 to 30 fps':'Half speed',80,320,86,'#fff','Georgia');a.draw(c,90,560,420,700,'contain');c.save();c.beginPath();c.roundRect(570,560,420,700,45);c.clip();b.draw(c,570,560,420,700,'contain');c.restore();label(c,'Source PTS '+(a.frameInfo?.timestamp??-1).toFixed(3)+'s',90,1310,36,'#fff');label(c,'Slow PTS '+(b.frameInfo?.timestamp??-1).toFixed(3)+'s',90,1370,36,'#fff')}
export function release(){a.release();b.release()}
