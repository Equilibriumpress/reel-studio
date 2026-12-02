import type {FilmFrame} from '../../studio/film'
import {realApp,AppSpec,appCamera} from '../../motion/real-app'
const specs:AppSpec[]=[{"kind":"comment","title":"Comments","action":"Tell me more"},{"kind":"dm","title":"Direct message","action":"Thanks for sharing"},{"kind":"cta","title":"Next step","action":"Learn more"},{"kind":"caption-stack","title":"Small steps","subtitle":"Make a difference"},{"kind":"end-card","title":"The end","action":"See the next story"}]
export function draw({ctx,index,local}:FilmFrame){appCamera(ctx,local,[[0,540,960,1.05],[5,540,980,1.05]],()=>realApp(ctx,specs[index],local))}
