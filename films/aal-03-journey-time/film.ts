import * as T from 'three'
import {stage,material,mesh,box,title,PI} from '../../motion/aal-common'
import {surface,seeded} from '../../motion/core'
import type {FilmFrame} from '../../studio/film'
import {cinemaScore} from '../../motion/cinema-score'
let state:ReturnType<typeof build>|undefined
function build(){const s=stage('#382e2a',49),paper=material('#d4c2a0'),wood=material('#684a37'),gold=material('#ba9760',.35,.55),black=material('#252726',.4),circuit=material('#386f67');s.scene.fog=new T.FogExp2('#382e2a',.023);box(s.scene,paper,14,.2,48,0,-.15,-15);for(let j=0;j<3;j++){const z=-j*12;for(const sign of [-1,1])box(s.scene,wood,.55,5,.65,sign*3.1,2.5,z);box(s.scene,paper,6.7,.6,.75,0,4.9,z);for(let i=0;i<8;i++)box(s.scene,paper,1.4,.07,1.1,(i%4-1.5)*1.5,.04+seeded(j*8+i)*.025,z-2-Math.floor(i/4)*1.6)}
for(let i=0;i<8;i++){const v=box(s.scene,paper,1.1,2.0,.13,(i%4-1.5)*1.35,1.4,-3-Math.floor(i/4)*2);v.rotation.y=(i-4)*.06;for(let j=0;j<6;j++)box(v,wood,.72,.035,.02,0,.7-j*.22,.08)}const deck=box(s.scene,wood,4.6,.65,3.8,0,.5,-15);const disc=mesh(s.scene,new T.CylinderGeometry(1.65,1.65,.08,96),black,0,.9,-15);for(let i=0;i<16;i++){const ring=mesh(s.scene,new T.TorusGeometry(.45+i*.073,.012,6,80),gold,0,.946,-15);ring.rotation.x=PI/2}mesh(s.scene,new T.CylinderGeometry(.4,.4,.02,48),gold,0,.96,-15);
box(s.scene,circuit,5.2,.2,4.6,0,.2,-27);for(let i=0;i<6;i++)for(let j=0;j<5;j++){box(s.scene,black,.52,.45,.52,(i-2.5)*.8,.52,-27+(j-2)*.75);for(const sign of [-1,1])box(s.scene,gold,.75,.045,.09,(i-2.5)*.8,.32,-27+(j-2)*.75+sign*.19)}const path=new T.CatmullRomCurve3([new T.Vector3(0,2.9,8),new T.Vector3(.5,2.5,-1),new T.Vector3(-1.3,2.8,-7),new T.Vector3(.9,2.6,-12),new T.Vector3(-.8,2.7,-19),new T.Vector3(.7,3.0,-25),new T.Vector3(0,3.2,-31)]);return {...s,pose(t:number){const u=Math.min(.99,t/15);s.camera.position.copy(path.getPointAt(u));s.camera.lookAt(path.getPointAt(Math.min(1,u+.09)).add(new T.Vector3(0,-.52,0)));disc.rotation.y=t*3.49}}}
export async function prepare(){state??=build()}
export async function beforeFrame(){if(!state)await prepare()}
export function release(){state?.dispose();state=undefined}
export function draw({ctx,index,time,local}:FilmFrame){if(!state)throw Error('Journey not prepared');state.pose(time);state.draw(ctx);title(ctx,3,['A journey through time','The age of recorded sound','From grooves to circuits'][index],['A continuous camera through a miniature world','One world, no editorial cuts','The camera keeps travelling'][index],local)}
export function audio(ctx:OfflineAudioContext){cinemaScore(ctx,[5,5,5],[98,146.83,196,261.63],.12)}
