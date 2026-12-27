import Network from './Network'
import './style.css'
export const metadata={
title:"Sajad Naderzadeh Mehrabani | AI Engineer & Research Portfolio",
description:"Explore the AI engineering and research portfolio of Sajad Naderzadeh Mehrabani, covering machine learning, computer vision, cybersecurity and intelligent systems.",
robots:{index:false,follow:false}}
export default function Layout({children}:{children:React.ReactNode}){
return <html lang="en-GB"><body><Network />{children}</body></html>
}
