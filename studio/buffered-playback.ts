// Bounded sequential preview buffer. No wall-clock frame skipping. Audio is paused on underrun.
import {PreviewSession,disposeFrame,type PreviewFrame} from './preview-session'
export type PlaybackStats={backend:string,width:number,renderMs:number,fps:number,buffer:number,underruns:number,skipped?:number,p95?:number,worstMs?:number,worstScene?:string}
export class BufferedPlayback{
 private queue:PreviewFrame[]=[]
 private generation=0
 private playing=false
 private raf=0
 private next=0
 private shown=0
 private pumping=false
 private lastTime=0
 private closing?:Promise<void>
 private clock=0
 private origin=0
 private waiting=false
 private lastReport=0
 private reportFrames=0
 private ms=0
 private underruns=0
 private audioNode?:AudioBufferSourceNode
 private ctx?:AudioContext
 private step=1
 private measured=0
 private cost=0
 private stopAudio(){try{this.audioNode?.stop()}catch{}this.audioNode=undefined}
 constructor(readonly session:PreviewSession,private canvas:HTMLCanvasElement,private count:number,private audio:AudioBuffer|null,private onTime:(t:number)=>void,private onState:(s:'playing'|'buffering'|'paused')=>void,private onStats:(s:PlaybackStats)=>void,private onError:(e:unknown)=>void,private adaptive=false){}
 private clear(){this.queue.forEach(disposeFrame);this.queue=[]}
 private present(f:PreviewFrame){const c=this.canvas;if(c.width!==this.session.width||c.height!==this.session.height){c.width=this.session.width;c.height=this.session.height}const x=c.getContext('2d')!;x.clearRect(0,0,c.width,c.height);x.drawImage(f.image,0,0,c.width,c.height);this.shown=f.index;this.reportFrames++;this.ms=this.ms?this.ms*.85+f.ms*.15:f.ms;disposeFrame(f)}
 async seek(t:number){this.pause();const gen=++this.generation;const n=Math.max(0,Math.min(this.count-1,Math.floor(t*30+1e-6)));this.onTime(n/30);try{const f=await this.session.frame(n,()=>gen===this.generation);if(gen!==this.generation){disposeFrame(f);return false}this.present(f);this.onTime(n/30);this.stats(performance.now(),true);return true}catch(e){if(gen===this.generation)this.onError(e);return false}}
 private stats(now:number,force=false){if(!force&&now-this.lastReport<700)return;const fps=this.lastReport?this.reportFrames*1000/Math.max(1,now-this.lastReport):0;this.onStats({backend:this.session.backend,width:this.session.width,renderMs:Math.round(this.ms),fps:Math.round(fps),buffer:this.queue.length,underruns:this.underruns});this.lastReport=now;this.reportFrames=0}
 private async fill(gen:number){if(this.pumping)return;this.pumping=true;try{while(this.playing&&gen===this.generation&&this.queue.length<8&&this.next<this.count){const i=this.next;const f=await this.session.frame(i,()=>this.playing&&gen===this.generation);if(!this.playing||gen!==this.generation){disposeFrame(f);break}this.queue.push(f);this.measured++;this.cost=this.measured===1?f.ms:this.cost*.9+f.ms*.1;if(this.adaptive&&this.measured>=12){if(this.cost>48)this.step=2;else if(this.cost<22)this.step=1}this.next+=this.step;this.ms=this.ms?this.ms*.85+f.ms*.15:f.ms;await new Promise(r=>setTimeout(r,0))}}catch(e){if(gen===this.generation){this.pause();this.onError(e)}}finally{this.pumping=false;if(this.playing&&this.generation!==gen)void this.fill(this.generation)}}
 private anchor(now:number){this.clock=now;this.origin=this.shown/30;this.stopAudio();if(this.audio&&this.ctx){const offset=this.origin;if(offset<this.audio.duration){const n=this.ctx.createBufferSource();n.buffer=this.audio;n.connect(this.ctx.destination);n.start(0,offset);this.audioNode=n}}this.clock=this.audioNode&&this.ctx?this.ctx.currentTime*1000:now;this.waiting=false;this.onState('playing')}
 async play(t:number){if(this.playing)return;const gen=++this.generation;this.clear();this.playing=true;this.waiting=true;this.underruns=0;this.lastReport=performance.now();this.reportFrames=0;this.step=1;this.measured=0;this.cost=0;this.next=Math.max(0,Math.min(this.count-1,Math.floor(t*30+1e-6)));this.onState('buffering');try{if(this.audio){this.ctx??=new AudioContext();await this.ctx.resume();if(gen!==this.generation||!this.playing)return}void this.fill(gen);const tick=(now:number)=>{if(!this.playing||gen!==this.generation)return;
 if(this.waiting){if(this.queue.length>=Math.min(4,Math.max(1,Math.ceil((this.count-this.next)/this.step)+this.queue.length))||this.next>=this.count&&this.queue.length){const f=this.queue.shift()!;this.present(f);this.onTime(this.shown/30);this.anchor(now)}}
 else{const elapsed=((this.audioNode&&this.ctx?this.ctx.currentTime*1000:now)-this.clock)/1000,target=Math.floor((this.origin+elapsed)*30+1e-5);if(target>=this.count&&this.next>=this.count&&!this.queue.length){this.pause();this.onTime(this.count/30);this.stats(now,true);return}
 const head=this.queue[0];if(head&&head.index<=target){this.present(this.queue.shift()!);if(target-this.shown>this.step*2)this.anchor(now);if(now-this.lastTime>=125){this.lastTime=now;this.onTime(this.shown/30)}}else if(!head&&target>=this.next&&this.next<this.count){this.waiting=true;this.underruns++;this.stopAudio();this.onState('buffering')}}
 this.stats(now);void this.fill(gen);this.raf=requestAnimationFrame(tick)};this.raf=requestAnimationFrame(tick)}catch(e){if(gen===this.generation){this.pause();this.onError(e)}}}
 pause(){this.generation++;this.playing=false;cancelAnimationFrame(this.raf);this.stopAudio();this.clear();this.onTime(this.shown/30);this.onState('paused')}
 close(){if(this.closing)return this.closing;this.pause();if(this.ctx){void this.ctx.close().catch(()=>{});this.ctx=undefined}return this.closing=this.session.close()}
}
