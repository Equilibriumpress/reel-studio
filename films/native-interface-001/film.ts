import type {FilmFrame} from '../../studio/film'
import {surface,label,circle} from '../../motion/core'
import {phone} from '../../motion/ui'
export function draw({ctx:c,index,local:t}:FilmFrame){c.fillStyle='#23394c';c.fillRect(0,0,1080,1920);label(c,'INTERFACE MOTION / CONCEPT',80,240,26,'#dfb779');label(c,['Capture','Organise','Complete'][index],80,320,88,'#f4ebd6','Georgia');const done=index===2,selected=index>0;phone(c,{title:'Today',rows:[{name:'Plan the trip',value:done?'Completed':selected?'Selected':'New note',selected},{name:'Read the guide',value:'Later'}],action:done?'Completed':selected?'Mark complete':'Add task',done},t,205,490,670,830);label(c,'Fictional interface · state-driven animation',80,1380,32,'#f4ebd6','Arial',870)}
