import {useEffect,useRef} from 'react'
const {sin,cos,PI}=Math
const tau=2*PI
// Cache the twisted surface so each frame only transforms its vertices.
function surface(){
 const rings=164, steps=220
 const points=new Float32Array(rings*steps*3)
 let i=0
 for(let j=0;j<rings;j++){
  const v=j*tau/rings
  for(let k=0;k<steps;k++){
   const u=k*tau/steps
   const phase=v+1.1*sin(2*u)+.45*cos(3*u)
   const tube=74+13*sin(3*u)+8*cos(2*u)
   const r=129+tube*cos(phase)+12*sin(3*u)
   points[i++]=r*cos(u)*.96
   points[i++]=r*sin(u)
   points[i++]=tube*sin(phase)+35*sin(2*u)+17*cos(3*u)
  }
 }
 return {points,rings,steps}
}
let mesh:ReturnType<typeof surface>|undefined

function drawHero(c:CanvasRenderingContext2D,t:number,x:number,y:number){
 const {points,rings,steps}=mesh??=surface()
 const spin=t*.34, pitch=.68+.14*sin(t*.6)+y*.94, yaw=.23*sin(t*.85)+x*1.25
 const roll=-.52+.12*sin(t*.43)
 const a=cos(spin),b=sin(spin),d=cos(pitch),e=sin(pitch)
 const f=cos(yaw),g=sin(yaw),h=cos(roll),l=sin(roll)
 const layers=Array.from({length:12},()=>new Path2D())
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
 let i=0
 for(let j=0;j<rings;j++){
  let prevX=0,prevY=0,layer=-1
  for(let k=0;k<=steps;k++){
   const index=k===steps?i-steps*3:i
   if(k<steps)i+=3
   const px=points[index],py=points[index+1],pz=points[index+2]
   const u=a*px-b*py,v=b*px+a*py
   const vertical=d*v+e*pz,depth=d*pz-e*v
   const horizontal=f*u+g*depth,z=f*depth-g*u
   const perspective=870/(870-z)
   const xx=(horizontal*h-vertical*l)*perspective
   const yy=(horizontal*l+vertical*h)*perspective
   left=Math.min(left,xx);right=Math.max(right,xx)
   top=Math.min(top,yy);bottom=Math.max(bottom,yy)
   const next=Math.max(0,Math.min(11,Math.floor(6+z/34)))
   if(k){
    if(next!==layer)layers[next].moveTo(prevX,prevY)
    layers[next].lineTo(xx,yy)
    layer=next
   }
   prevX=xx;prevY=yy
  }
 }
 const scale=420/Math.max(right-left,bottom-top)
 c.scale(scale,scale)
 c.translate(-(left+right)/2,-(top+bottom)/2)
 const light=c.createLinearGradient(-42,top,42,bottom)
 light.addColorStop(0,'#610817')
 light.addColorStop(.4,'#ab0c21')
 light.addColorStop(.59,'#ff273a')
 light.addColorStop(.66,'#ff9b89')
 light.addColorStop(.81,'#fc1124')
 light.addColorStop(1,'#ff163a')
 c.strokeStyle=light
 layers.forEach((path,n)=>{
  c.globalAlpha=.072+.36*(n/11)**1.6
  c.lineWidth=.48+.032*n
  c.stroke(path)
 })
}

