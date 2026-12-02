import type {FilmFrame} from '../../studio/film'
import {realApp,AppSpec,appCamera} from '../../motion/real-app'
const specs:AppSpec[]=[{"kind":"whatsapp","title":"Weekend plans","messages":[{"who":"Alex","text":"Train at nine?","at":0.4},{"who":"Sam","text":"See you there.","at":1.4,"out":true}]},{"kind":"ios-calendar","title":"Calendar","year":2026},{"kind":"ios-notification","title":"Notifications","subtitle":"Your trip is tomorrow"},{"kind":"messages","title":"Messages","messages":[{"who":"Demo","text":"Payment received","at":0.4},{"who":"Alex","text":"Thanks!","at":1.8,"out":true}]}]
export function draw({ctx,index,local}:FilmFrame){appCamera(ctx,local,[[0,540,960,1.05],[5,540,980,1.05]],()=>realApp(ctx,specs[index],local))}
