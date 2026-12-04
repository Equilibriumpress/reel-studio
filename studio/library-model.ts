import type {Project} from './model'
import registry from '../library/production-catalog.json'
export type Shelf='overview'|'productions'|'lab'|'styles'|'archive'|'anidoodle'|'new'|'templates'
export type Collection={id:string,name:string,section:'productions'|'lab',description:string}
const groups:Collection[]=[
{id:'stories',name:'Documentary & Stories',section:'productions',description:'Original stories, illustrated history and editorial documentaries.'},
{id:'travel',name:'Travel Cinema',section:'productions',description:'Cinematic landscapes and travel narratives.'},
{id:'inside',name:'Inside Things',section:'productions',description:'Detailed products and mechanisms.'},
{id:'science',name:'Science & Human Mind',section:'productions',description:'Visual explanations of science and behaviour.'},
{id:'app-films',name:'App Films',section:'productions',description:'Short films for real applications.'},
{id:'anidoodle',name:'Anidoodle',section:'lab',description:'The original drawing engine, illustrated experiments and its 32-style gallery.'},
{id:'advanced',name:'Advanced Animation',section:'lab',description:'Creature animation, simulations, geometry and atmospheric effects.'},
{id:'real-app',name:'Real App Motion',section:'lab',description:'Interface animation and motion grammar.'},
{id:'cartography',name:'Cartography & Travel',section:'lab',description:'Route, globe and map renderer studies.'},
{id:'motion',name:'Motion Design',section:'lab',description:'Editorial animation, compositing, typography, colour, game and media studies.'},
{id:'legacy',name:'Original Style Studies',section:'lab',description:'The original sixteen style studies and their versions.'}
]
export function collectionOf(p:Pick<Project,'id'|'series'|'renderer'|'library'>):Collection{const explicit=p.library?.group||(registry.projects as Record<string,{group:string}>)[p.id]?.group;const record=registry.groups.find(g=>g.id===explicit);if(record)return {id:record.id,name:record.name,section:record.section as 'productions'|'lab',description:record.description};if(p.library?.section&&p.library.group)return {id:p.library.group,name:p.series||p.library.group,section:p.library.section,description:'Registered production series.'};const id=p.id;let key='';if(!p.renderer)key='legacy';else if(id.startsWith('ani-'))key='anidoodle';else if(id.startsWith('aal-'))key='advanced';else if(id.startsWith('real-app-'))key='real-app';else if(id.startsWith('map-'))key='cartography';else if(/^(native-|media-sequence-|cinematic-|typography-in-motion-|crystal-guard-)/.test(id))key='motion';else if(/-promo-/.test(id))key='app-films';else if(id.startsWith('inside-'))key='inside';else if(/^(what-if-|why-we-|idea-goes-)/.test(id))key='science';else if(id.startsWith('highlands-'))key='travel';else if(/^(history-of-|compact-disc-|the-last-train-)/.test(id))key='stories';const found=groups.find(g=>g.id===key);if(found)return found;const name=p.series?.trim()||'Independent Films';const lab=/\b(lab|showcase|studies|study|technical)\b/i.test(name);return {id:'series:'+name,name,section:lab?'lab':'productions',description:lab?'Technical and visual studies.':'Independent film collection.'}}
export function collectionsFor(projects:Project[],section:'productions'|'lab'){const map=new Map<string,{collection:Collection,films:Project[]}>();for(const p of projects){const c=collectionOf(p);if(c.section!==section)continue;if(!map.has(c.id))map.set(c.id,{collection:c,films:[]});map.get(c.id)!.films.push(p)}return [...map.values()].sort((a,b)=>{const rank=(id:string)=>{const i=groups.findIndex(g=>g.id===id);return i<0?99:i};return rank(a.collection.id)-rank(b.collection.id)||a.collection.name.localeCompare(b.collection.name)}).map(g=>({...g,films:g.films.sort((a,b)=>a.id.localeCompare(b.id,undefined,{numeric:true}))}))}
export function matches(p:Project,q:string){return q.toLowerCase().trim().split(/\s+/).every(word=>[p.id,p.title,p.series,p.style.name,p.description,p.keywords,collectionOf(p).name].filter(Boolean).join(' ').toLowerCase().includes(word))}
export function pretty(s:string){return s.replace(/[-_]/g,' ').replace(/\b\w/g,c=>c.toUpperCase())}
export function readRecent():string[]{try{const a=JSON.parse(localStorage.getItem('reelcraft-recent-v1')||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string').slice(0,8):[]}catch{return []}}
export function remember(id:string){const ids=[id,...readRecent().filter(x=>x!==id)].slice(0,8);try{localStorage.setItem('reelcraft-recent-v1',JSON.stringify(ids))}catch{}return ids}
