// Optional local, low-resolution H.264 preview. The full-resolution exporter is unchanged.
import {Muxer,ArrayBufferTarget} from 'mp4-muxer'
import {PreviewSession,disposeFrame,type Quality} from './preview-session'
import {duration,type Project} from './model'
export async function makePreview(p:Project,audio:AudioBuffer|null,quality:Quality,signal:AbortSignal,progress:(v:number)=>void){
 if(typeof VideoEncoder==='undefined')throw Error('This browser does not support encoded previews; use the live player.')
 const session=new PreviewSession(p,quality,false,true),{width,height}=session
 const cfg={codec:'avc1.42002a',width,height,bitrate:width<=360?1000000:width<=540?1800000:2600000,framerate:30,avc:{format:'avc' as const}}
 if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw Error('Preview H.264 unavailable.')
 const AC=(globalThis as any).AudioEncoder,AD=(globalThis as any).AudioData,acfg={codec:'mp4a.40.2',sampleRate:48000,numberOfChannels:2,bitrate:128000}
 if(audio&&(!AC||!AD||!(await AC.isConfigSupported(acfg)).supported))throw Error('AAC preview unavailable; use live playback with sound.')
 const target=new ArrayBufferTarget(),mux=new Muxer({target,video:{codec:'avc',width,height},...(audio?{audio:{codec:'aac',sampleRate:48000,numberOfChannels:2}}:{}),fastStart:'in-memory'})
 let fault:unknown,ae:any;const enc=new VideoEncoder({output:(c,m)=>mux.addVideoChunk(c,m),error:e=>fault=e})
 const check=()=>{if(signal.aborted)throw Error('Preview cancelled');if(fault)throw fault},yieldUI=()=>new Promise(r=>setTimeout(r,0)),abort=()=>{void session.close()}
 signal.addEventListener('abort',abort,{once:true})
 try{check();await session.prepare();check();enc.configure(cfg);const count=Math.ceil(duration(p)*30)
 for(let i=0;i<count;i++){check();while(enc.encodeQueueSize>4){check();await new Promise(r=>setTimeout(r,10))}const f=await session.frame(i,()=>!signal.aborted);try{check();const frame=new VideoFrame(f.image,{timestamp:Math.round(i*1e6/30),duration:Math.round((i+1)*1e6/30)-Math.round(i*1e6/30)});try{enc.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}}finally{disposeFrame(f)}if(i%6===0){progress(i/count*.9);await yieldUI()}}
 await enc.flush();check();if(audio){ae=new AC({output:(c:any,m:any)=>mux.addAudioChunk(c,m),error:(e:any)=>fault=e});ae.configure(acfg);const n=audio.length;for(let i=0;i<n;i+=1024){check();while(ae.encodeQueueSize>8){check();await yieldUI()}const k=Math.min(1024,n-i),data=new Float32Array(k*2);data.set(audio.getChannelData(0).subarray(i,i+k));data.set(audio.getChannelData(1).subarray(i,i+k),k);const d=new AD({format:'f32-planar',sampleRate:48000,numberOfFrames:k,numberOfChannels:2,timestamp:Math.round(i*1e6/48000),data});try{ae.encode(d)}finally{d.close()}}await ae.flush();check()}mux.finalize();progress(1);return new Blob([target.buffer],{type:'video/mp4'})
 }finally{signal.removeEventListener('abort',abort);if(enc.state!=='closed')enc.close();if(ae&&ae.state!=='closed')ae.close();await session.close()}
}
