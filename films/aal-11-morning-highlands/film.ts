import type {FilmFrame} from '../../studio/film'
import {createVolume} from '../../motion/aal-volume'
import {title} from '../../motion/aal-common'
import {cinemaScore} from '../../motion/cinema-score'
let state:ReturnType<typeof createVolume>|undefined
export async function prepare(){state??=createVolume()}
export async function beforeFrame(){if(!state)await prepare()}
export function release(){state?.dispose();state=undefined}
export function draw({ctx,index,time,local}:FilmFrame){if(!state)throw Error('Volume not prepared');state.draw(ctx,time);title(ctx,11,['Morning in the Highlands','Across the valley','Light through mist'][index],['An original Highland-inspired landscape','Fog density integrated along the viewing ray','Procedural terrain · not a real location'][index],local)}
export function audio(ctx:OfflineAudioContext){cinemaScore(ctx,[5,5,5],[65.41,98,130.81,196],.12)}
