import {styles,type Project} from './model'
export const groups=[
 ['Director','director','Sorting by colour|Material and pause|Text rhythm|Shared baseline|Match cuts|Local repair|Two interpretations|Edit in place|Sound anchors'],
 ['Vox','vox-animation','Mixed media|Paper diorama|Still motion'],
 ['Animator','animator','Exploded view|Graph|Minimal geometry|Route sketch|Stick figure'],
 ['Showcase','reference-analyst','R1 · Portrait effects|R2 · Held cards|R3 · Motion cards|R4 · Colour looks'],
 ['Motion Graphics','ui-motion-graphics','Interface states|Kinetic titles'],
 ['VFX','video-effects','Channel split|Moving matte'],
 ['Color Grading','color-grading','Palette comparison'],
 ['Recreation','recreate','Particle assembly'],
 ['Sound Design','sound-design','Beat and accent']
]
export const examples:Project[]=groups.flatMap(([group,skill,list],g)=>list.split('|').map((name,i):Project=>{
 const id='original-lab-'+g+'-'+i,series='Original Examples · '+group
 const source=skill==='director'?'director/references/examples.md':skill==='reference-analyst'?'reference-analyst/references/example-showcase-analysis.md':skill+'/SKILL.md'
 const technique=['Sort dots into rows by colour','Reveal a surface, then pause','Stagger words to the beat','Compare bars from a fixed zero','Cut between landscapes on a shared sun','Repair a missing segment without shifting the rest','Switch from bars to dots for the same values','Change a value inside the control','Align pulses with synthesized accents'][i]
 const brief='Independent Canvas study · '+(g===0?technique:[[],['Hand-drawn highlight and tilted label','Layered landscape with foreground parallax','Slow landscape drift'],['Simulated exploded layers in 2D','Animated bars and connected values','Orbiting geometric marks','Illustrative path, not a geographic route','Procedural walk cycle'],['Illustrated portrait with offset layers','Numbered cards with drawn hands','Rotating card sequence','Four palette changes'],['Animated slider and value','Timed typography'],['Offset colour silhouettes','Circular clipping mask'],['Split-screen palette wipe, not a LUT'],['Deterministic particle convergence'],['Synthesized pulses at 120 BPM']][g][i])+' · '+skill
 return {id,title:name,series,renderer:'custom',brief,description:brief,keywords:group+', '+skill,rights:'Original procedural graphics and synthesized tones',style:styles[g===1?1:g===4?7:0],assets:[],voiceGain:1,musicGain:0,feedback:[],approved:false,revision:'Study 1',thumbnailTime:3.5,library:{group:'original-lab-'+g,section:'lab',episode:i+1,status:'concept',techniques:[skill]},production:{route:'reference study',goal:brief,risk:'Not a replica'},scenes:['Introduce','Transform','Resolve'].map((intent,j)=>({id:id+'-'+j,seconds:4,title:name,caption:'',shot:name,intent,transition:'cut',camera:'hold'})),...{exampleSource:'https://github.com/Atheeb00158U/claude-reel-studio/blob/main/skills/'+source}}
}))
