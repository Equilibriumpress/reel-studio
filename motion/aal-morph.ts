import {clamp,smooth,lerp} from './core'
// All forms share one spherical vertex topology, so every intermediate is genuine geometry.
export function morphVertex(x:number,y:number,z:number,phase:number){const length=Math.hypot(x,y,z)||1,ux=x/length,uy=y/length,uz=z/length;const p=clamp(phase),cube=1/Math.max(.00001,Math.abs(ux),Math.abs(uy),Math.abs(uz));if(p<.5){const r=lerp(1,cube,smooth(p*2));return [ux*r,uy*r,uz*r]}const q=smooth((p-.5)*2),a=uy*q*1.35,xx=ux*cube,zz=uz*cube,shrink=1-.4*q*(uy+1)/2;return [(xx*Math.cos(a)-zz*Math.sin(a))*shrink,uy*cube*(1+.48*q),(xx*Math.sin(a)+zz*Math.cos(a))*shrink]}
export function stopTime(t:number,fps=12){return Math.floor(Math.max(0,t)*fps+1e-8)/fps}
export function grow(t:number,start:number,duration:number){return smooth((t-start)/Math.max(.001,duration))}
