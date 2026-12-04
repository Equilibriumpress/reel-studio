import {rng,type Ctx} from '../../../.anidoodle-generated/engine/src/canvas-core/core'
export const SIZE=800
export const IVORY='#f2ebda', COBALT='#204d83', DEEP='#153665', LIGHT='#6588af'
export function ceramicSurface(c:Ctx,seed:number){
 const g=c.createLinearGradient(0,0,SIZE,SIZE);g.addColorStop(0,'#faf5e8');g.addColorStop(.54,IVORY);g.addColorStop(1,'#e3dac6');c.fillStyle=g;c.fillRect(0,0,SIZE,SIZE)
 const r=rng(seed);for(let i=0;i<1200;i++){const x=r()*SIZE,y=r()*SIZE,a=r()*.095;c.fillStyle='rgba(104,87,66,'+a+')';c.fillRect(x,y,.5+r()*1.7,.5+r()*1.5)}
 c.strokeStyle='#d2c6af';c.lineWidth=2;c.strokeRect(2,2,SIZE-4,SIZE-4)
 c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();c.moveTo(5,SIZE-5);c.lineTo(5,5);c.lineTo(SIZE-5,5);c.stroke()
}
export function glaze(c:Ctx,seed:number){const r=rng(seed+330);c.save();c.strokeStyle='rgba(130,113,91,.08)';c.lineWidth=.65;for(let i=0;i<16;i++){let x=r()*SIZE,y=r()*SIZE;c.beginPath();c.moveTo(x,y);for(let j=0;j<3;j++){x+=(r()-.5)*47;y+=12+r()*21;c.lineTo(x,y)}c.stroke()}const g=c.createLinearGradient(0,0,800,540);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(.38,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.035)');c.fillStyle=g;c.fillRect(0,0,SIZE,SIZE);c.restore()}
