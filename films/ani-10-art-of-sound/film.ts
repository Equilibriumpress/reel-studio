import type {FilmFrame} from '../../studio/film'
import {anidoodleHost,poster,schedulePCM} from '../../motion/anidoodle-adapter'
import {makeIllustration} from '../../motion/anidoodle-art'
import {soundScore} from '../../motion/anidoodle-score'
const host=anidoodleHost();const original=makeIllustration(10,"The Art of Sound",15);let prepared=false
const captions=["An original composed melody","Harmony and arrangement","Original sound design and master"],titles=["Melody","Harmony","Texture"]
export async function prepare(){if(!prepared){host.use(original);prepared=true}}
export async function beforeFrame(){if(!prepared)await prepare()}
export function draw({ctx,index,time}:FilmFrame){poster(ctx,10,titles[index],captions[index],"MUSIC CINEMA / ORIGINAL ANIDOODLE ENGINE");host.draw(ctx,time*30)}
export function release(){host.release();prepared=false}
export function audio(ctx:OfflineAudioContext){schedulePCM(ctx,soundScore()(ctx.sampleRate),15)}
