// Build-time acquisition only. The existing viewer uses same-origin static media.
import {mkdir,readFile,writeFile,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const file=new URL('../public/media/aal-02/flower.mp4',import.meta.url);
const expected='bd91051dc5b10dc351ea06e5430dd335fb1ffb14';
const verify=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')===expected;
try {const cached=await readFile(file);if(verify(cached)){console.log('AAL02: verified cached CC0 clip');process.exit(0)}}catch{}
try{await rm(file,{force:true});const r=await fetch('https://raw.githubusercontent.com/mdn/interactive-examples/13024db581b08fae11a0ca229497198b9b0534e7/live-examples/media/cc0-videos/flower.mp4',{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('HTTP '+r.status);const data=Buffer.from(await r.arrayBuffer());if(!verify(data))throw Error('Git blob hash mismatch');await mkdir(new URL('../public/media/aal-02/',import.meta.url),{recursive:true});await writeFile(file,data);console.log('AAL02: CC0 source verified '+expected)}catch(e){console.warn('AAL02 source unavailable; project will report missing footage, other films still build: '+e.message)}
