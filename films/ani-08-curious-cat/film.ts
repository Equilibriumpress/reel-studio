import type {FilmFrame} from '../../studio/film'
import {anidoodleHost,poster} from '../../motion/anidoodle-adapter'
import {makeIllustration} from '../../motion/anidoodle-art'

const host=anidoodleHost();const original=makeIllustration(8,"The Curious Cat",12);let prepared=false
const captions=["Original 1930s-inspired cartoon cat","Elastic limbs and tail, poses on twos","The original cel ink and film-print routines"],titles=["A curious glance","The chase","A quiet moment"]
export async function prepare(){if(!prepared){host.use(original);prepared=true}}
export async function beforeFrame(){if(!prepared)await prepare()}
export function draw({ctx,index,time}:FilmFrame){poster(ctx,8,titles[index],captions[index],"RUBBER HOSE / ORIGINAL ANIDOODLE ENGINE");host.draw(ctx,time*30)}
export function release(){host.release();prepared=false}

