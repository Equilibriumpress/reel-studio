import type {Plan} from '../dutch-tile-v1.1/timing'
export function retime(plan:Plan){
 for(const [phase,start,end] of [['outline',30,390],['wash',390,780],['detail',780,1140]] as const){
 const ops=plan.ops.filter(o=>phase==='detail'?['detail','ornament'].includes(o.mark.phase):o.mark.phase===phase)
 if(!ops.length||ops.length>end-start)throw Error('Invalid tile phase '+phase)
 const first=ops[0].from,total=ops[ops.length-1].to-first;let cursor:number=start
 ops.forEach((op,i)=>{const target=start+i+1+Math.round((op.to-first)/total*(end-start-ops.length));op.from=cursor;op.to=target;cursor=target})
 }
 plan.blank=30;plan.frames=1650;plan.hold=510
}