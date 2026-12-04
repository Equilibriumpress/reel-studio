import {STYLES} from '../.anidoodle-generated/engine/src/canvas-core/music/tables'
import {musicBoxJoy,minorPianoMelancholy,cinematicAwe,chiptunePlayful,lofiNostalgic} from '../.anidoodle-generated/engine/src/canvas-core/music/pieces/samplers'
import {renderPiece} from '../.anidoodle-generated/engine/src/canvas-core/music/render'
import {composePiece,type Material} from '../.anidoodle-generated/engine/src/canvas-core/music/compose'
export const styles=Object.values(STYLES)
export const samples=[{name:'Music box · joy',style:'musicBox',piece:musicBoxJoy},{name:'Piano · melancholy',style:'nocturne',piece:minorPianoMelancholy},{name:'Cinematic · awe',style:'cinematic',piece:cinematicAwe},{name:'Chiptune · playful',style:'chiptune',piece:chiptunePlayful},{name:'Lo-fi · nostalgic',style:'lofi',piece:lofiNostalgic}]
export function renderSample(i:number,sr=44100){return renderPiece(samples[i].piece(),sr)}
export function renderMaterial(json:string,sr=44100){const m=JSON.parse(json) as Material;if(!m.sections?.length||m.sections.reduce((n,s)=>n+s.bars*(s.repeat||1),0)>32||m.bpm<45||m.bpm>180)throw Error('Use an authored score with at most 32 bars and tempo 45–180 BPM.');return renderPiece(composePiece(m),sr)}
