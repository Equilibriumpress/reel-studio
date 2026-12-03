import type {FilmFrame} from '../../studio/film'
import {anidoodleHost,poster} from '../../motion/anidoodle-adapter'
import {makeIllustration} from '../../motion/anidoodle-art'

const host=anidoodleHost();const original=makeIllustration(7,"The Art of the Bicycle",12);let prepared=false
const captions=["Compass-drawn wheels and ruling pen","A schematic dimension line","Crank and chain transmit motion"],titles=["Two wheels and a frame","The wheelbase","The chain drive"]
export async function prepare(){if(!prepared){host.use(original);prepared=true}}
export async function beforeFrame(){if(!prepared)await prepare()}
export function draw({ctx,index,time}:FilmFrame){poster(ctx,7,titles[index],captions[index],"CYANOTYPE BLUEPRINT / ORIGINAL ANIDOODLE ENGINE");host.draw(ctx,time*30)}
export function release(){host.release();prepared=false}

