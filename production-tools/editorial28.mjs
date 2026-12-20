import {readFile,mkdir,writeFile} from 'node:fs/promises'
const rows=JSON.parse(await readFile('studio/editorial28.json','utf8'))
const dir='public/media/editorial28'
await mkdir(dir,{recursive:true})
const terms={4:'Apollo 11 launch Saturn V',9:'Earthrise Apollo 8',10:'Aldrin moon surface Apollo 11',11:'Blue Marble Apollo 17',18:'Apollo 11 footprint',19:'Earth Apollo 11',20:'Mars globe',23:'Jupiter Voyager',24:'Neptune Voyager',25:'Saturn rings',26:'spiral galaxy'}
const queue=rows.map((r,i)=>[i,r[4]]).filter(x=>x[1])
const get=async url=>{const r=await fetch(url,{signal:AbortSignal.timeout(14000)});if(!r.ok)throw Error(r.status+' '+url);return r}
async function worker(){while(queue.length){
 const [i,id]=queue.shift()
 try{
 const results=await (await get('https://images-api.nasa.gov/search?media_type=image&q='+encodeURIComponent(terms[i]))).json()
 const items=results.collection.items
 const candidates=items.filter(x=>{const d=x.data[0];const match={4:/apollo 11.*(lift|launch)|saturn v.*apollo 11/i,9:/earthrise/i,10:/aldrin/i,11:/blue marble|earth/i,18:/footprint|bootprint/i,19:/earth/i,20:/mars/i,23:/jupiter/i,24:/neptune/i,25:/saturn/i,26:/spiral galaxy/i}
 return match[i].test(d.title+' '+d.description)&& !/copyright|all rights reserved|Getty|Alamy|AFP|Reuters/i.test([d.description,d.photographer].join(' '))&&/NASA|JPL|GSFC|JSC|KSC|ARC|HQ/i.test(d.center+' '+d.photographer+' '+d.description)})
 candidates.sort((a,b)=>Number(b.data[0].nasa_id===id)-Number(a.data[0].nasa_id===id))
 let saved=false
 for(const x of candidates.slice(0,3)){
 const d=x.data[0],key=encodeURIComponent(d.nasa_id)
 for(const size of ['large','medium'])try{
 const url='https://images-assets.nasa.gov/image/'+key+'/'+key+'~'+size+'.jpg'
 const bytes=Buffer.from(await (await get(url)).arrayBuffer())
 if(bytes.length<8000||bytes[0]!==255||bytes[1]!==216)continue
 await writeFile(dir+'/'+i+'.jpg',bytes)
 await writeFile(dir+'/'+i+'.json',JSON.stringify({title:d.title,credit:d.photographer||d.center||'NASA',source:'https://images.nasa.gov/details/'+key,url,description:d.description}))
 console.log('Editorial',i,d.nasa_id,d.title);saved=true;break
 }catch{}
 if(saved)break
 }
 if(!saved)throw Error('No usable image')
 }catch(e){console.warn('Missing editorial media',i,e.message)}
}}
await Promise.all([worker(),worker(),worker()])
