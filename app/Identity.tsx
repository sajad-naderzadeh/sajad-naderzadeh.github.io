import {useEffect,useState} from 'react'

const fields=['AI Engineer','Computer Vision','Machine Learning','AI Security']

export default function Identity(){
 const [field,setField]=useState(0)
 const [scan,setScan]=useState(0)
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const timer=setInterval(()=>{
   if(!document.hidden && !reduced.matches && window.scrollY<window.innerHeight*.5)
    setField(i=>(i+1)%fields.length)
  },3800)
  return ()=>clearInterval(timer)
 },[])
 return <>
  <small className="specialism">
   <span aria-hidden="true">● <span className="field"><span key={field}>{fields[field]}</span></span> /　 BELFAST, UK</span>
   <span className="sr-only">{fields.join(', ')} · Belfast, UK</span>
  </small>
  <h1 onPointerEnter={()=>setScan(i=>i+1)}>Sajad<br/>Naderzadeh{scan>0&&<span key={scan} aria-hidden="true" className="scanner"/>}</h1>
 </>
}
