// Materialize the exact Git submodule, then stage the original engine and original worked example.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {cp,mkdir,rm,readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url)),pin="4ae27d2c281fcfd01bce87ab13dc5ad4df81a795",vendor=join(root,'vendor/anidoodle'),out=join(root,'.anidoodle-generated/engine');
const git=(args,cwd=root)=>execFileSync('git',args,{cwd,encoding:'utf8',stdio:['ignore','pipe','inherit']}).trim();
try{if(git(['rev-parse','--show-toplevel'],vendor)!==vendor||git(['rev-parse','HEAD'],vendor)!==pin)throw Error('missing pinned submodule')}catch{git(['submodule','update','--init','--','vendor/anidoodle'])}
if(git(['rev-parse','HEAD'],vendor)!==pin||git(['rev-parse','HEAD^{tree}'],vendor)!=='44966b2a8919c632ba60614b95742cb80d70979b')throw Error('Anidoodle source pin mismatch');
if(git(['status','--porcelain','--untracked-files=no'],vendor))throw Error('Anidoodle tracked source changed');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
const skill=join(vendor,'skills/anidoodle');await cp(join(skill,'engine'),out,{recursive:true});
await cp(join(skill,'example/src/canvas-core'),join(out,'src/canvas-core'),{recursive:true});
const index=await readFile(join(skill,'references/styles/INDEX.md'),'utf8');const list=index.split('\n').filter(l=>/^\| \d+ \|/.test(l));
if(list.length!==32)throw Error('Original style index changed');
const styles=JSON.parse(await readFile(join(root,'library/anidoodle/styles.json'),'utf8'));
if(styles.length!==32)throw Error('Expected 32 style entries');
await mkdir(join(root,'public/licenses/anidoodle'),{recursive:true});
for(const n of ['LICENSE','NOTICE'])await cp(join(vendor,n),join(root,'public/licenses/anidoodle',n+'.txt'));
await cp(join(skill,'engine/vendor/three/LICENSE'),join(root,'public/licenses/anidoodle/three-MIT.txt'));
for(const n of ['Poppins-OFL.txt','InstrumentSans-OFL.txt','Lora-OFL.txt','PROVENANCE.md'])await cp(join(skill,'engine/assets/fonts',n),join(root,'public/licenses/anidoodle',n));
console.log('Anidoodle: verified pinned commit '+pin+'; 32 style entries; original engine and example staged; optional sample pack not fetched');

// Fixed local font and original artwork; manifest derives from the verified upstream pin and versioned source.
const assets={};
async function record(rel,source,license){const data=await readFile(join(root,'public',rel));assets[rel]={sha256:createHash('sha256').update(data).digest('hex'),bytes:data.length,source,license}}
await mkdir(join(root,'public/media/acm'),{recursive:true});
await cp(join(skill,'engine/assets/fonts/Lora-Bold.ttf'),join(root,'public/media/acm/Lora-Bold.ttf'));
await record('media/acm/Lora-Bold.ttf','Anidoodle pinned engine/assets/fonts/Lora-Bold.ttf','OFL-1.1');
await record('media/acm/letter-seal.svg','ReelCraft original vector illustration','Original ReelCraft artwork');
await writeFile(join(root,'public/licenses/anidoodle/assets.json'),JSON.stringify(assets,null,2));
