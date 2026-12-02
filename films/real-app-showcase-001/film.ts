import type {FilmFrame} from '../../studio/film'
import {showcase,showcaseNames} from '../../motion/showcase'
import {surface,circle} from '../../motion/core'
let art:HTMLCanvasElement|undefined
export function draw({ctx,index,local}:FilmFrame){art??=surface(360,440,c=>{c.fillStyle='#78988b';c.fillRect(0,0,360,440);circle(c,185,185,112,'#e6be83');c.fillStyle='#344a61';c.fillRect(60,300,240,100)});showcase(ctx,showcaseNames[index],local,art)}
