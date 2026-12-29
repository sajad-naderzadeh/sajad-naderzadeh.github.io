'use client'
import Identity from './Identity'
import Art from './Art'
import {Github,Linkedin,ArrowUpRight,ArrowDown,ArrowUp,Copy,Check,X} from 'lucide-react'
import {useEffect,useRef,useState} from 'react'
import {motion,useReducedMotion} from 'framer-motion'
import projects from './projects.json'
import {github,linkedin,contacts,jobs} from './profile'
type Project=typeof projects[number]
function Info({p}:{p:Project}){
 return <div className="info"><p>{p.description}</p>{p.details.map(line=><p key={line}>{line}</p>)}
 {p.url&&<a href={p.url}>View on GitHub ↗</a>}</div>
}
function Projects(){
 const dialog=useRef<HTMLDialogElement>(null)
 const [selected,select]=useState(projects[0])
 const reduce=useReducedMotion()
 return <section id="projects">
 <div className="flex justify-between items-center"><h2>Projects</h2><a href={github}>More on GitHub ↗</a></div>
 <div className="cards grid md:grid-cols-3 gap-5">
 {projects.slice(0,3).map((p,i)=><motion.button key={p.title} whileHover={reduce?{}:{y:-4}} transition={{duration:.25}} onClick={()=>{select(p);dialog.current?.showModal()}}>
 <Art id={i+1}/>
 <small>{p.category}</small><span className="flex justify-between">{p.title}<ArrowUpRight strokeWidth={1}/></span>
 <p>{p.description}</p></motion.button>)}
 </div>
 {projects.slice(3).map(p=><details key={p.title}><summary><small>{p.category}</small>{p.title}</summary><Info p={p}/></details>)}
 <dialog ref={dialog} aria-labelledby="project-name" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
 <article><button className="float-right" aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button>
 <small>{selected.category}</small><h3 id="project-name">{selected.name}</h3><p>{selected.overview}</p><Info p={selected}/></article></dialog>
 </section>
}
function Contact(){
 const [copied,set]=useState('')
 return <section id="contact"><h2>Get in touch</h2><div className="contacts grid md:grid-cols-2 gap-x-12">
 {contacts.map(([label,value,href])=><div key={label}><small>{label}</small><a href={href}>{value} ↗</a>
 {href.startsWith('mailto:')&&<button aria-label={copied===label?'Copied':'Copy '+label} onClick={async()=>{try{await navigator.clipboard.writeText(value);set(label);setTimeout(()=>set(''),1800)}catch{window.prompt('Copy',value)}}}>{copied===label?<Check size={16}/>:<Copy size={16}/>}</button>}</div>)}
 </div></section>
}
function BackToTop(){
 const [visible,setVisible]=useState(false)
 useEffect(()=>{
  const update=()=>setVisible(window.scrollY>350)
  update()
  window.addEventListener('scroll',update,{passive:true})
  return ()=>window.removeEventListener('scroll',update)
 },[])
 return visible ? <a className="back-top" href="#home" aria-label="Back to top"><ArrowUp size={21}/></a> : null
}
export default function Page(){
 const main=useRef<HTMLElement>(null)
 useEffect(()=>{
  if(!main.current || !('IntersectionObserver' in window))return
  const targets=main.current.querySelectorAll('#projects > div:first-child, .cards button, #projects > details, #about, #contact')
  const observer=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue
    target.classList.add('scroll-reveal')
    observer.unobserve(target)
   }
  })
  targets.forEach(el=>observer.observe(el))
  return ()=>observer.disconnect()
 },[])
 return <main id="home" ref={main}>
 <header className="flex justify-between items-center"><a className="logo" href="#home" aria-label="Sajad Naderzadeh – Home" />
 <nav className="flex"><a href="#projects">Projects</a><a href="#about">About</a><a href={github}>GitHub ↗</a></nav>
 <a className="pill" href="#contact">Get in touch ↗</a></header>
 <div className="hero grid items-center"><div><Identity/>
 <p>AI engineer working across machine learning, computer vision and AI security.</p>
 <div className="education">MSc Artificial Intelligence · Queen’s University Belfast<br/>BSc Computer Engineering · Sharif University of Technology</div>
 <div className="actions flex items-center gap-5"><a className="pill" href="#projects">View projects <ArrowDown size={14}/></a>
 <a href={github} aria-label="GitHub"><Github size={20}/></a><a href={linkedin} aria-label="LinkedIn"><Linkedin size={20}/></a></div></div>
 <Art id={0}/></div>
 <Projects/>
 <section id="about" className="grid"><h2>About me</h2><div>
 <p>I’m Sajad Naderzadeh Mehrabani, an AI engineer. At Queen’s University Belfast, I’m studying how machine learning systems perform outside the conditions they were trained on.</p>
 <p>I studied computer engineering at Sharif University of Technology, where I also taught programming as a teaching assistant. My engineering work spans Python APIs, language models and retrieval systems.</p>
 {jobs.map(([name,date,text])=><details key={name}><summary><span>{name}<em>{date}</em></span></summary><div className="job">{text}</div></details>)}
 </div></section><Contact/><BackToTop/></main>
}
