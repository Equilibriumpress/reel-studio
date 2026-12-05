// Dedicated preview only. DOM-dependent media and map films remain on the main-thread fallback.
import type {FilmModule} from './film'
import type {Project} from './model'
import {at} from './model'
import {setAdapterPreviewScale} from '../motion/anidoodle-adapter'
import {setNativeAssetBase} from '../motion/anidoodle-native'
const modules=import.meta.glob<FilmModule>(['../films/acm-*/film.ts','../films/ani-*/film.ts','../films/printed-journeys-*/film.ts','../films/dt-lab-*/film.ts'])
let project:Project,film:FilmModule,canvas:OffscreenCanvas,ctx:OffscreenCanvasRenderingContext2D
const send=(m:any,transfer:Transferable[]=[])=>self.postMessage(m,{transfer})
self.onmessage=async({data:m})=>{try{
 if(m.type==='init'){setNativeAssetBase(m.page);setAdapterPreviewScale(m.width/1080);project=m.project;const load=modules['../films/'+project.id+'/film.ts'];if(!load)throw Error('No worker renderer');film=await load();await film.prepare?.(project);canvas=new OffscreenCanvas(m.width,m.height);const c=canvas.getContext('2d');if(!c)throw Error('Offscreen 2D unavailable');ctx=c;send({id:m.id,ok:true});return}
 if(m.type==='frame'){const start=performance.now(),{scene,index,local}=at(project,m.time);await film.beforeFrame?.({project,scene,index,local,time:m.time,mode:'preview',previewScale:canvas.width/1080,strictPreview:m.strictPreview});ctx.save();try{ctx.setTransform(canvas.width/1080,0,0,canvas.height/1920,0,0);ctx.clearRect(0,0,1080,1920);film.draw({ctx:ctx as unknown as CanvasRenderingContext2D,project,scene,index,local,time:m.time,width:1080,height:1920});if(m.safe){ctx.strokeStyle='#ff4d7e';ctx.lineWidth=3;ctx.setLineDash([12,12]);ctx.strokeRect(70,project.style.safeTop,940,1920-project.style.safeTop-project.style.safeBottom)}}finally{ctx.restore()}const bitmap=canvas.transferToImageBitmap();send({id:m.id,ok:true,bitmap,ms:performance.now()-start},[bitmap]);return}
 }catch(e){send({id:m.id,ok:false,error:e instanceof Error?e.message:String(e)})}}
