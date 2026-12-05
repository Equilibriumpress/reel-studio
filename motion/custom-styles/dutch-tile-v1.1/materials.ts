import {rng,type Ctx,type P} from '../../../.anidoodle-generated/engine/src/canvas-core/core'
export const SIZE=800
export type Ceramic='ivory'|'aged'|'white'
export function surface(c:Ctx,seed:number,kind:Ceramic){
 const r=rng(seed),palette=kind==='aged'?['#f7eedb','#eae0ca','#d8cbb1']:kind==='white'?['#fffdf4','#f3f0e5','#e7e2d4']:['#faf5e8','#f2ebda','#e3dac6']
 const g=c.createLinearGradient(0,0,SIZE,SIZE);palette.forEach((v,i)=>g.addColorStop(i/2,v));c.fillStyle=g;c.fillRect(0,0,SIZE,SIZE)
 for(let i=0;i<1000;i++){const x=r()*SIZE,y=r()*SIZE,a=r()*(kind==='aged'?.105:.055);c.fillStyle='rgba(104,87,66,'+a+')';c.fillRect(x,y,.5+r()*1.8,.5+r()*1.4)}
 c.strokeStyle='#c9bda7';c.lineWidth=2;c.strokeRect(2,2,SIZE-4,SIZE-4);c.strokeStyle='rgba(255,255,255,.62)';c.lineWidth=2;c.beginPath();c.moveTo(5,SIZE-5);c.lineTo(5,5);c.lineTo(SIZE-5,5);c.stroke()
 for(let i=0;i<24;i++){const t=r()*SIZE,side=i%4,x=side===0?2:side===1?798:t,y=side===2?2:side===3?798:t;c.fillStyle='rgba(141,113,80,'+(r()*.12)+')';c.fillRect(x-2,y-2,2+r()*4,2+r()*5)}
}
export function glaze(c:Ctx,seed:number,kind:Ceramic){c.save();const r=rng(seed+330),n=10,step=SIZE/n,grid:P[][]=Array.from({length:n+1},(_,j)=>Array.from({length:n+1},(_,i)=>[i*step+(i===0||i===n?0:(r()-.5)*step*.62),j*step+(j===0||j===n?0:(r()-.5)*step*.62)]))
 c.strokeStyle=kind==='aged'?'rgba(130,113,91,.12)':'rgba(130,113,91,.055)';c.lineWidth=.55;c.beginPath()
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const p=grid[j][i];if(i<n&&r()>.33){const q=grid[j][i+1];c.moveTo(...p);c.lineTo(...q)}if(j<n&&r()>.33){const q=grid[j+1][i];c.moveTo(...p);c.lineTo(...q)}if(i<n&&j<n&&r()>.78){c.moveTo(...p);c.lineTo(...grid[j+1][i+1])}}c.stroke()
 const g=c.createLinearGradient(0,0,800,540);g.addColorStop(0,'rgba(255,255,255,.11)');g.addColorStop(.38,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.035)');c.fillStyle=g;c.fillRect(0,0,SIZE,SIZE);c.restore()}
