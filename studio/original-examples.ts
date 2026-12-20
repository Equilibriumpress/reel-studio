import scripts from './editorial28.json'
import {styles,type Project} from './model'
export const groups=[
 ['Director','director','Sorting by colour|Material and pause|Text rhythm|Shared baseline|Match cuts|Local repair|Two interpretations|Edit in place|Sound anchors'],
 ['Vox','vox-animation','Mixed media|Paper diorama|Still motion'],
 ['Animator','animator','Exploded view|Graph|Minimal geometry|Amsterdam to Lisbon|Stick figure'],
 ['Showcase','reference-analyst','R1 · Portrait effects|R2 · Card layers|R3 · Composite effects|R4 · Colour looks'],
 ['Motion Graphics','ui-motion-graphics','Interface states|Kinetic titles'],
 ['VFX','video-effects','Shape glitch|Moving matte'],
 ['Color Grading','color-grading','Palette comparison'],
 ['Recreation','recreate','Particle assembly'],
 ['Sound Design','sound-design','Beat and accent']
]
export const examples:Project[]=groups.flatMap(([group,skill,list],g)=>list.split('|').map((name,i):Project=>{
 const id='original-lab-'+g+'-'+i,series='Original Examples · '+group
 const source=skill==='director'?'director/references/examples.md':skill==='reference-analyst'?'reference-analyst/references/example-showcase-analysis.md':skill+'/SKILL.md'
 const technique=['Sort dots into rows by colour','Reveal a surface, then pause','Stagger words to the beat','Compare bars from a fixed zero','Progressive launch photograph crops','Repair a missing segment without shifting the rest','Switch from bars to dots for the same values','Change a value inside the control','Align pulses with synthesized accents'][i]
 const native=true
 const media=['0-4','1-0','1-1','1-2','3-3','5-0','5-1','6-0','3-1','3-2','7-0'].includes(g+'-'+i)
 const length=[[10,14,9,12,16,10,14,9,12],[13,16,14],[18,10,15,20,12],[12,12,12,16],[12,10.5],[12,9],[10],[12],[16]][g][i]
 const ix=[0,9,12,17,21,23,25,26,27][g]+i,script=scripts[ix],cuts=[[.24,.46,.30],[.32,.36,.32],[.27,.39,.34]][ix%3],frames=Math.round(length*30),first=Math.round(frames*cuts[0]),second=Math.round(frames*cuts[1])
 const brief=(native?'Editorial cut · ':'Canvas sketch v1 · ')+(g===0?technique:[[],['Hand-drawn highlight and tilted label','Layered landscape with foreground parallax','Slow landscape drift'],['Five-part Three.js assembly','Animated bars and connected values','Orbiting geometric marks','MapLibre great-circle flight illustration','Six sequential stick poses'],['Four treatments of an illustrated portrait','Four cutout and depth techniques','Orbit and composite techniques','Source plus three LUTs'],['Three selectable looks','Timed typography'],['Seeded block transition','Circular clipping mask'],['3D LUT comparison wipe'],['Source-derived particle assembly'],['Synthesized pulses at 120 BPM']][g][i])+' · '+skill
 return {id,title:script[0],series,renderer:'custom',brief,description:script.slice(1,4).join(' ')+' · '+brief,keywords:group+', '+skill,rights:media?'NASA archive selection · see media metadata for contributor and usage review':g===2&&i===3?'OpenFreeMap · OpenMapTiles · © OpenStreetMap contributors':'Original graphics and synthesized tones',style:styles[g===1?1:g===4?7:0],assets:[],voiceGain:1,musicGain:0,feedback:[],approved:false,revision:'Editorial 3',thumbnailTime:length*.38,library:{group:'original-lab-'+g,section:'lab',episode:i+1,status:'concept',techniques:[skill]},production:{route:'reference study',goal:brief,risk:'Not a replica'},scenes:script.slice(1,4).map((intent,j)=>({id:id+'-'+j,seconds:[first,second,frames-first-second][j]/30,title:intent,caption:intent,shot:name,intent,transition:'cut',camera:'hold'})),...{editorialIndex:ix,exampleSource:'https://github.com/Atheeb00158U/claude-reel-studio/blob/main/skills/'+source}}
}))
