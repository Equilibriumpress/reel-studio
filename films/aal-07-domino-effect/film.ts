import * as T from 'three'
import {stage,material,mesh,box,title} from '../../motion/aal-common'
import {dominoReplay} from '../../motion/aal-physical'
import {clamp,smooth} from '../../motion/core'
import type {FilmFrame} from '../../studio/film'
import {cinemaScore} from '../../motion/cinema-score'
let state:ReturnType<typeof build>|undefined
function build(){const s=stage('#263c46',39),frames=dominoReplay(24,12),floor=material('#c1ae8d',.87),colors=['#e8c177','#d7814c','#5f9a9e','#e6dcca'].map(x=>material(x,.46)),pip=material('#263741');box(s.scene,floor,5,.22,29,0,-.16,-5.5);const blocks:T.Group[]=[];for(let i=0;i<24;i++){const p=new T.Group();p.position.set(0,0,5-i*.92);s.scene.add(p);box(p,colors[i%4],1.2,2.15,.22,0,1.075,0);for(const z of [-.118,.118])for(let j=0;j<4;j++)mesh(p,new T.SphereGeometry(.065,12,8),pip,(j%2-.5)*.51,.7+Math.floor(j/2)*.86,z);blocks.push(p)}return {...s,pose(t:number){const a=frames[Math.min(frames.length-1,Math.floor(t*.65*30))];let active=0;blocks.forEach((g,i)=>{g.rotation.x=-a[i];if(a[i]>.05)active=i});let weighted=0,total=0;for(let i=0;i<a.length;i++){const weight=Math.sin(Math.min(1,a[i]/1.37)*Math.PI)*.9;if(weight>0){weighted+=i*weight;total+=weight}}const focus=total>0?weighted/total:active,pos=5-focus*.92;s.camera.position.set(5.3,4.2,pos+5.9);s.camera.lookAt(0,.8,pos-1.6);return active}}}
export async function prepare(){state??=build()}
export async function beforeFrame(){if(!state)await prepare()}
export function release(){state?.dispose();state=undefined}
export function draw({ctx,index,time,local}:FilmFrame){if(!state)throw Error('Dominoes not prepared');const n=state.pose(time);state.draw(ctx);title(ctx,7,['The domino effect','A chain reaction','The final fall'][index],['A small impulse starts the motion','Angular motion transfers at contact','Activated pieces: '+(n+1)+' / 24'][index],local)}
export function audio(ctx:OfflineAudioContext){cinemaScore(ctx,[4,4,4],[98,146.83,196,293.66],.095);const frames=dominoReplay(24,12);for(let i=1;i<frames.length;i++)for(let j=1;j<24;j++)if(frames[i][j]>0&&frames[i-1][j]===0){const t=i/30/.65;if(t+.09>12)continue;const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.setValueAtTime(165+j*4,t);o.frequency.exponentialRampToValueAtTime(55,t+.08);g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.0001,t+.09);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.09)}}
