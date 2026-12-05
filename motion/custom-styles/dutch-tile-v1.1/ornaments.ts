import type {P} from '../../../.anidoodle-generated/engine/src/canvas-core/core'
import type {Design} from './brushes'
export type Ornament='scroll'|'oxhead'|'tulip'|'none'
export function ornaments(d:Design,kind:Ornament='scroll'){if(kind==='none')return
 for(const [x,y,sx,sy] of [[37,37,1,1],[763,37,-1,1],[37,763,1,-1],[763,763,-1,-1]]){const add=(p:P[],width=3)=>d.ornament(p.map(([u,v])=>[x+sx*u,y+sy*v]),{width,pressure:[.3,1,.8,.2]})
 if(kind==='scroll'){add([[0,62],[12,35],[35,12],[62,0]],4);add([[4,38],[10,14],[30,4],[38,16],[22,27],[14,20]],3);add([[23,54],[41,47],[51,27],[48,17]],2.5)}
 if(kind==='oxhead'){add([[2,57],[16,39],[25,24],[38,16],[56,3]],4);add([[14,39],[3,24],[10,11],[24,12],[34,23]],3);add([[39,14],[24,3],[11,10],[12,24],[23,34]],3);add([[26,42],[39,39],[43,26]],2)}
 if(kind==='tulip'){add([[2,62],[15,45],[35,31],[60,4]],3);add([[32,33],[16,26],[14,12],[29,20],[32,33]],4);add([[33,32],[50,29],[60,15],[44,18],[33,32]],4);add([[60,4],[48,9],[39,0],[44,18],[60,4]],3)}
 }}
