import type {Project} from './model'
import registry from '../library/production-catalog.json'
export type Shelf='overview'|'productions'|'lab'|'styles'|'archive'|'anidoodle'
type Section='productions'|'lab'
type Profile={duration:number,format:string,fps:number,language:string,story:string,typography:string,audio:string,thumbnail:string,publication:string,rights:string}
export type Collection={id:string,name:string,section:Section,description:string,kind?:string,reference?:string,techniques?:string[],profile?:Profile}
type Meta={group:string,episode?:number,revisionOf?:string,techniques?:string[],status?:'concept'|'review'|'approved'|'published'|'archived',section?:Section}
const records=registry.groups as Collection[]
const historic=registry.projects as Record<string,Meta>
export function metadata(p:Project):Partial<Meta>{return {...historic[p.id],...p.library}}
export function collectionOf(p:Project):Collection{const m=metadata(p),record=records.find(g=>g.id===m.group);if(record)return record;const name=p.series?.trim()||'Independent Films';const section=m.section||(/\b(lab|showcase|studies|study|technical)\b/i.test(name)||!p.renderer?'lab':'productions');return {id:m.group||'series:'+name,name,section,description:'Unregistered collection · add its profile to the GitHub catalog.'}}
export function statusOf(p:Project){return metadata(p).status||(p.approved?'approved':'review')}
export const statusLabel=(p:Project)=>({concept:'Concept',review:'Review draft',approved:'Approved',published:'Published',archived:'Archived'}[statusOf(p)])
export const archived=(p:Project)=>statusOf(p)==='archived'
export function versionLabel(p:Project){const m=metadata(p);return [m.episode?'Episode '+String(m.episode).padStart(2,'0'):'',p.revision?'v'+p.revision:'',m.revisionOf?'Revision':''].filter(Boolean).join(' · ')}
export function orderedFilms(ps:Project[]){return [...ps].sort((a,b)=>(metadata(a).episode??Number.MAX_SAFE_INTEGER)-(metadata(b).episode??Number.MAX_SAFE_INTEGER)||a.id.localeCompare(b.id,undefined,{numeric:true}))}
export function collectionsFor(projects:Project[],section:Section){const map=new Map<string,{collection:Collection,films:Project[]}>();for(const p of projects){if(archived(p))continue;const c=collectionOf(p);if(c.section!==section)continue;if(!map.has(c.id))map.set(c.id,{collection:c,films:[]});map.get(c.id)!.films.push(p)}return [...map.values()].sort((a,b)=>{const rank=(id:string)=>{const i=records.findIndex(g=>g.id===id);return i<0?999:i};return rank(a.collection.id)-rank(b.collection.id)||a.collection.name.localeCompare(b.collection.name)}).map(g=>({...g,films:orderedFilms(g.films)}))}
export function matches(p:Project,q:string){const c=collectionOf(p),m=metadata(p);return q.toLowerCase().trim().split(/\s+/).every(word=>[p.id,p.title,p.series,p.style.name,p.description,p.keywords,c.name,...(m.techniques||c.techniques||[]),versionLabel(p),statusLabel(p)].filter(Boolean).join(' ').toLowerCase().includes(word))}
export function pretty(s:string){return s.replace(/[-_]/g,' ').replace(/\b\w/g,c=>c.toUpperCase())}
export function readRecent():string[]{try{const a=JSON.parse(localStorage.getItem('reelcraft-recent-v1')||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string').slice(0,8):[]}catch{return []}}
export function remember(id:string){const ids=[id,...readRecent().filter(x=>x!==id)].slice(0,8);try{localStorage.setItem('reelcraft-recent-v1',JSON.stringify(ids))}catch{}return ids}
