import {adapter,inspect,type Cue} from './director-runtime'
import {exportMp4} from './export'
import {verifyMp4} from './verify'
import {download} from './model'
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
 return {version:2,project:p.id,series,style:p.style.id,revision:p.revision,rules,renderer:p.renderer||'standard',skills:departments.map(d=>({...d,path:'skills/'+d.id+'/SKILL.md',recommended:selected.has(d.id)})),scenes,issues,scope:'Recommendations are not execution. Sample review and MP4 verification are separate steps.'}
}
type Job=(fn:(signal:AbortSignal,progress:(x:number)=>void)=>Promise<void>)=>Promise<void>
export function Director({p,busy,run}:{p:Project,busy:boolean,run:Job}){
 const series=p.series||p.library?.group||p.id,key='director-v2:'+series
 const [notes,setNotes]=React.useState<{approved:string[],rejected:string[]}>(()=>{try{return JSON.parse(localStorage.getItem(key)||'null')||{approved:[],rejected:[]}}catch{return {approved:[],rejected:[]}}})
 const [note,setNote]=React.useState(''),[error,setError]=React.useState('')
 const [cues,setCues]=React.useState<Record<string,Cue>>({})
 const [review,setReview]=React.useState<Awaited<ReturnType<typeof inspect>>|null>(null)
 const [verified,setVerified]=React.useState<Awaited<ReturnType<typeof verifyMp4>>|null>(null)
 const [checked,setChecked]=React.useState(false)
 const [evidence,setEvidence]=React.useState<Record<string,string>>({})
 function change(next:Record<string,Cue>){setCues(next);setReview(null);setVerified(null);setChecked(false)}
 function save(next:typeof notes){try{localStorage.setItem(key,JSON.stringify(next));setNotes(next);setError('');setNote('')}catch{setError('Storage unavailable')}}

 const [open,set]=React.useState(false)
 const r=React.useMemo(()=>open?plan(p):null,[open,p])
 return <details className="technical" onToggle={e=>set(e.currentTarget.open)}><summary>Production Director 2.0</summary>{r&&<>
 <p>{r.series} · {r.renderer} · {r.scenes.length} scenes</p>
 <p>{r.scope}</p>
 <strong>Recommended departments</strong><p>{r.skills.filter(d=>d.recommended).map(d=>d.name).join(' · ')}</p>
 <fieldset disabled={busy} style={{minWidth:0}}>
 <legend>Series decisions · local browser</legend>
 {(['approved','rejected'] as const).map(k=><div key={k}>{k}: {notes[k].map((v,i)=><div key={i}>{v} <button onClick={()=>save({...notes,[k]:notes[k].filter((_,j)=>j!==i)})}>Remove</button></div>)}</div>)}
 <input aria-label="Series decision" placeholder="Decision" value={note} onChange={e=>setNote(e.target.value)}/>
 {(['approved','rejected'] as const).map(k=><button key={k} disabled={!note.trim()} onClick={()=>save({...notes,[k]:[...notes[k],note.trim()]})}>Add {k}</button>)}
 <button onClick={()=>download(new Blob([JSON.stringify({series,...notes},null,2)],{type:'application/json'}),'series-decisions.json')}>Download series JSON</button>
 <p>{error}</p>
 <details><summary>Skill evidence · user recorded</summary>{r.skills.map(d=><div key={d.id}><a href={'https://github.com/Equilibriumpress/reel-studio/blob/main/'+d.path} target="_blank" rel="noreferrer">{d.name}</a> · {d.scope}<input aria-label={d.name+' evidence'} placeholder="Applied work / source" value={evidence[d.id]||''} onChange={e=>setEvidence({...evidence,[d.id]:e.target.value})}/></div>)}</details>
 <strong>Director cut · session only</strong>
 <p>Extra camera motion crops the whole frame, including text. Original preview and standard export stay unchanged.</p>
 <button onClick={()=>change(Object.fromEntries(r.scenes.filter(s=>!s.camera).map(s=>[s.id,s.suggestedCamera as Cue])))}>Use suggestions for unassigned shots</button>
 <button onClick={()=>change({})}>Reset camera pass</button>
 {r.scenes.map((s,i)=><div key={i}><label>{i+1}. {s.intent} <select value={cues[s.id]||'hold'} onChange={e=>change({...cues,[s.id]:e.target.value as Cue})}>{['hold','push','pull','pan'].map(c=><option key={c} value={c}>{c==='hold'?'Original':c}</option>)}</select></label></div>)}
 <button disabled={!p.scenes.length} onClick={()=>run(async(signal,progress)=>{setChecked(false);setReview(null);setVerified(null);setReview(await inspect(p,cues,signal,progress))})}>Render sample frames</button>
 {review&&<><p>First, middle and last frames. Check clipping and overlap manually. Pink guides are not exported.</p>
 {review.warnings.map(w=><p key={w}>{w}</p>)}
 <div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:4}}>{review.rows.map(row=><div key={row.frame}><img style={{width:'100%'}} loading="lazy" src={row.thumbnail} alt={'Frame '+row.frame}/>{row.frame}</div>)}</div>
 <label><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/> I reviewed the samples and warnings</label>
 <button disabled={!checked} onClick={()=>run(async(signal,progress)=>{setVerified(null);const blob=await exportMp4(p,progress,signal,adapter(p,cues));signal.throwIfAborted();const result=await verifyMp4(blob,p);signal.throwIfAborted();setVerified(result);if(result.failures.length)throw Error(result.failures.join('; '));download(blob,p.id+'-director.mp4')})}>Export verified director cut</button>
 {verified&&<p>{verified.failures.join('; ')||'MP4 container checks passed'}</p>}</>}
 </fieldset>
 <strong>Structural review ({r.issues.length})</strong>
 {r.issues.map((v,i)=><p key={i}>{v}</p>)}
 <details><summary>Series decisions ({r.rules.length})</summary><pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(r.rules,null,2)}</pre></details>
 <details><summary>Shot plan · 30 fps</summary>{r.scenes.map((s,i)=><p key={i}>{i+1}. {s.intent} · {s.startFrame}–{s.endExclusive-1} · {s.shot} · {s.camera||'Suggested: '+s.suggestedCamera} · {s.transition||'Default transition'} · {s.sound||'No cue'}</p>)}</details>
 <button onClick={()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...r,localDecisions:notes,cues,userEvidence:evidence,reviewed:checked,samples:review?.rows.map(({thumbnail,...row})=>row),warnings:review?.warnings,mp4:verified},null,2)],{type:'application/json'}));a.download=p.id+'-director.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}}>Download production report</button>
 </>}</details>
}
