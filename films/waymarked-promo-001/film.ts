import type {FilmFrame} from '../../studio/film'
import {promotion} from '../../motion/app-promotions'
export function draw({ctx,index,local}:FilmFrame){promotion(ctx,'trail',index,local)}
