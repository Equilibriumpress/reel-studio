import type {FilmFrame} from '../../studio/film'
import {anidoodleHost,poster} from '../../motion/anidoodle-adapter'
import {makeIllustration} from '../../motion/anidoodle-art'

const host=anidoodleHost();const original=makeIllustration(9,"A Walk Through Amsterdam",12);let prepared=false
const captions=["A canal-inspired sketch","Ink nibs and translucent washes","Original illustration, not a mapped street"],titles=["Canal houses","Gables and windows","Passing the water"]
export async function prepare(){if(!prepared){host.use(original);prepared=true}}
export async function beforeFrame(){if(!prepared)await prepare()}
export function draw({ctx,index,time}:FilmFrame){poster(ctx,9,titles[index],captions[index],"INK & LINE-WASH / ORIGINAL ANIDOODLE ENGINE");host.draw(ctx,time*30)}
export function release(){host.release();prepared=false}

