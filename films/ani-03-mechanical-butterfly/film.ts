import type {FilmFrame} from '../../studio/film'
import type {Film} from '../../.anidoodle-generated/engine/src/canvas-core/film'
import {anidoodleHost,poster,schedulePCM} from '../../motion/anidoodle-adapter'
const host=anidoodleHost();let original:Film|undefined
export async function prepare(){original??=(await import('../../.anidoodle-generated/engine/src/canvas-core/mechanicalLepidoptera')).mechanicalLepidoptera;host.use(original)}
export async function beforeFrame(){if(!original)await prepare()}
export function draw({ctx,time}:FilmFrame){if(!original)throw Error('Original film missing');poster(ctx,3,'The Mechanical Butterfly','Mechanical Lepidoptera · original 60-second film','ORIGINAL FILM / ALEX GREENSHPUN · APACHE-2.0');host.draw(ctx,time*original.meta.fps)}
export function audio(ctx:OfflineAudioContext){if(!original?.audio)throw Error('Original score missing');schedulePCM(ctx,original.audio(ctx.sampleRate),60)}
export function release(){host.release();original=undefined}
