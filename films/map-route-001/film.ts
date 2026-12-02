import type {FilmFrame,FrameRequest} from '../../studio/film'
import {createMapRoute,RouteSpec} from '../../motion/maplibre-compat'
import data from './route.json'
const map=createMapRoute(data as RouteSpec)
export const prepare=()=>map.prepare()
export const beforeFrame=(r:FrameRequest)=>map.frame(r.local,r)
export const draw=({ctx}:FilmFrame)=>map.draw(ctx)
export const release=()=>map.release()
