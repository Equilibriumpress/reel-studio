import type {FrameRequest,FilmFrame} from '../../studio/film'
import {createMapRoute,greatCircle} from '../../motion/maplibre'
const from={name:'Amsterdam Schiphol',lon:4.7639,lat:52.3086},to={name:'New York JFK',lon:-73.7781,lat:40.6413}
const map=createMapRoute({from,to,route:greatCircle([from.lon,from.lat],[to.lon,to.lat],160),mode:'fly',style:'dark',duration:12,title:'Across the Atlantic',attribution:'© OpenStreetMap contributors · OpenFreeMap',provenance:'Airport reference coordinates · great circle (illustrative)'})
export const prepare=()=>map.prepare()
export const beforeFrame=(r:FrameRequest)=>map.frame(r.local,r)
export const draw=({ctx}:FilmFrame)=>map.draw(ctx)
export const release=()=>map.release()
