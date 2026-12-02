import type {FilmFrame} from '../../studio/film'
import {createMinimalStory} from '../../motion/minimal-story.js'
import spec from '../../skills/animator/modes/minimal-graphics/examples/idea-goes-viral.json'
let engine:ReturnType<typeof createMinimalStory>|undefined
export async function prepare(){engine??=createMinimalStory({...spec,duration:12,speed:.65,subtitle:'An illustrative branching model',takeaway:'Each person tells three more'})}
export function draw({ctx,time}:FilmFrame){if(!engine)throw Error('Network not prepared');engine.draw(ctx,time)}
export function release(){engine?.dispose();engine=undefined}
