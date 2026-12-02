import * as T from 'three'
import {stage,mesh,material,box,orbit,title} from '../../motion/aal-common'
import {morphVertex} from '../../motion/aal-morph'
import {clamp,smooth} from '../../motion/core'
import type {FilmFrame} from '../../studio/film'
import {cinemaScore} from '../../motion/cinema-score'
let state:ReturnType<typeof build>|undefined
function build(){const s=stage('#1d2b37',39),g=new T.SphereGeometry(1,96,64),p=g.attributes.position,rest=Float32Array.from(p.array),m=new T.MeshPhysicalMaterial({color:'#bd985b',metalness:.62,roughness:.31,clearcoat:.22,clearcoatRoughness:.35});const form=mesh(s.scene,g,m,0,.25,0);form.frustumCulled=false;box(s.scene,material('#343f46'),8,.22,8,0,-2.25,0);const pedestal=mesh(s.scene,new T.CylinderGeometry(1.7,1.9,.45,72),material('#8e928c',.48),0,-1.92,0);return {...s,pose(t:number){const q=t<2?0:t<9?.5*smooth((t-2)/7):.5+.5*smooth((t-9)/5);for(let i=0;i<p.count;i++){const a=morphVertex(rest[i*3],rest[i*3+1],rest[i*3+2],q);p.setXYZ(i,a[0]*1.55,a[1]*1.55,a[2]*1.55)}p.needsUpdate=true;g.computeVertexNormals();form.rotation.y=t*.27;form.position.y=.6+q*.5;orbit(s.camera,t,10.8,1.7,new T.Vector3(0,.1,0),.32)}}}
export async function prepare(){state??=build()}
export async function beforeFrame(){if(!state)await prepare()}
export function release(){state?.dispose();state=undefined}
export function draw({ctx,index,time,local}:FilmFrame){if(!state)throw Error('Morph not prepared');state.pose(time);state.draw(ctx);title(ctx,9,['Metamorphosis','One continuous surface','A new silhouette'][index],['Sphere · a fixed vertex topology','Geometry changes, not opacity','Twist and taper the same mesh'][index],local)}
export function audio(ctx:OfflineAudioContext){cinemaScore(ctx,[5,5,5],[110,164.81,233.08,293.66],.13)}
