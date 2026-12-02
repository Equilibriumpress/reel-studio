import type {FilmFrame} from '../../studio/film'
import {realApp,AppSpec,appCamera} from '../../motion/real-app'
const specs:AppSpec[]=[{"kind":"google-search","title":"Search","query":"best walking routes","subtitle":"Illustrative search results"},{"kind":"google-sheets","title":"Trip budget","rows":[["Month","Savings"],["Jan","240"],["Feb","300"],["Mar","420"],["Apr","560"]]},{"kind":"google-forms","title":"Trip details"},{"kind":"google-calendar","title":"Trip planning"},{"kind":"chrome-pdf","title":"Travel plan"}]
export function draw({ctx,index,local}:FilmFrame){appCamera(ctx,local,[[0,540,960,1.05],[5,540,980,1.05]],()=>realApp(ctx,specs[index],local))}
