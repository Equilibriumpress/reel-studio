// Original upstream cat and an authored turntable drawing score. No upstream files modified.
import {catScore,lessonCat} from '../.anidoodle-generated/engine/src/canvas-core/lessonCat'
import {lessonCatSheet} from '../.anidoodle-generated/engine/src/canvas-core/lessonCatSheet'
import {ScoreBuilder} from '../.anidoodle-generated/engine/src/canvas-core/drawingScore'
import {stroke} from '../.anidoodle-generated/engine/src/canvas-core/drawingMarks'
import {lessonFilm,lessonSheet} from '../.anidoodle-generated/engine/src/canvas-core/lesson'
import type {P} from '../.anidoodle-generated/engine/src/canvas-core/core'
const ink='#29496a',light='#6685a1',dark='#20334c'
const oval=(x:number,y:number,rx:number,ry:number,n=96):P[]=>Array.from({length:n+1},(_,i)=>[x+rx*Math.cos(i/n*Math.PI*2),y+ry*Math.sin(i/n*Math.PI*2)])
export function turntableScore(){
 const b=new ScoreBuilder({id:'turntable',title:'How to draw a turntable',medium:'Blue ballpoint on cream paper',W:1080,H:1080,paper:'#f2ead8'})
 b.layer('line',0).layer('tone',1).layer('guide',null);b.part('deck','Plinth').part('record','Record',['deck']).part('arm','Tonearm',['deck']).part('details','Details',['record','arm'])
 const mark=(id:string,part:string,p:P[],col=ink,w=2,layer='line')=>b.add(id,part,layer,layer==='guide'?'guide':'line',stroke(p,{w,col,a:.84}))
 b.step('s1','placement',{title:'Place the deck',caption:'Find the wide rectangle and keep its centre below the halfway point.',look:'The deck is about twice as wide as it is high in this oblique view.',how:'Draw the axis and corner guides lightly.',mistake:'Making the rear and front edges diverge.'})
 mark('axis','deck',[[140,650],[935,650]],light,1.3,'guide');mark('diag','deck',[[230,380],[850,850]],light,1.3,'guide')
 b.step('s2','shapes',{title:'Build a solid plinth',caption:'Connect the four corners, then drop the front and side edges.',look:'Parallel edges define the same oblique plane.',how:'Use long strokes and check the matching angles.',mistake:'Drawing the front face without the side thickness.'})
 mark('top','deck',[[110,675],[285,360],[970,360],[795,675],[110,675]],ink,3);mark('front','deck',[[110,675],[110,759],[795,759],[795,675]],ink,3);mark('side','deck',[[795,759],[970,444],[970,360]],ink,3)
 b.erase('guides','deck','guide',[[90,650],[990,650]],{width:45,ghost:.08});b.erase('guides2','deck','guide',[[230,380],[850,850]],{width:45,ghost:.08})
 b.step('s3','construction',{title:'Set the platter ellipse',caption:'The record is a circle seen obliquely. Keep all groove ellipses concentric.',look:'The horizontal radius is almost twice the vertical radius.',how:'Trace around the ellipse with a relaxed wrist.',mistake:'Using a round label on an elliptical record.'})
 mark('platter','record',oval(477,516,254,131),ink,3);mark('rim','record',oval(477,528,254,131),ink,2.4);mark('record','record',oval(477,511,238,120),dark,2.6);mark('label','record',oval(477,511,74,37),ink,2);mark('spindle','record',oval(477,511,7,4),dark,2.5)
 b.step('s4','values',{title:'Shade the vinyl',caption:'Build tone with tightly spaced grooves and the same ellipse on each pass.',look:'The label stays lighter than the playing surface.',how:'Keep the lines thin and slightly varied in pressure.',mistake:'Filling the entire record with solid blue.'})
 for(let i=0;i<34;i++)mark('groove'+i,'record',oval(477,511,82+i*4.4,41+i*2.15),i%4?light:ink,i%4?.9:1.6,'tone')
 for(let i=0;i<27;i++)mark('hatch'+i,'deck',[[122+i*24,690],[111+i*24,751]],light,1.2,'tone')
 b.step('s5','construction',{title:'Draw the tonearm',caption:'Start at the pivot, follow the arm and finish with the small cartridge.',look:'The cartridge sits above the outer playing grooves.',how:'Draw two nearby contours for the metal tube.',mistake:'Attaching the tonearm to the moving platter.'})
 mark('pivot','arm',oval(820,410,39,20),ink,2.5);mark('armA','arm',[[810,410],[797,457],[733,533],[671,566]],ink,3);mark('armB','arm',[[826,414],[813,463],[746,542],[685,575]],ink,3);mark('cart','arm',[[671,566],[690,579],[665,602],[643,589],[671,566]],dark,2.7);mark('stylus','arm',[[665,602],[662,610]],dark,2.3)
 b.step('s6','edges',{title:'Add controls and materials',caption:'A few knobs, a switch and wood grain distinguish the surfaces.',look:'Small details follow the deck perspective.',how:'Use fine hatching along the side and short broken grain strokes.',mistake:'Giving every surface equal detail.'})
 for(let i=0;i<3;i++){mark('knob'+i,'details',oval(760-i*49,643,13,7,32),ink,2);mark('knobLow'+i,'details',oval(760-i*49,647,13,7,32),light,1)}
 for(let i=0;i<12;i++)mark('wood'+i,'details',[[139,700+i*4],[320+i*8,701+i*4],[510+i*5,700+i*4],[780,701+i*4]],light,.8,'tone')
 b.step('s7','accents',{title:'Finish the shadows',caption:'Strengthen the needle, platter rim and contact shadow. Leave highlights unmarked.',look:'Dark accents anchor the machine without outlining every edge.',how:'Add a second stroke only where two surfaces meet.',mistake:'Overworking the blank paper highlights.'})
 mark('contact','details',[[123,762],[795,762],[970,448]],dark,4);mark('rimAccent','details',oval(477,531,254,131).slice(0,49),dark,2.4);mark('needleAccent','details',[[643,589],[665,602],[662,610]],dark,2.7)
 return b.build()
}
const turntable=lessonFilm(turntableScore)
export const lessons=[{id:'cat',name:'How to draw a cat',origin:'Original Anidoodle lesson',score:catScore,film:lessonCat,sheet:lessonCatSheet,final:lessonCat.final},{id:'turntable',name:'How to draw a turntable',origin:'Original ReelCraft lesson · Anidoodle score',score:turntableScore,film:turntable,sheet:lessonSheet(turntableScore,{cols:3}),final:turntable.final}]
