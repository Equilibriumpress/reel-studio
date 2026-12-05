import type {FilmFrame,FrameRequest} from '../../studio/film'
import {anidoodleHost,poster} from '../../motion/anidoodle-adapter'
import {gallery} from '../../motion/anidoodle-gallery'
import type {Film} from '../../.anidoodle-generated/engine/src/canvas-core/film'
const host=anidoodleHost();let index=-1,film:Film|undefined
async function select(i:number){if(index===i&&film)return;const next=await gallery[i].load();if(!next)throw Error('Missing original style '+gallery[i].id);host.use(next);film=next;index=i}
export async function prepare(){if(index<0)await select(0)}
export async function beforeFrame(r:FrameRequest){await select(r.index);if(r.mode==='preview'&&r.index+1<gallery.length){void gallery[r.index+1].load().catch(()=>{})}}
export function draw({ctx,local,index}:FilmFrame){if(!film)throw Error('Gallery not prepared');const item=gallery[index];poster(ctx,12,item.name,'Original drawing film · '+String(index+1)+' / 32','ORIGINAL STYLE / '+item.id.toUpperCase());host.draw(ctx,Math.min(film.meta.durationFrames-1,(local/3.6)*film.meta.durationFrames))}
export function release(){host.release();index=-1;film=undefined}
