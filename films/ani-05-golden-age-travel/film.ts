import type {FilmFrame} from '../../studio/film'
import {anidoodleHost,poster} from '../../motion/anidoodle-adapter'
import {makeIllustration} from '../../motion/anidoodle-art'

const host=anidoodleHost();const original=makeIllustration(5,"The Golden Age of Travel",12);let prepared=false
const captions=["A fictional vintage travel illustration","Dry-brush texture and colour planes","A hand-drawn coastal town"],titles=["By rail","By air","A destination"]
export async function prepare(){if(!prepared){host.use(original);prepared=true}}
export async function beforeFrame(){if(!prepared)await prepare()}
export function draw({ctx,index,time}:FilmFrame){poster(ctx,5,titles[index],captions[index],"MID-CENTURY GOUACHE / ORIGINAL ANIDOODLE ENGINE");host.draw(ctx,time*30)}
export function release(){host.release();prepared=false}

