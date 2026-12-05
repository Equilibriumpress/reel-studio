import type {Mark,Phase} from './brushes'
export const PHASES:Phase[]=['outline','wash','detail','ornament']
export type Timing={blank?:number,hold?:number,minFrames?:number,weights?:Partial<Record<Phase,number>>}
export type Op={mark:Mark,from:number,to:number}
const defaults={outline:.31,wash:.27,detail:.32,ornament:.10}
export function schedule(marks:Mark[],frames:number,opt:Timing={}){
 const blank=opt.blank??15,hold=opt.hold??90,min=opt.minFrames??2
 if(![frames,blank,hold,min].every(Number.isSafeInteger)||frames<300||blank<0||hold<1||min<1||blank+hold>=frames||!marks.length)throw Error('Invalid painting duration')
 if(marks.some(m=>!PHASES.includes(m.phase)||!Number.isFinite(m.length)||m.length<=0))throw Error('Invalid marks')
 const span=frames-blank-hold;if(marks.length*min>span)throw Error('Too many marks for duration: lengthen film or cluster hatching')
 const active=PHASES.map(phase=>({phase,marks:marks.filter(m=>m.phase===phase),weight:opt.weights?.[phase]??defaults[phase]})).filter(g=>g.marks.length)
 if(active.some(g=>!Number.isFinite(g.weight)||g.weight<=0))throw Error('Invalid phase weights')
 const weight=active.reduce((n,g)=>n+g.weight,0),extra=span-marks.length*min;let cursor=blank,used=0;const ops:Op[]=[]
 for(const [i,g] of active.entries()){const next=i===active.length-1?extra:used+Math.floor(extra*g.weight/weight),budget=next-used;used=next
 const weights=g.marks.map(m=>Math.max(18,Math.sqrt(m.length)*8)*(m.brush==='area'?1.5:1)),total=weights.reduce((a,b)=>a+b,0);let q=0,allocated=0
 for(const [j,m] of g.marks.entries()){q+=weights[j];const target=j===g.marks.length-1?budget:Math.floor(q/total*budget),duration=min+target-allocated;allocated=target;ops.push({mark:m,from:cursor,to:cursor+duration});cursor+=duration}
 }
 if(cursor!==frames-hold||ops.some((o,i)=>o.to<=o.from||(i>0&&o.from!==ops[i-1].to)))throw Error('Painting schedule is not contiguous')
 return {ops,blank,hold,frames}
}
export type Plan=ReturnType<typeof schedule>
