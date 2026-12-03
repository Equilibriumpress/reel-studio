import type {FilmFrame} from '../../studio/film'
import {anidoodleHost,poster} from '../../motion/anidoodle-adapter'
import {makeIllustration} from '../../motion/anidoodle-art'

const host=anidoodleHost();const original=makeIllustration(2,"The Japanese Garden",12);let prepared=false
const captions=["Washi paper and hand-carved contours","Pigment blocks and bokashi gradation","A small movement in the water"],titles=["The garden","A wooden bridge","Ripples"]
export async function prepare(){if(!prepared){host.use(original);prepared=true}}
export async function beforeFrame(){if(!prepared)await prepare()}
export function draw({ctx,index,time}:FilmFrame){poster(ctx,2,titles[index],captions[index],"UKIYO-E COLOUR WOODBLOCK / ORIGINAL ANIDOODLE ENGINE");host.draw(ctx,time*30)}
export function release(){host.release();prepared=false}

