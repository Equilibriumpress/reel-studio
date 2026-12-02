import type {FilmFrame} from '../../studio/film'
import {createCharacterStory} from '../../motion/character-story.js'
import spec from '../../skills/animator/modes/stick-figure/examples/procrastination.json'
let engine:ReturnType<typeof createCharacterStory>|undefined
export async function prepare(){engine??=createCharacterStory({...spec,duration:9,answerAt:4.7,answer:'Avoiding discomfort can feel better in the moment.',beats:spec.beats.map(b=>({...b,at:b.at*1.35,for:b.for*1.35}))})}
export function draw({ctx,time}:FilmFrame){if(!engine)throw Error('Character story not prepared');engine.draw(ctx,time)}
export function release(){engine?.dispose();engine=undefined}
