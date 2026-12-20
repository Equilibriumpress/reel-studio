import type {Project} from './model'
import {styles} from './model'
const base='headline wall|zoom through|vertigo|green screen|phone flip|digital zoom|paper cut|editor UI|orbit|frame break|doodle boil|sticky text|before + after|pull back|depth scatter|comment'.split('|')
export const names=[base,[...base.slice(0,12),'checklist','chart grow','cover story','before + after','comment'],['cover story','chart grow','checklist','orbit','paper cut','frame break','sticky text','doodle boil','phone flip','depth scatter','vertigo','editor UI','green screen','digital zoom','pull back','comment'],'amber|polar|copper|teal|dust|silver|lavender|sepia|jade|midnight|honey|steel|rose|graphite|glacier|ember|linen|moss|plum|daylight'.split('|'),['Every task in one pile','Find the urgent ones','Group related work','Set the order','Start with one task'],['Meet the berry sorter','Check the colour','Measure the size','Route each berry','Review the results'],['Cold brew','Coarse grounds','Add cold water','Steep overnight in the fridge','Filter and serve']]
export const masters:Project[]=names.map((list,i)=>{
 const id='orm-0'+(i+1),title=['16 effects in motion','17 card effects','16 more card effects','20 colour studies','Gridd · Clear the queue','Berribot · Sorting fruit','Cold Brew · Overnight'][i]
 const frames=[714,819,1047,1032,600,750,600][i],start=i===0?45:0,end=[477,544,700,690,600,750,600][i]
 const beats=list.map((label,j)=>({label,frame:start+Math.round(j*(end-start)/list.length)}))
 if(start)beats.unshift({label:'How many effects do you recognise?',frame:0})
 if(i<4)beats.push({label:'Which one would you use?',frame:end},{label:'Comment your favourite',frame:Math.round((end+frames)/2)})
 const summary=i<4?'Independent illustrated interpretation of the showcase format.':'Independent concept film based on a style name, not a reconstruction.'
 return {renderer:'custom' as const,style:styles[0],assets:[],voiceGain:1,musicGain:0,feedback:[],approved:false,id,title,series:'Original Reel Masters',brief:summary,description:summary,rights:'Original vector illustration and synthesized audio',keywords:title,revision:'Illustrated draft 1',thumbnailTime:3.2,library:{group:'orm',section:'lab' as const,episode:i+1,status:'concept' as const,techniques:[i===3?'color-grading':i===6?'video-effects':'animator']},production:{route:'illustrated interpretation',goal:title,risk:'No original footage or narration'},scenes:beats.map(({label,frame},j)=>({id:id+'-'+j,seconds:((beats[j+1]?.frame??frames)-frame)/30,title:label,caption:label,intent:label,shot:label,transition:'cut' as const}))}
})
