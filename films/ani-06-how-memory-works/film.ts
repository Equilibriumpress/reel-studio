import type {FilmFrame} from '../../studio/film'
import {anidoodleHost,poster} from '../../motion/anidoodle-adapter'
import {makeIllustration} from '../../motion/anidoodle-art'

const host=anidoodleHost();const original=makeIllustration(6,"How Memory Works",12);let prepared=false
const captions=["A simplified model of memory","Retrieval depends on cues and context","Remembering is not a literal replay"],titles=["Encode · store · recall","A cue brings information back","Remembering is reconstructive"]
export async function prepare(){if(!prepared){host.use(original);prepared=true}}
export async function beforeFrame(){if(!prepared)await prepare()}
export function draw({ctx,index,time}:FilmFrame){poster(ctx,6,titles[index],captions[index],"CHALKBOARD / ORIGINAL ANIDOODLE ENGINE");host.draw(ctx,time*30)}
export function release(){host.release();prepared=false}

