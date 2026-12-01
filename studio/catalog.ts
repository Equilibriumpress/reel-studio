import {Project,validate} from './model'
const files=import.meta.glob('../projects/*.json',{eager:true,import:'default'})
export const published:Project[]=Object.values(files).filter((value:any)=>{try{return value&&typeof value.id==='string'&&Array.isArray(value.scenes)&&value.scenes.length>0&&validate(value).length===0}catch{return false}}) as Project[]
published.sort((a,b)=>(b.edition||1)-(a.edition||1)||a.style.name.localeCompare(b.style.name))
// Local edits are never silently overwritten by a newly deployed catalog.
export const reconcile=(local:Project[])=>[...local,...published.filter(p=>!local.some(q=>q.id===p.id)).map(p=>structuredClone(p))]
