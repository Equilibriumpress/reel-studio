// Screen-resolution approximation of the original Storybook hand.
// Keep rig projection, part order, seams, clip masks, palette, facial marks and light direction.
// Full-resolution output still calls the original renderStorybook.
import {GRAPHITE,type Ctx,type P,type Env} from '../.anidoodle-generated/engine/src/canvas-core/core'
import type {Scene} from '../.anidoodle-generated/engine/src/canvas-core/character/types'
import {contourRuns,inkWeight,type Palette} from '../.anidoodle-generated/engine/src/canvas-core/character/render/storybook'
function trace(c:Ctx,pts:P[],close=false,dx=0,dy=0){pts.forEach(([x,y],i)=>i?c.lineTo(x+dx,y+dy):c.moveTo(x+dx,y+dy));if(close)c.closePath()}
function polys(c:Ctx,ps:P[][],dx=0,dy=0){c.beginPath();for(const p of ps)trace(c,p,true,dx,dy)}
export function drawPreviewStorybook(c:Ctx,e:Env,scene:Scene,pal:Palette){
 const byId=new Map(scene.parts.map(p=>[p.id,p])),sw=(r:string)=>pal[r]??{base:'#ff00ff',shade:'#990099'},col=(r:string)=>r==='line'?GRAPHITE:sw(r).base;
 c.save();c.setTransform(e.scale,0,0,e.scale,0,0);c.lineJoin='round';c.lineCap='round';c.globalCompositeOperation='source-over';
 if(scene.ground?.shadow.length){c.globalAlpha=.32;c.fillStyle='#7d6fa8';polys(c,[scene.ground.shadow]);c.fill();c.globalAlpha=1}
 for(const part of scene.parts){const s=sw(part.role),clip=part.clipTo?byId.get(part.clipTo)?.polys:undefined;c.save();if(clip?.length){polys(c,clip);c.clip('nonzero')}
 if(part.fill!==false&&part.polys.length){c.globalAlpha=.97;c.fillStyle=s.shade;polys(c,part.polys);c.fill('nonzero');c.save();c.clip('nonzero');c.fillStyle=s.base;polys(c,part.polys,scene.light[0]*part.size*.28,scene.light[1]*part.size*.28);c.fill('nonzero');c.restore();c.globalAlpha=1}
 if(part.outline!==false){c.strokeStyle=s.line??GRAPHITE;c.lineWidth=inkWeight(part);c.globalAlpha=.95;c.beginPath();for(const run of contourRuns(part,byId,4.5))trace(c,run);c.stroke();c.globalAlpha=1}
 for(const m of part.marks){c.globalAlpha=m.alpha??(m.kind==='line'?.92:1);c.fillStyle=col(m.role);c.strokeStyle=col(m.role);c.beginPath();if(m.kind==='line'){trace(c,m.pts,m.closed);c.lineWidth=m.w;c.stroke()}else if(m.kind==='fill'){trace(c,m.pts,true);c.fill();if(m.line){c.strokeStyle=GRAPHITE;c.lineWidth=m.line;c.stroke()}}else{c.ellipse(m.at[0],m.at[1],Math.max(.3,m.rx),Math.max(.3,m.ry),m.rot,0,Math.PI*2);c.fill()}}
 c.restore()
 }c.restore()
}
