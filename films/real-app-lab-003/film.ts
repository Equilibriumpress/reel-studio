import type {FilmFrame} from '../../studio/film'
import {realApp,AppSpec,appCamera} from '../../motion/real-app'
const specs:AppSpec[]=[{"kind":"market","title":"Market example"},{"kind":"google-pay","title":"Payment demo","amount":"€ 25.00"},{"kind":"family-chat","title":"Family chat","messages":[{"who":"Sam","text":"Dinner at six?","at":0.4},{"who":"Alex","text":"Perfect.","at":1.8,"out":true}]},{"kind":"family-chat-2","title":"Family chat","messages":[{"who":"Alex","text":"Change of plan","at":0.4},{"who":"Sam","text":"Tomorrow instead?","at":1.4},{"who":"Alex","text":"Agreed","at":2.5,"out":true}]}]
export function draw({ctx,index,local}:FilmFrame){appCamera(ctx,local,[[0,540,960,1.05],[5,540,980,1.05]],()=>realApp(ctx,specs[index],local))}
