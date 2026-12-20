import {direct} from '../../motion/custom-styles/dutch-tile-v1.2/TileSceneDirector'
import {retime} from '../../motion/custom-styles/dutch-tile-v1.2/PersistentPaintingState'
import {makeTileFilm} from '../../motion/custom-styles/dutch-tile-v1.1/film'
import {nativeAnidoodle} from '../../motion/anidoodle-native'
import {windmillMarks} from './art'
export const tileSpec={title:'The Dutch Windmill',seed:1762,marks:windmillMarks,seconds:45,ceramic:'aged' as const}
import {renderTile} from './engine'
export const {film,plan}=makeTileFilm(tileSpec)
retime(plan)
film.meta.holds=[[1140,1200,'Finished tile']]
film.meta.poster=1470
direct(film,[{"title":"Blank Canvas","id":"blank","seconds":1,"caption":""},{"title":"The Drawing","id":"drawing","seconds":10,"caption":""},{"title":"The Painting","id":"painting","seconds":13,"caption":""},{"title":"The Details","id":"details","seconds":12,"caption":""},{"title":"The Masterpiece","id":"finished","seconds":4,"caption":""},{"title":"The Living Tile","id":"living","seconds":15,"caption":""}],(c,f,e)=>{
 const z=1.13+.045*Math.sin(Math.PI*Math.min(f,1140)/1140)**2
 c.save();c.translate(540,910);c.scale(z,z);c.translate(-540,-910)
 renderTile(c,e,f,plan,1762,'aged');c.restore()
})
const host=nativeAnidoodle(film)
export const prepare=host.prepare,beforeFrame=host.beforeFrame,draw=host.draw,release=host.release,createPreview=host.createPreview
