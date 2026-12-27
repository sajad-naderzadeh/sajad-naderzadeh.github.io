'use client'

import {useEffect, useRef} from 'react'

export default function Network() {
 const ref = useRef<HTMLCanvasElement>(null)
 useEffect(() => {
  const canvas = ref.current!
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const mobile=matchMedia('(hover: none) and (pointer: coarse)')
 let previous=0
 const points: {x:number,y:number}[] = []
  let frame=0, x=0, y=0, strength=0, last=0

  function paint(now:number) {
   frame=0
   const drift=mobile.matches && !reduced.matches
   if(drift && previous && now-previous<48){
    frame=requestAnimationFrame(paint)
    return
   }
   previous=now
   if(drift){
    x=innerWidth*(.5+.31*Math.sin(now/5800))
    y=innerHeight*(.5+.29*Math.sin(now/7700+.7))
   }
   const age=now-last
   const opacity=reduced.matches?0:drift?.55+.08*Math.sin(now/2700):Math.max(0,1-Math.max(0,age-320)/1050)
   if(reduced.matches) strength=0
   strength+=(opacity-strength)*.2
   if (strength<.002 && !opacity) strength=0
   const c=ctx!
   c.clearRect(0,0,innerWidth,innerHeight)
   c.fillStyle=c.strokeStyle='#afc5ff'
   c.lineWidth=1
   const nearby=[]
   for (const p of points) {
    const intensity=strength*Math.max(0,1-Math.hypot(p.x-x,p.y-y)/240)
    c.globalAlpha=.25+intensity*.42
    c.beginPath()
    c.arc(p.x,p.y,1.1+intensity*.55,0,Math.PI*2)
    c.fill()
    if (!intensity) continue
    for (const q of nearby) {
     const distance=Math.hypot(p.x-q.x,p.y-q.y)
     if (distance>135) continue
     c.globalAlpha=.54*Math.min(intensity,q.intensity)*(1-distance/160)
     c.beginPath()
     c.moveTo(p.x,p.y)
     c.lineTo(q.x,q.y)
     c.stroke()
    }
    nearby.push({...p,intensity})
   }
   if (strength || drift) frame=requestAnimationFrame(paint)
  }
  function resize() {
   const ratio=Math.min(devicePixelRatio,2)
   canvas.width=innerWidth*ratio
   canvas.height=innerHeight*ratio
   ctx!.setTransform(ratio,0,0,ratio,0,0)
   points.length=0
   const spacing=Math.max(76,Math.sqrt(innerWidth*innerHeight/420))
   for(let i=0;i<innerWidth;i+=spacing)
    for(let j=0;j<innerHeight;j+=spacing)
     points.push({x:i+spacing*(.12+.76*Math.random()),y:j+spacing*(.12+.76*Math.random())})
   if(!frame) frame=requestAnimationFrame(paint)
  }
  function move(e:PointerEvent) {
   if (reduced.matches || e.pointerType==='touch') return
   x=e.clientX
   y=e.clientY
   last=performance.now()
   if(!frame) frame=requestAnimationFrame(paint)
  }
  last=-2000
  resize()
  mobile.addEventListener('change',resize)
  reduced.addEventListener('change',resize)
  window.addEventListener('resize',resize)
  window.addEventListener('pointermove',move,{passive:true})
  return ()=>{
   cancelAnimationFrame(frame)
   mobile.removeEventListener('change',resize)
   reduced.removeEventListener('change',resize)
   window.removeEventListener('resize',resize)
   window.removeEventListener('pointermove',move)
  }
 },[])
 return <canvas ref={ref} aria-hidden="true" style={{position:'fixed',inset:0,width:'100%',height:'100%',pointerEvents:'none',zIndex:-1}}/>
}
