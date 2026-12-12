import {ss as cinemaSmoothStep} from './cinema-bridge/motion-core.js'
export type C=CanvasRenderingContext2D
export type Point=[number,number]
export const clamp=(n:number)=>Math.max(0,Math.min(1,n))
export const lerp=(a:number,b:number,t:number)=>a+(b-a)*t
export const out=(t:number)=>1-Math.pow(1-clamp(t),3)
export const smooth=(t:number)=>cinemaSmoothStep(t)
export const ramp=(t:number,start:number,d:number)=>clamp((t-start)/Math.max(.0001,d))
export const seeded=(s:number)=>{const a=Math.sin(s*127.1+311.7)*43758.5453;return a-Math.floor(a)}
export function surface(w:number,h:number,draw?:(c:C)=>void){const v=document.createElement('canvas');v.width=w;v.height=h;draw?.(v.getContext('2d')!);return v}
export function rect(c:C,x:number,y:number,w:number,h:number,r:number,color:string|CanvasGradient){if(w<=0||h<=0)return;c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));c.fill()}
export function circle(c:C,x:number,y:number,r:number,color:string){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
export function label(c:C,text:string,x:number,y:number,size:number,color:string,font='Arial',max=900){c.save();c.fillStyle=color;c.textBaseline='top';c.font='600 '+size+'px '+font;while(c.measureText(text).width>max&&size>12){size--;c.font='600 '+size+'px '+font}c.fillText(text,x,y);c.restore()}
export function trace(c:C,points:Point[],progress:number,color:string,width=5){if(points.length<2)return;const lengths=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));let left=lengths.reduce((a,b)=>a+b,0)*clamp(progress);c.save();c.beginPath();c.moveTo(...points[0]);for(let i=0;i<lengths.length;i++){if(left<=0)break;const u=lengths[i]?Math.min(1,left/lengths[i]):1;c.lineTo(lerp(points[i][0],points[i+1][0],u),lerp(points[i][1],points[i+1][1],u));left-=lengths[i]}c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();c.restore()}
export function camera(c:C,t:number,keys:[number,number,number,number][],draw:()=>void,w=1080,h=1920){if(!keys.length){draw();return}let a=keys[0],b=a;for(let i=1;i<keys.length;i++){b=keys[i];if(t<=b[0])break;a=b}const u=a===b?0:smooth(ramp(t,a[0],b[0]-a[0])),z=lerp(a[3],b[3],u);c.save();c.translate(w/2-lerp(a[1],b[1],u)*z,h/2-lerp(a[2],b[2],u)*z);c.scale(z,z);draw();c.restore()}