function draw(c:CanvasRenderingContext2D,id:number,t:number,x:number,y:number,hover=0){
 const hero=id===0,w=hero?440:300,h=hero?440:168
 c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0)
 c.clearRect(0,0,w,h)
 if(id){c.fillStyle=['','#211d09','#19152c','#0c192e'][id];c.fillRect(0,0,w,h)}
 c.translate(w/2,h/2)
 c.globalCompositeOperation='lighter'
 c.lineWidth=hero?.65:.7
 if(hero){
 drawHero(c,t,x,y)
 }else for(let j=0;j<105;j++){
 const v=j/104
 c.beginPath()
 if(id===1){
 // A spiral funnel whose vanishing point follows the pointer.
 const depth=1-v
 const twist=t+hover*depth*3.6
 c.strokeStyle='#ffdf42'
 c.globalAlpha=.22+.26*depth+.22*hover*Math.pow(.5+.5*cos(10*v-3*t),5)
 for(let k=0;k<=190;k++){
 const u=k*tau/190
 const r=(4+v*155)*(1+.14*sin(4*u+v*3+twist)+.06*cos(2*u-t))
 const z=depth*90+18*sin(3*u+twist)*v
 const scale=350/(350+z)
 c.lineTo(r*cos(u)*scale+z*x*1.5,r*sin(u)*scale*(.94-.2*hover)+z*y)
 }
 }else if(id===2){
 // Roll a figure-eight ribbon around its long axis.
 const turn=hover*(.7*sin(t*1.8)+y*.8+.36)
 const roll=cos(turn), tilt=sin(turn)
 c.strokeStyle='#aa91ff';c.globalAlpha=.105+.055*cos(v*tau+t)
 for(let k=0;k<=180;k++){
 const u=k*tau/180, phase=v*tau+t
 const px=91*cos(u)+5*sin(2*u+phase)
 const py=52*sin(2*u+.34*cos(phase-t*.5)+.27*sin(t))+4*cos(v*tau)
 const pz=32*sin(u)+10*cos(phase)
 const z=py*tilt+pz*roll, scale=500/(500-z)
 c.lineTo((px+z*x*.65)*scale,(py*roll-pz*tilt)*scale)
 }
 }else{
 // A travelling crest rises under the cursor and ripples outwards.
 c.strokeStyle='#539aff';c.globalAlpha=.22+.12*v
 for(let k=-220;k<=220;k+=2){
 const u=k/28+t
 const distance=Math.hypot(k*.85-x*300,(v-.5+y)*110)
 const wave=hover*26*Math.exp(-distance/88)*cos(distance*.085-t*4)
 const z=34*sin(v*PI+u*.6)+wave
 const scale=420/(420-z)
 c.lineTo((k*.85+z*.52)*scale,(50*cos(v*PI)+12*sin(1.8*u+v*4)+21*sin(u*.8+v*PI)+12*cos(u*2-v*3)-wave)*scale)
 }
 }
 c.stroke()
 }
 c.globalAlpha=1;c.globalCompositeOperation='source-over'
}
export default function Art({id}:{id:number}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 const canvas=ref.current!,ctx=canvas.getContext('2d')!
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0,last=0,t=0,x=0,y=0,dx=0,dy=0,visible=false,hover=0,active=false
 function tick(now:number){
 if(!id||hover>.01||active||now-last>32||reduced.matches){
 const elapsed=Math.min(now-last,50)
 const follow=1-Math.exp(-elapsed/190)
 if(!reduced.matches){
  hover+=(Number(active)-hover)*follow
  t+=elapsed*(.00042+hover*.00095)
  x+=(dx-x)*follow
  y+=(dy-y)*follow
 }
 last=now
 draw(ctx,id,t,x,y,hover)
 }
 if(!reduced.matches)frame=requestAnimationFrame(tick)
 }
 function start(){cancelAnimationFrame(frame);if(visible)tick(performance.now())}
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()})
 observer.observe(canvas)
 canvas.onpointerenter=()=>{active=id!==0}
 canvas.onpointermove=e=>{dx=e.offsetX/canvas.clientWidth-.5;dy=e.offsetY/canvas.clientHeight-.5}
 canvas.onpointerleave=()=>{active=false;dx=dy=0}
 canvas.onpointercancel=canvas.onpointerleave
 reduced.addEventListener('change',start)
 return ()=>{observer.disconnect();cancelAnimationFrame(frame);reduced.removeEventListener('change',start)}
 },[id])
 return <canvas aria-hidden="true" ref={ref} width={id?720:1100} height={id?403:1100}/>
}
