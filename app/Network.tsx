'use client'

import {useEffect, useRef} from 'react'

export default function Network() {
 const ref = useRef<HTMLCanvasElement>(null)
 useEffect(() => {
  const canvas = ref.current!
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const points: {x:number,y:number}[] = []
  let frame=0, x=0, y=0, strength=0, last=0

  function paint(now:number) {
   frame=0
   const age=now-last
   const opacity=reduced.matches?0:Math.max(0,1-Math.max(0,age-220)/850)
   strength+=(opacity-strength)*.2
   if (strength<.002 && !opacity) strength=0
   const c=ctx!
   c.clearRect(0,0,innerWidth,innerHeight)
   c.fillStyle=c.strokeStyle='#afc5ff'
   c.lineWidth=.7
   const nearby=[]
   for (const p of points) {
    const intensity=strength*Math.max(0,1-Math.hypot(p.x-x,p.y-y)/195)
    c.globalAlpha=.135+intensity*.34
    c.beginPath()
    c.arc(p.x,p.y,.88+intensity*.45,0,Math.PI*2)
    c.fill()
    if (!intensity) continue
    for (const q of nearby) {
     const distance=Math.hypot(p.x-q.x,p.y-q.y)
     if (distance>124) continue
     c.globalAlpha=.31*Math.min(intensity,q.intensity)*(1-distance/140)
     c.beginPath()
     c.moveTo(p.x,p.y)
     c.lineTo(q.x,q.y)
     c.stroke()
    }
    nearby.push({...p,intensity})
   }
   if (strength) frame=requestAnimationFrame(paint)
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
  window.addEventListener('resize',resize)
  window.addEventListener('pointermove',move,{passive:true})
  return ()=>{
   cancelAnimationFrame(frame)
   window.removeEventListener('resize',resize)
   window.removeEventListener('pointermove',move)
  }
 },[])
 return <canvas ref={ref} aria-hidden="true" style={{position:'fixed',inset:0,width:'100%',height:'100%',pointerEvents:'none',zIndex:-1}}/>
}
