import {surface,clamp} from './core'
export type Look={name:string,shadow:[number,number,number],mid:[number,number,number],highlight:[number,number,number],contrast:number,saturation:number}
export const looks:Look[]=[
{name:'Original',shadow:[0,0,0],mid:[0,0,0],highlight:[0,0,0],contrast:1,saturation:1},
{name:'Warm editorial',shadow:[.025,-.008,-.03],mid:[.065,.024,-.045],highlight:[.06,.035,-.028],contrast:1.04,saturation:.9},
{name:'Cool noir',shadow:[-.04,.015,.07],mid:[-.05,.01,.055],highlight:[-.02,.02,.055],contrast:1.19,saturation:.56},
{name:'Muted documentary',shadow:[.025,.025,.02],mid:[.015,.009,-.01],highlight:[.015,.015,0],contrast:.88,saturation:.63},
{name:'Teal and amber',shadow:[-.06,.045,.06],mid:[.025,.006,-.025],highlight:[.095,.035,-.06],contrast:1.13,saturation:1.03},
{name:'Silver monochrome',shadow:[-.025,-.025,-.02],mid:[0,0,.005],highlight:[.025,.025,.02],contrast:1.19,saturation:0},
{name:'Faded print',shadow:[.07,.052,.04],mid:[.035,.015,-.015],highlight:[.005,.005,-.015],contrast:.82,saturation:.62}
]
function grade(rgb:number[],l:Look){const y=.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2],s=(1-y)**2,h=y*y,m=1-s-h;return rgb.map((v,i)=>clamp((y+(v-y)*l.saturation-.5)*l.contrast+.5+l.shadow[i]*s+l.mid[i]*m+l.highlight[i]*h))}
export function bakeLook(l:Look,size=17){const v:number[][]=[];for(let b=0;b<size;b++)for(let g=0;g<size;g++)for(let r=0;r<size;r++)v.push(grade([r/(size-1),g/(size-1),b/(size-1)],l));return {size,values:v}}
export function gradePlate(src:CanvasImageSource,w:number,h:number,l:Look){const lut=bakeLook(l),N=lut.size,D=N-1;return surface(w,h,c=>{c.drawImage(src,0,0,w,h);const im=c.getImageData(0,0,w,h),a=im.data;for(let i=0;i<a.length;i+=4){const x=a[i]*D/255,y=a[i+1]*D/255,z=a[i+2]*D/255,X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),fx=x-X,fy=y-Y,fz=z-Z,xx=Math.min(D,X+1),yy=Math.min(D,Y+1),zz=Math.min(D,Z+1);for(let ch=0;ch<3;ch++){const at=(r:number,g:number,b:number)=>lut.values[r+g*N+b*N*N][ch],A=at(X,Y,Z)*(1-fx)+at(xx,Y,Z)*fx,B=at(X,yy,Z)*(1-fx)+at(xx,yy,Z)*fx,C=at(X,Y,zz)*(1-fx)+at(xx,Y,zz)*fx,E=at(X,yy,zz)*(1-fx)+at(xx,yy,zz)*fx;a[i+ch]=Math.round(255*((A*(1-fy)+B*fy)*(1-fz)+(C*(1-fy)+E*fy)*fz))}}c.putImageData(im,0,0)})}
export function cubeText(l:Look){const q=bakeLook(l);return 'TITLE "'+l.name+'"\nLUT_3D_SIZE '+q.size+'\nDOMAIN_MIN 0 0 0\nDOMAIN_MAX 1 1 1\n'+q.values.map(v=>v.map(x=>x.toFixed(6)).join(' ')).join('\n')+'\n'}
