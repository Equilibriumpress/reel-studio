import type {FilmFrame} from '../../studio/film'
import {anidoodleHost,poster} from '../../motion/anidoodle-adapter'
import {makeIllustration} from '../../motion/anidoodle-art'

const host=anidoodleHost();const original=makeIllustration(1,"A Morning in Tuscany",12);let prepared=false
const captions=["Pigment settles on cold-press paper","A closer view of a painted farmhouse","Original Tuscan-inspired landscape"],titles=["Morning light","The farmhouse","Cypress hills"]
export async function prepare(){if(!prepared){host.use(original);prepared=true}}
export async function beforeFrame(){if(!prepared)await prepare()}
export function draw({ctx,index,time}:FilmFrame){poster(ctx,1,titles[index],captions[index],"PENCIL & WATERCOLOUR / ORIGINAL ANIDOODLE ENGINE");host.draw(ctx,time*30)}
export function release(){host.release();prepared=false}

