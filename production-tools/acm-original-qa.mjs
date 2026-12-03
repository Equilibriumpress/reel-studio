// Explicit local-only bridge to original Anidoodle quality tools. Never part of Pages or viewer.
import {mkdir,readFile,writeFile,cp} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=fileURLToPath(new URL('../',import.meta.url)),generated=join(root,'.anidoodle-generated'),engine=join(generated,'engine'),project=join(generated,'acm-original-qa');
const [name,tool='gate',...args]=process.argv.slice(2);
if(!/^acm0[1-8]$/.test(name||'')||!['gate','framecheck','still','ship','verify-export'].includes(tool)){console.error('Usage: node production-tools/acm-original-qa.mjs acm01 gate [original options]');process.exit(2)}
if(!existsSync(join(engine,'tools',tool+'.mjs'))){console.error('Run node production-tools/prepare-anidoodle.mjs first. Install the original tools’ local dependencies and browser separately. No dependency is installed by this script.');process.exit(2)}
const core=join(project,'src/canvas-core'),hosts=join(project,'src/hosts');await mkdir(core,{recursive:true});await mkdir(hosts,{recursive:true});await writeFile(join(project,'anidoodle-project.json'),JSON.stringify({name:'ReelCraft ACM QA',source:'pinned original engine'}));await writeFile(join(project,'package.json'),JSON.stringify({name:'reelcraft-acm-qa',private:true,type:'module'}));
for(const file of ['acm-films.ts','acm-visuals.ts']){const code=(await readFile(join(root,'motion',file),'utf8')).replaceAll('../.anidoodle-generated/engine/src/canvas-core/','./');await writeFile(join(core,file),code)}
await mkdir(join(project,'media/acm'),{recursive:true});await cp(join(root,'public/media/acm'),join(project,'media/acm'),{recursive:true});
for(let i=1;i<=8;i++){const id='acm'+String(i).padStart(2,'0');await writeFile(join(core,id+'.ts'),"import type {Film} from './film';\nimport {"+id+" as master} from './acm-films';\nexport const "+id+":Film=master;\n");let host="import {"+id+"} from '../canvas-core/"+id+"';\nimport {mountFilm} from './page';\n";if(i===5){const font=(await readFile(join(project,'media/acm/Lora-Bold.ttf'))).toString('base64');host+="const face=new FontFace('ACM Lora','url(data:font/ttf;base64,"+font+")');document.fonts.add(face);void face.load();\n"}host+="mountFilm("+id+");\n";await writeFile(join(hosts,'page-'+id+'.ts'),host)}
console.log('Running original '+tool+' on '+name+' in '+project+'; not the ReelCraft encoder.');
// Original tool names and flags remain unchanged. Supply actual MP4 absolute path with --mp4 where applicable.
const result=spawnSync(process.execPath,[join(engine,'tools',tool+'.mjs'),name,...args],{cwd:project,stdio:'inherit',env:process.env});
if(result.error)throw result.error;process.exitCode=result.status??2;
