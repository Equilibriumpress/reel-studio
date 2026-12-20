import React from 'react'
import {departments,validate,type Project} from './model'
const memory=import.meta.glob('./director-memory/*.json',{eager:true,import:'default'}) as Record<string,{series:string,approved:string[],rejected:string[]}>
export function plan(p:Project){
 const series=p.series||p.library?.group||p.id
 const rules=Object.values(memory).filter(m=>m.series===series)
 const selected=new Set('producer director production style-library editor animator typography-titles color-grading qa-delivery'.split(' '))
 const route=[p.production?.route,p.brief,p.style.id,...(p.library?.techniques||[])].join(' ')
 if(/recreate|reference/i.test(route)){selected.add('reference-analyst');selected.add('recreate')}
 if(/template/i.test(route))selected.add(/video-to-template/i.test(route)?'video-to-template':'template-to-video')
 if(/editorial|diorama|documentary|vox/i.test(route))selected.add('vox-animation')
 if(p.style.id==='ui')selected.add('ui-motion-graphics')
 if(p.assets.length){selected.add('footage-research');selected.add('media')}
 if(p.music||p.score)selected.add('music-director')
 if(p.voice||p.scenes.some(s=>s.caption))selected.add('script-and-voice')
 if(p.scenes.some(s=>s.caption))selected.add('captions')
 if(p.voice||p.music||p.score||p.scenes.some(s=>s.sfx&&s.sfx!=='none'))selected.add('sound-design')
 if(/composit|overlay|matte/i.test(route))selected.add('video-effects')
 if(/cover|thumbnail/i.test(route))selected.add('design')
 const issues=[...validate(p)]
 let time=0
 const scenes=p.scenes.map((s,i)=>{
 const start=time;time+=s.seconds
 const prev=p.scenes[i-1]
 if(s.image&&prev?.image===s.image)issues.push('Repeated image at '+(i+1))
 if(s.camera==='hold'&&s.seconds>5)issues.push('Review long hold at '+(i+1))
 if(s.caption.length/s.seconds>20)issues.push('Fast caption at '+(i+1))
 if(s.words?.some((w,j)=>w.start<0||w.end<=w.start||w.end>s.seconds||(j>0&&w.start<s.words![j-1].end)))issues.push('Review local word times at '+(i+1))
 return {id:s.id,startFrame:Math.round(start*30),endExclusive:Math.round(time*30),intent:s.intent||s.title,shot:s.shot||'Unspecified',camera:s.camera||null,suggestedCamera:s.camera||(['push','pan','pull'][i%3]),transition:s.transition||null,sound:s.sfx||null}
 })
 return {version:2,project:p.id,series,style:p.style.id,revision:p.revision,rules,renderer:p.renderer||'standard',skills:departments.map(d=>({...d,path:'skills/'+d.id+'/SKILL.md',recommended:selected.has(d.id)})),scenes,issues,scope:'Metadata only. Recommendations are not execution. Verify rendered frames, media and MP4 separately.'}
}
export function Director({p}:{p:Project}){
 const [open,set]=React.useState(false)
 const r=React.useMemo(()=>open?plan(p):null,[open,p])
 return <details className="technical" onToggle={e=>set(e.currentTarget.open)}><summary>Production Director 2.0</summary>{r&&<>
 <p>{r.series} · {r.renderer} · {r.scenes.length} scenes</p>
 <p>{r.scope}</p>
 <strong>Recommended departments</strong><p>{r.skills.filter(d=>d.recommended).map(d=>d.name).join(' · ')}</p>
 <strong>Structural review ({r.issues.length})</strong>
 {r.issues.map((v,i)=><p key={i}>{v}</p>)}
 <details><summary>Series decisions ({r.rules.length})</summary><pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(r.rules,null,2)}</pre></details>
 <details><summary>Shot plan · 30 fps</summary>{r.scenes.map((s,i)=><p key={i}>{i+1}. {s.intent} · {s.startFrame}–{s.endExclusive-1} · {s.shot} · {s.camera||'Suggested: '+s.suggestedCamera} · {s.transition||'Default transition'} · {s.sound||'No cue'}</p>)}</details>
 <button onClick={()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:'application/json'}));a.download=p.id+'-director.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}}>Download production report</button>
 </>}</details>
}
