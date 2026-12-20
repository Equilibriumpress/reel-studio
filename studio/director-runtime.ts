import {at,type Project} from './model'
import {preload,renderAsync} from './render'
export type Cue='hold'|'push'|'pull'|'pan'
export function adapter(p:Project,cues:Record<string,Cue>){
 return (canvas:HTMLCanvasElement,t:number)=>{
 const {scene,local}=at(p,t),cue=cues[scene.id]
 if(!cue||cue==='hold')return
 const x=Math.min(1,Math.max(0,local/scene.seconds)),u=x*x*(3-2*x)
 const z=1+.045*(cue==='pan'?1:cue==='push'?u:1-u)
 const w=canvas.width,h=canvas.height,c=canvas.getContext('2d')!
 c.save()
 try{c.resetTransform();c.globalCompositeOperation='copy';c.drawImage(canvas,-w*(z-1)*(cue==='pan'?u:.5),-h*(z-1)/2,w*z,h*z)}finally{c.restore()}
 }
}
export async function inspect(p:Project,cues:Record<string,Cue>,signal:AbortSignal,progress:(x:number)=>void){
 await preload(p)
 const frame=document.createElement('canvas'),small=document.createElement('canvas')
 frame.width=1080;frame.height=1920;small.width=135;small.height=240
 const ctx=small.getContext('2d',{willReadFrequently:true})!,apply=adapter(p,cues)
 const rows=[],warnings:string[]=[]
 let elapsed=0,previous:Uint8ClampedArray|undefined
 for(const [i,s] of p.scenes.entries()){
 const first=Math.ceil(elapsed*30-1e-7);elapsed+=s.seconds
 const last=Math.ceil(elapsed*30-1e-7)-1
 let moving=false
 for(const n of new Set([first,Math.floor((first+last)/2),last])){
 signal.throwIfAborted()
 await renderAsync(frame,p,n/30,false,'export',signal)
 apply(frame,n/30)
 ctx.clearRect(0,0,135,240);ctx.drawImage(frame,0,0,135,240)
 const pixels=ctx.getImageData(0,0,135,240).data
 let lit=0,changed=0
 for(let k=0;k<pixels.length;k+=4){
 if(pixels[k+3]>16&&pixels[k]+pixels[k+1]+pixels[k+2]>30)lit++
 if(previous&&Math.abs(previous[k]-pixels[k])+Math.abs(previous[k+1]-pixels[k+1])+Math.abs(previous[k+2]-pixels[k+2])>30)changed++
 }
 const delta=previous?changed/32400:null
 if(n!==first&&changed>32)moving=true
 if(lit<32)warnings.push('Near black or blank: frame '+n)
 if(i&&n===first&&changed<32)warnings.push('Similar boundary: frame '+n)
 previous=pixels
 ctx.strokeStyle='#ff5685';ctx.strokeRect(1,p.style.safeTop/8,133,(1920-p.style.safeBottom-p.style.safeTop)/8)
 rows.push({scene:i+1,frame:n,delta,thumbnail:small.toDataURL('image/jpeg',.78)})
 await new Promise(resolve=>setTimeout(resolve,0))
 }
 if(!moving&&s.seconds>2)warnings.push('Low sampled motion: scene '+(i+1))
 progress((i+1)/p.scenes.length)
 }
 return {rows,warnings}
}
