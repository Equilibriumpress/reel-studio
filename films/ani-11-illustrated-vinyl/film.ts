import type {FilmFrame} from '../../studio/film'
import {anidoodleHost,poster} from '../../motion/anidoodle-adapter'
import {makeIllustration} from '../../motion/anidoodle-art'

const host=anidoodleHost();const original=makeIllustration(11,"An Illustrated History of Vinyl",12);let prepared=false
const captions=["Early disc recording","Columbia introduces the vinyl LP","RCA introduces the 45 rpm single"],titles=["1887 · disc recording","1948 · vinyl LP","1949 · 45 rpm single"]
export async function prepare(){if(!prepared){host.use(original);prepared=true}}
export async function beforeFrame(){if(!prepared)await prepare()}
export function draw({ctx,index,time}:FilmFrame){poster(ctx,11,titles[index],captions[index],"ARCHIVAL SCRAPBOOK / ORIGINAL ANIDOODLE ENGINE");host.draw(ctx,time*30)}
export function release(){host.release();prepared=false}

