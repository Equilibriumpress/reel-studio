import {readFileSync,readdirSync} from 'node:fs'
function validateRegistry(reg,projects){
 const errors=[],groups=new Map(),byId=new Map(),meta=new Map();const err=s=>errors.push(s);
 for(const g of reg.groups){if(!g.id||groups.has(g.id))err("Duplicate or missing group: "+g.id);groups.set(g.id,g);if(!["productions","lab"].includes(g.section)||!["series","collection","standalone"].includes(g.kind))err("Invalid group classification: "+g.id);if(g.kind==="series"&&!g.profile)err("Missing series profile: "+g.id)}
 for(const p of projects){if(!p.id||byId.has(p.id))err("Duplicate project ID: "+p.id);byId.set(p.id,p);const m={...reg.projects[p.id],...p.library};meta.set(p.id,m);const g=groups.get(m.group);if(!g)err("Unregistered project: "+p.id);else{if(m.section&&m.section!==g.section)err("Section mismatch: "+p.id);if(g.kind==="series"&&(!Number.isSafeInteger(m.episode)||m.episode<1))err("Missing episode number: "+p.id)}if(m.episode!==undefined&&(!Number.isSafeInteger(m.episode)||m.episode<1))err("Invalid episode: "+p.id)}
 for(const id of Object.keys(reg.projects))if(!byId.has(id))err("Registry references missing project: "+id);
 for(const g of groups.values())if(g.reference&&(!byId.has(g.reference)||meta.get(g.reference)?.group!==g.id))err("Invalid cover reference: "+g.id);
 const root=id=>{const seen=new Set();let cur=id;while(meta.get(cur)?.revisionOf){if(seen.has(cur)){err("Revision cycle: "+id);return id}seen.add(cur);const next=meta.get(cur).revisionOf;if(!byId.has(next)){err("Missing revision parent: "+cur);return id}const a=meta.get(cur),b=meta.get(next);if(a.group!==b.group||a.episode!==b.episode)err("Revision changes series or episode: "+cur);cur=next}return cur};
 const slots=new Map(),children=new Map();
 for(const [id,m] of meta){const r=root(id);if(m.revisionOf){if(children.has(m.revisionOf))err("Ambiguous revision branch: "+m.revisionOf);children.set(m.revisionOf,id)}if(m.episode!==undefined){const k=m.group+":"+m.episode;if(slots.has(k)&&slots.get(k)!==r)err("Duplicate episode: "+k);slots.set(k,r)}}
 return [...new Set(errors)];
}
const reg=JSON.parse(readFileSync(new URL('../library/production-catalog.json',import.meta.url),'utf8'));
const dir=new URL('../projects/',import.meta.url);const projects=readdirSync(dir).filter(n=>n.endsWith('.json')).map(n=>{const p=JSON.parse(readFileSync(new URL(n,dir),'utf8'));if(p.id+'.json'!==n&&!(p.renderer===undefined&&p.id==='reelcraft-'+n.slice(0,-5)&&reg.projects[p.id]?.group==='legacy'))throw Error('Project ID/filename mismatch: '+n);return p});const errors=validateRegistry(reg,projects);if(errors.length)throw Error('Production catalog:\n'+errors.join('\n'));console.log('Production catalog verified: '+projects.length+' projects, '+reg.groups.length+' groups, valid episode and revision links');
