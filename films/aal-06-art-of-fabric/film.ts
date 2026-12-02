import * as T from 'three'
import {stage,material,mesh,box,orbit,title} from '../../motion/aal-common'
import {clothReplay} from '../../motion/aal-physical'
import {surface,seeded} from '../../motion/core'
import type {FilmFrame} from '../../studio/film'
import {cinemaScore} from '../../motion/cinema-score'
let state:ReturnType<typeof build>|undefined
function build(){const s=stage('#2d3b46',38),replay=clothReplay(12,28,21),{nx,ny}=replay;const g=new T.BufferGeometry(),p=new T.BufferAttribute(replay.frames[0].slice(),3),uv=new Float32Array(nx*ny*2),idx:number[]=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*nx+i;uv[k*2]=i/(nx-1);uv[k*2+1]=1-j/(ny-1);if(i+1<nx&&j+1<ny)idx.push(k,k+nx,k+1,k+1,k+nx,k+nx+1)}g.setAttribute('position',p);g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const tex=new T.CanvasTexture(surface(768,768,c=>{c.fillStyle='#c7804f';c.fillRect(0,0,768,768);for(let y=0;y<768;y+=3){c.fillStyle=y%2?'#e4b98e40':'#562a2e30';c.fillRect(0,y,768,1)}for(let x=0;x<768;x+=4){c.fillStyle='#fff4c328';c.fillRect(x,0,1,768)}for(let i=0;i<20;i++){c.fillStyle=i%2?'#c16b40':'#e0ad79';c.fillRect(i*39,0,9,768)}for(let i=0;i<5000;i++){c.fillStyle='#ffffff12';c.fillRect(seeded(i+4)*768,seeded(i+829)*768,2,1)}}));tex.colorSpace=T.SRGBColorSpace;const m=new T.MeshStandardMaterial({map:tex,color:'#ffffff',side:T.DoubleSide,roughness:.72,metalness:.08});const cloth=mesh(s.scene,g,m);cloth.frustumCulled=false;const frame=material('#a7a28a',.35,.55);box(s.scene,frame,6.35,.13,.14,0,2.52,0);for(const x of [-3.1,3.1])box(s.scene,frame,.11,5.9,.13,x,-.38,0);box(s.scene,material('#42535a'),12,.14,10,0,-3.15,0);return {...s,pose(t:number){p.array.set(replay.frames[Math.min(replay.frames.length-1,Math.floor(t*30))]);p.needsUpdate=true;g.computeVertexNormals();orbit(s.camera,t,12.7,1.5,new T.Vector3(0,-.15,0),-.27)}}}
export async function prepare(){state??=build()}
export async function beforeFrame(){if(!state)await prepare()}
export function release(){state?.dispose();state=undefined}
export function draw({ctx,index,time,local}:FilmFrame){if(!state)throw Error('Cloth not prepared');state.pose(time);state.draw(ctx);title(ctx,6,['The art of fabric','Wind and tension','Material in motion'][index],['Pinned woven surface','Gravity · wind · distance constraints','A deforming mesh, not a rigid rotation'][index],local)}
export function audio(ctx:OfflineAudioContext){cinemaScore(ctx,[4,4,4],[110,164.81,220,261.63],.12)}
