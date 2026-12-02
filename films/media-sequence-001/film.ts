import type {FilmFrame,FrameRequest} from '../../studio/film'
import {mediaLayer} from '../../motion/video'
import {questionTitle} from '../../motion/photoreal'
const layer=mediaLayer({frames:{pattern:import.meta.env.BASE_URL+'media/media-sequence-001/v1/{frame}.svg',count:30,fps:30},duration:1,source:'Original generated geometric SVG sequence (code, no AI)',license:'Original project fixture'})
export const prepare=()=>layer.prepare()
export const beforeFrame=(r:FrameRequest)=>layer.frame(r.local,r)
export function draw({ctx,local}:FilmFrame){layer.draw(ctx);questionTitle(ctx,['Frame sequence','30 indexed frames'],local)}
export const release=()=>layer.release()
