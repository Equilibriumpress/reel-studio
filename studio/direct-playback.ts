// OpenMotion-inspired direct canvas preview. One RAF, one in-flight draw, no bitmap copies.
import {at,type Project} from './model'
import {preload,renderAsync} from './render'
import {enqueueFilm,releaseFilm,filmFor,loadFilm,prepareFilm,type NativePreview} from './film'
import {previewSize,type Quality} from './preview-session'
import type {PlaybackStats} from './buffered-playback'
export interface Player {seek(t:number):Promise<boolean>;play(t:number):Promise<void>;pause():void;close():Promise<void>}
type State='playing'|'buffering'|'paused'
export class DirectPlayback implements Player{
 private generation=0
 private playing=false
 private closed=false
 private raf=0
 private abort?:AbortController
 private tail:Promise<unknown>=Promise.resolve()
 private closing?:Promise<void>
 private context?:AudioContext
 private node?:AudioBufferSourceNode
 private shown=0
 private lastFrame=-1
 private width:number
 private native?:NativePreview
 private nativeWidth=0
 private cost=0
 private samples=0
 private painted=0
 private reportAt=0
 private uiAt=0
 private skipped=0
 private timings:number[]=[]
 private worst=0
 private worstScene=''
 private interval=1000/30
 constructor(private project:Project,private canvas:HTMLCanvasElement,private count:number,private audio:AudioBuffer|null,private quality:Quality,private safe:boolean,private onTime:(t:number)=>void,private onState:(s:State)=>void,private onStats:(s:PlaybackStats)=>void,private onError:(e:unknown)=>void){this.width=previewSize(quality,project)}
 prepare(){const job=(async()=>{await loadFilm(this.project);if(filmFor(this.project)?.createPreview)await enqueueFilm(this.project,()=>prepareFilm(this.project));else await preload(this.project)})();this.tail=job;return job}
 private stopAudio(){try{this.node?.stop()}catch{}this.node=undefined}
 private startAudio(t:number){this.stopAudio();if(this.audio&&this.context&&t<this.audio.duration){const n=this.context.createBufferSource();n.buffer=this.audio;n.connect(this.context.destination);n.start(0,t);this.node=n}}
 private resize(){const factory=filmFor(this.project)?.createPreview;if(factory){if(!this.native||this.nativeWidth!==this.width){this.native?.release();this.native=factory(this.canvas,this.width/1080);this.nativeWidth=this.width;this.lastFrame=-1}return}const h=this.width*16/9;if(this.canvas.width!==this.width||this.canvas.height!==h){this.canvas.width=this.width;this.canvas.height=h;this.lastFrame=-1}}
 private paint(n:number,g:number,force=false):Promise<boolean>{
  const job=this.tail.catch(()=>{}).then(async()=>{if(this.closed||g!==this.generation)return false;n=Math.max(0,Math.min(this.count-1,n));this.resize();if(!force&&this.lastFrame===n)return true;const ac=new AbortController();this.abort=ac;const start=performance.now();try{if(this.native){this.native.draw(n);if(this.safe){const c=this.canvas.getContext('2d')!;c.save();c.setTransform(this.canvas.width/1080,0,0,this.canvas.height/1920,0,0);c.strokeStyle='#ff4d7e';c.lineWidth=3;c.setLineDash([12,12]);c.strokeRect(70,this.project.style.safeTop,940,1920-this.project.style.safeTop-this.project.style.safeBottom);c.restore()}}else await renderAsync(this.canvas,this.project,n/30,this.safe,'preview',ac.signal,this.width/1080);if(this.closed||g!==this.generation)return false;const ms=performance.now()-start;this.cost=this.samples?this.cost*.88+ms*.12:ms;this.samples++;this.timings.push(ms);if(this.timings.length>120)this.timings.shift();if(ms>this.worst){this.worst=ms;this.worstScene=at(this.project,n/30).scene.title}if(this.playing&&this.lastFrame>=0&&n>this.lastFrame+1)this.skipped+=n-this.lastFrame-1;this.lastFrame=n;this.shown=n/30;this.painted++;return true}finally{if(this.abort===ac)this.abort=undefined}});this.tail=job;return job
 }
 private report(now:number,force=false){if(!force&&now-this.reportAt<750)return;const fps=this.reportAt?Math.round(this.painted*1000/Math.max(1,now-this.reportAt)):0;this.onStats({backend:this.native?'Native Anidoodle canvas':'Direct canvas',width:this.width,renderMs:Math.round(this.cost),fps,buffer:0,underruns:0,skipped:this.skipped,p95:Math.round([...this.timings].sort((a,b)=>a-b)[Math.max(0,Math.ceil(this.timings.length*.95)-1)]||0),worstMs:Math.round(this.worst),worstScene:this.worstScene});this.reportAt=now;this.painted=0}
 async seek(t:number){this.pause();const g=++this.generation;const n=Math.max(0,Math.min(this.count-1,Math.floor(t*30+1e-6)));this.onTime(n/30);try{const ok=await this.paint(n,g);if(!ok)return false;this.onTime(this.shown);this.report(performance.now(),true);return true}catch(e){if(g===this.generation&&!this.closed)this.fail(e);return false}}
 private fail(e:unknown){this.pause();this.lastFrame=-1;this.native?.release();this.native=undefined;this.canvas.width=this.canvas.width;this.onError(e)}
 async play(t:number){if(this.closed||this.playing)return;const g=++this.generation;this.abort?.abort();this.playing=true;this.skipped=0;this.painted=0;this.timings=[];this.worst=0;this.worstScene='';this.reportAt=performance.now();this.uiAt=0;this.interval=1000/30;this.onState('playing');let cursor=Math.max(0,Math.min(this.count-1,Math.floor(t*30+1e-6)))/30,last=performance.now(),anchor=0,offset=cursor,lastPaint=0,low=false;
  try{if(this.audio){this.context??=new AudioContext();await this.context.resume();if(g!==this.generation||!this.playing)return;this.startAudio(cursor);anchor=this.context.currentTime}last=performance.now();
  const tick=async(now:number)=>{if(!this.playing||g!==this.generation)return;if(now-lastPaint<this.interval-1){this.raf=requestAnimationFrame(tick);return}
   const dt=Math.max(0,Math.min(.25,(now-last)/1000));last=now;lastPaint=now;
   // Silent productions use the bounded OpenMotion clock. Audio films use their audio clock
   // so ordinary dropped display frames do not interrupt the soundtrack.
   cursor=this.node&&this.context?offset+this.context.currentTime-anchor:cursor+dt;
   const end=cursor>=this.count/30,n=Math.min(this.count-1,Math.floor(cursor*30+1e-6));
   try{if(!await this.paint(n,g))return;if(g!==this.generation||!this.playing)return;
    const finished=performance.now();if(this.quality==='auto'&&this.samples>=12){this.interval=this.cost>38?1000/15:1000/30;if(!low&&this.width>360&&this.cost>65){low=true;this.width=360;this.lastFrame=-1}}
    if(finished-this.uiAt>=125||end){this.onTime(this.shown);this.uiAt=finished}this.report(finished);
    if(end){this.pause();this.onTime(this.count/30);this.report(finished,true);return}this.raf=requestAnimationFrame(tick)
   }catch(e){if(g===this.generation&&!this.closed)this.fail(e)}
  };this.raf=requestAnimationFrame(tick)
  }catch(e){if(g===this.generation&&!this.closed)this.fail(e)}
 }
 pause(){this.generation++;this.playing=false;cancelAnimationFrame(this.raf);this.abort?.abort();this.stopAudio();this.onTime(this.shown);this.onState('paused')}
 close(){if(this.closing)return this.closing;this.closed=true;this.pause();if(this.context){void this.context.close().catch(()=>{});this.context=undefined}return this.closing=(async()=>{await this.tail.catch(()=>{});this.native?.release();this.native=undefined;releaseFilm(this.project);await enqueueFilm(this.project,async()=>{})})()}
}
