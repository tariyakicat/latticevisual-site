import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon, Link, Mark, More } from "./Common";
import { projects, newsPosts } from "./content";

const pages=[["Work","/work"],["Studio","/about"],["Services","/services"],["Journal","/news"]];
const email="contact@latticevisual.com";

function Clock(){
  const [time,setTime]=useState(new Date());
  useEffect(()=>{
    const id=setInterval(()=>setTime(new Date()),10000);
    return ()=>clearInterval(id);
  },[]);
  const local=time.toLocaleTimeString("en-GB",{timeZone:"Europe/London",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  const [h,m]=local.split(":").map(Number);
  return <span className="uk-time"><svg viewBox="0 0 24 24" aria-hidden="true" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="10.5"/><path transform={`rotate(${30*h+m/2} 12 12)`} d="M12 12.5V6.8"/><path transform={`rotate(${6*m} 12 12)`} d="M12 12.5V4"/>
    </svg>London, UK <time>{local}</time></span>;
}

export function Header({path,go,onSearch}){
  const menu=useRef(null);
  const [expanded,setExpanded]=useState(false);
  const [stuck,setStuck]=useState(window.scrollY>8);
  useEffect(()=>{
    const scroll=()=>setStuck(window.scrollY>8);
    const resize=()=>{if(window.innerWidth>840)menu.current?.close()};
    window.addEventListener("resize",resize);
    window.addEventListener("scroll",scroll,{passive:true});
    scroll();
    return ()=>{window.removeEventListener("resize",resize);window.removeEventListener("scroll",scroll)};
  },[]);
  useLayoutEffect(()=>{menu.current?.close()},[path]);
  const current=path.replace(/^\/(journal|blog)/,"/news").replace(/^\/studio/,"/about");
  const links=pages.map(([name,to])=><Link to={to} go={go} key={to}
    aria-current={current===to||current.startsWith(to+"/")?"page":undefined}>{name}</Link>);
  return <>
    <header className={"mast"+(path==="/"? " mast-home":"")+(stuck?" mast-fixed":"")}>
      <Mark go={go}/>
      <nav aria-label="Main navigation">{links}</nav>
      <More to="/contact" go={go}>Start a project</More>
      <button className="menu-toggle" aria-controls="menu" aria-label="Open menu" aria-expanded={expanded}
        onClick={()=>{menu.current.showModal();setExpanded(true)}}><Icon name="Equal"/></button>
    </header>
    <dialog className="menu-sheet" id="menu" ref={menu} onClose={()=>setExpanded(false)} aria-label="Navigation">
      <div onClick={ev=>{if(ev.target.closest("a,button"))menu.current.close()}}>
        <div className="menu-head"><Mark go={go}/><button className="menu-toggle" autoFocus aria-label="Close menu"><Icon name="X"/></button></div>
        <nav aria-label="Mobile navigation">{links}<Link go={go} to="/contact">Contact<Icon name="ArrowUpRight"/></Link></nav>
        <div className="menu-base"><button onClick={onSearch}>Search <Icon name="Search"/></button><Clock/></div>
      </div>
    </dialog>
  </>;
}

export function Footer({go,path,onSearch}){
  return <footer className="colophon">
    {path!=="/contact" && <Link go={go} to="/contact" className="giant-link"><span>Start a <em>project.</em></span><Icon name="ArrowUpRight"/></Link>}
    <div className="closing-grid">
      <div><Mark go={go}/><Clock/></div>
      <nav aria-label="Footer navigation">{pages.map(([label,to])=><Link key={to} go={go} to={to}>{label}</Link>)}</nav>
      <div><a href={"mailto:"+email}>{email}</a><button onClick={onSearch}>Search the site<Icon name="Search"/></button></div>
    </div>
    <div className="fineprint"><small>© {new Date().getFullYear()} Lattice Visual Ltd</small>
      <button onClick={()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}>Back to top<Icon name="ArrowUp"/></button>
    </div>
  </footer>;
}

const searchItems=[
  ...projects.map(p=>({to:"/work/"+p.slug,name:p.title,info:p.discipline,terms:[p.intro,p.client,p.sector,p.year],img:p.coverImage})),
  ...newsPosts.map(p=>({to:"/news/"+p.slug,name:p.title,info:"Journal",terms:[p.excerpt,p.category]})),
  ...[...pages,["Start a project","/contact"]].map(([name,to])=>({name,to,info:"Page",terms:[to]}))
];
const normal=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
export function Search({onDismiss,go}){
  const ref=useRef(null);
  const [term,setTerm]=useState("");
  useLayoutEffect(()=>{
    const node=ref.current;
    node.showModal();
    node.querySelector("input")?.focus();
    return ()=>node.close();
  },[]);
  const matches=searchItems.filter(item=>normal(term.trim()).split(/\s+/).every(word=>normal([item.name,item.info,...item.terms].join(" ")).includes(word)));
  return <dialog className="search-panel" aria-label="Search" ref={ref} onCancel={onDismiss} onClick={e=>{if(e.target===ref.current)onDismiss()}}>
    <div>
      <div className="search-row"><Icon name="Search"/>
        <input type="search" value={term} onChange={e=>setTerm(e.target.value)} placeholder="Search work and journal" aria-label="Search work and journal"
          onKeyDown={e=>{if(e.key==="Enter" && matches.length)go(matches[0].to)}}/>
        <button aria-label="Close search" onClick={onDismiss}><Icon name="X"/></button>
      </div>
      <div className="search-hits">
        {matches.map(({to,name,info,img})=><Link to={to} go={go} key={to}>
          {img && <img src={img} alt=""/>}<span>{name}</span><small>{info}</small><Icon name="ArrowUpRight"/>
        </Link>)}
        {!matches.length&&<p role="status">No results. Try a project name, service or sector.</p>}
      </div>
    </div>
  </dialog>;
}
