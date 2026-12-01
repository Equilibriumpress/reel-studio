import {Project,Scene,departments,duration,validate} from './model'
export const protocols:Record<string,string> = {
 producer:'Identify intent, missing facts, audience, delivery and rights. Lock the style. Prototype the highest-risk moment before committing the full film.',
 director:'Specify the viewer outcome, visible change, timing, connection and review criterion per shot. Choose motion for meaning.',
 production:'Keep changes scoped, preserve unrelated shots and master locks. Preview the risky range and adjacent cuts before final export.',
 recreate:'Read the whole reference. Measure consecutive frames around key events, keep reference pixels out of final output, rebuild with editable original material.',
 'template-to-video':'Duplicate a locked project, replace inputs, retain approved invariants and adjust timing to the new content.',
 'video-to-template':'Separate content from the reusable style and structure. Export a portable package, record missing materials and unverified effects.',
 media:'Use local cleared assets. No AI or paid services by default. Record creator, source, permission and restrictions.',
 design:'Establish visual hierarchy, material, typography and crop. Review first frame separately from platform thumbnail.',
 game:'Out of browser video scope: use storyboard and imported cleared captures only. No playable runtime implied.',
 'openmotion-cloud':'Optional external reference, not a dependency. Never auto-install or execute packages.',
 'style-library':'Keep master and project lock separate. Record approval and rejection, bump master only on explicit approval.',
 'reference-analyst':'Measure sample times, cuts, colour, motion and available audio envelope. Review native adjacent frames manually where sampling is insufficient.',
 'script-and-voice':'Write a concise hook, evidence and payoff. Import actual VO and measured word timings; do not infer timestamps as factual.',
 'footage-research':'Verify source, licence, creator and quality before import. Keep rights manifest with the project.',
 editor:'Give each shot a purpose. Avoid repeating layouts mechanically. Check holds, cuts and rhythm at normal playback speed.',
 captions:'Use one mode at a time. Use measured or manually timed words, clear phrase breaks, safe area and legibility.',
 'typography-titles':'Choose purposeful type hierarchy. Measure actual ink bounds, allow reading holds and reserve caption space.',
 'ui-motion-graphics':'Use editable UI layers and explicit interaction states. Keep action, response and settled state coupled.',
 animator:'Use material, depth, directional light and secondary motion. Choose vector, layers or Three.js according to subject.',
 'vox-animation':'Select one editorial language: collage, paper diorama or still-motion. Use real cleared imagery where required and editable graphics.',
 'video-effects':'Use masks, reveal, camera and layer offsets to carry meaning. Do not invent relighting of real footage.',
 'vfx-glitch':'Use sparingly, never for mandatory information. Flash effects are intentionally excluded from the default browser toolkit.',
 'color-grading':'Keep one coherent palette and contrast. Apply grain and lighting to original art, not fake changes to real footage.',
 'music-director':'Map energy to story beats, keep imported tracks continuous, analyse amplitude and use gain automation. Do not invent key or BPM.',
 'sound-design':'Use rights-cleared voice and music. Place sparse original cue sounds at meaningful events. Duck beneath voice, check peaks.',
 'qa-delivery':'Inspect actual frames, playback and sound separately. Report measured format, timing, text fit and remaining uncertainties before approval.'
}
export const routes=['original','template','recreate','edit','media','design','game','style-study'] as const
const routing:Record<string,string[]>={original:['producer','director','script-and-voice','footage-research','editor','animator','captions','sound-design','qa-delivery'],template:['producer','template-to-video','editor','production','qa-delivery'],recreate:['producer','reference-analyst','recreate','director','animator','qa-delivery'],edit:['producer','production','editor','qa-delivery'],media:['media','footage-research','qa-delivery'],design:['design','typography-titles','qa-delivery'],game:['game','producer','qa-delivery'],'style-study':['reference-analyst','style-library','video-to-template','qa-delivery']}
export function plan(p:Project){const route=p.production?.route||'original';const specific:Record<string,string[]>={editorial:['vox-animation','typography-titles'],diorama:['vox-animation','video-effects'],documentary:['vox-animation','color-grading'],breakdown:['animator'],cozy:['animator','script-and-voice'],cartography:['animator','typography-titles'],character:['animator'],ui:['ui-motion-graphics']};return [...new Set([...(routing[route]||routing.original).filter(x=>x!=='qa-delivery'),...(specific[p.style.id]||[]),'style-library','music-director','qa-delivery'])].map(id=>({id,name:departments.find(d=>d.id===id)?.name||id,protocol:protocols[id]}))}
export function script(p:Project){let t=0;return ['# '+p.title,'Style: '+p.style.name+' v'+p.style.version,'Goal: '+(p.production?.goal||p.brief),'Risk: '+(p.production?.risk||'Review first representative shot'),...p.scenes.flatMap((s,i)=>{const a=t;t+=s.seconds;return ['','## '+(i+1)+' · '+a.toFixed(2)+'–'+t.toFixed(2)+' seconds', 'Intent: '+(s.intent||s.title),'Visible: '+(s.shot||s.title),'Camera: '+(s.camera||'hold')+' / '+(s.transition||'cut'),'Sound: '+(s.sfx||'none')+' / energy '+(s.energy??.4),'Review: verify text, timing and material on actual preview.']})].join('\n')}
export function activeWord(s:Scene,t:number){return s.words?.find(w=>t>=w.start&&t<w.end)}
export function audioStats(buffer:AudioBuffer){const samples=buffer.getChannelData(0),win=Math.max(1,Math.floor(buffer.sampleRate*.25));let peak=0,sum=0;const energy:number[]=[];for(let i=0;i<samples.length;i+=win){let e=0,n=Math.min(win,samples.length-i);for(let j=i;j<i+n;j++){const v=samples[j];peak=Math.max(peak,Math.abs(v));e+=v*v;sum+=v*v}energy.push(Math.sqrt(e/n))}return {peakDb:20*Math.log10(Math.max(1e-8,peak)),rmsDb:10*Math.log10(Math.max(1e-12,sum/samples.length)),energy,interval:.25}}
export function review(p:Project){const flags=validate(p).map(message=>({level:'error',message}));for(const s of p.scenes){if(s.caption.length/s.seconds>18&&!s.words?.length)flags.push({level:'review',message:s.id+': caption reading speed over 18 chars/s'});if(s.words?.length&&s.words.some(w=>w.end-w.start<.07))flags.push({level:'review',message:s.id+': inspect very short word timing'});if(!s.intent&&p.edition===2)flags.push({level:'review',message:s.id+': missing shot intention'})}if(p.rights!=='rights-cleared')flags.push({level:'review',message:'Manual rights assessment required'});return {duration:duration(p),flags,manual:['Watch full video at normal speed','Check framing, caption contrast and safe zones','Verify source rights','Listen to actual audio if present','Inspect exported file on target device']}}
