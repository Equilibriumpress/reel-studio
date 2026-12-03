import type {FilmFrame} from '../../studio/film'
import {anidoodleHost,poster} from '../../motion/anidoodle-adapter'
import {makeIllustration} from '../../motion/anidoodle-art'

const host=anidoodleHost();const original=makeIllustration(4,"A Little Story About Happiness",12);let prepared=false
const captions=["An original miniature story","The same character in a new pose","A tiny moment of satisfaction"],titles=["A small beginning","Care and attention","Something grows"]
export async function prepare(){if(!prepared){host.use(original);prepared=true}}
export async function beforeFrame(){if(!prepared)await prepare()}
export function draw({ctx,index,time}:FilmFrame){poster(ctx,4,titles[index],captions[index],"STORYBOOK PENCIL + WATERCOLOUR / ORIGINAL ANIDOODLE ENGINE");host.draw(ctx,time*30)}
export function release(){host.release();prepared=false}

