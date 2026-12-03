// Short integration preflight in the existing production build. No new Action, browser runner, or backend.
import {build} from 'esbuild';
import {writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {join} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const dir=join(root,'.anidoodle-generated');await mkdir(dir,{recursive:true});
const src=`
import {gallery} from '../motion/anidoodle-gallery';
import {makeIllustration} from '../motion/anidoodle-art';
import {soundMix} from '../motion/anidoodle-score';
import {validate} from './engine/src/canvas-core/film';
import {STYLES} from './engine/src/canvas-core/music/tables';
import {SFX_KINDS,renderSfx} from './engine/src/canvas-core/music/sfxKit';
import {measure} from './engine/src/canvas-core/music/meter';
import {mechanicalLepidoptera} from './engine/src/canvas-core/mechanicalLepidoptera';
const styles=[];
for(const g of gallery){const f=await g.load();if(!f)throw Error('Missing style '+g.id);const errors=validate(f);const assets=Object.keys(f.assets.images).length+Object.keys(f.assets.fonts||{}).length;styles.push({id:g.id,title:f.meta.title,frames:f.meta.durationFrames,fps:f.meta.fps,errors,assets});if(errors.length||assets)throw Error(g.id+': '+errors.join('; ')+' asset count '+assets)}
const original=mechanicalLepidoptera,originalErrors=validate(original);
if(originalErrors.length||original.meta.durationFrames!==1410||original.meta.fps!==30||typeof original.audio!=='function')throw Error('Original butterfly timeline mismatch '+JSON.stringify({meta:original.meta,hasAudio:typeof original.audio==='function',errors:originalErrors}));
const custom=[1,2,4,5,6,7,8,9,10,11].map(n=>({id:n,errors:validate(makeIllustration(n,'ANI '+n,n===10?15:12))}));if(custom.some(x=>x.errors.length))throw Error(JSON.stringify(custom));
const sr=48000, mix=soundMix(sr), samples=[mix.L,mix.R];if(samples.some(c=>c.length!==sr*15||c.some(n=>!Number.isFinite(n)))||!samples.some(c=>c.some(n=>Math.abs(n)>.0001)))throw Error('Invalid original PCM');
const stats=measure(samples,sr);
const effects=['paper','ink','chime'].map(kind=>{const opts=kind==='paper'?{variant:'slide',lengthS:.5}:kind==='ink'?{variant:'plip'}:{variant:'bell',key:'D'};const a=renderSfx(kind,{...opts,seed:9127,sfxVersion:2},sr),b=renderSfx(kind,{...opts,seed:9127,sfxVersion:2},sr);const finite=a.L.every(Number.isFinite)&&a.R.every(Number.isFinite),identical=a.L.length===b.L.length&&a.R.length===b.R.length&&a.L.every((v,i)=>v===b.L[i])&&a.R.every((v,i)=>v===b.R[i]);if(!finite||!identical)throw Error('SFX check '+kind);return {kind,frames:a.L.length,finite,identical}});
console.log('ANIDOODLE_VALIDATION '+JSON.stringify({scope:'Original runtime metadata and numerical PCM/SFX; no actual pixels or MP4 checked',styles,custom,mechanical:{frames:1410,fps:30,originalAudioPresent:true},musicStyles:Object.keys(STYLES),soundKinds:SFX_KINDS,score:{sampleRate:sr,frames:samples[0].length,lufs:stats.lufs,dbtp:stats.dbtp,mixOk:mix.ok,limiterDb:mix.limiterDb,cues:mix.audibility.map(x=>({kind:x.kind,atS:x.atS,marginDb:x.marginDb,ok:x.ok})),harshness:mix.harshness.map(x=>({kind:x.kind,ok:x.ok,violations:x.violations}))},effects}));
`;
const entry=join(dir,'check-entry.ts'),bundle=join(dir,'check-bundle.mjs');await writeFile(entry,src);
await build({entryPoints:[entry],outfile:bundle,bundle:true,platform:'node',format:'esm',target:'node22',logLevel:'warning',loader:{'.ttf':'dataurl','.svg':'dataurl','.png':'dataurl','.jpg':'dataurl'}});
const logs=[],log=console.log;console.log=(...args)=>{logs.push(args.join(' '));log(...args)};
try{await import(pathToFileURL(bundle).href)}finally{console.log=log}
const line=logs.find(x=>x.startsWith('ANIDOODLE_VALIDATION '));if(!line)throw Error('Missing Anidoodle validation output');
await writeFile(join(root,'public/licenses/anidoodle/validation.json'),JSON.stringify(JSON.parse(line.slice('ANIDOODLE_VALIDATION '.length)),null,2));
