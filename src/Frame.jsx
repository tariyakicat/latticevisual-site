import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon, Link, Mark, More } from "./Common";
import blogItems from "virtual:blog-search";
import { projects, newsPosts } from "./content";

const zh=document.documentElement.lang.startsWith("zh");
const label=(en,cn)=>zh?cn:en;
const pages=[
  [label("Work","作品"),"/work"],[label("Studio","工作室"),"/about"],
  [label("Services","服务"),"/services"],[label("Journal","手记"),"/news"],
  [label("Blog","博客"),zh?"/zh/blog":"/en/blog"]
];
const start=label("Start a project","洽谈项目");
const searchLabel=label("Search work, journal and blog","搜索作品、手记与博客");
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
    </svg>{label("London, UK","英国伦敦")} <time>{local}</time></span>;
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
  const current=path.replace(/^\/journal/,"/news").replace(/^\/studio/,"/about");
  const links=pages.map(([name,to])=><Link to={to} go={go} key={to}
    aria-current={current===to||current.startsWith(to+"/")?"page":undefined}>{name}</Link>);
  return <>
    <header className={"mast"+(path==="/"? " mast-home":"")+(stuck?" mast-fixed":"")}>
      <Mark go={go}/>
      <nav aria-label={label("Main navigation","主导航")}>{links}</nav>
      <More to="/contact" go={go}>{start}</More>
      <button className="menu-toggle" aria-controls="menu" aria-label={label("Open menu","打开菜单")} aria-expanded={expanded}
        onClick={()=>{menu.current.showModal();setExpanded(true)}}><Icon name="Equal"/></button>
    </header>
    <dialog className="menu-sheet" id="menu" ref={menu} onClose={()=>setExpanded(false)} aria-label={label("Navigation","导航")}>
      <div onClick={ev=>{if(ev.target.closest("a,button"))menu.current.close()}}>
        <div className="menu-head"><Mark go={go}/><button className="menu-toggle" autoFocus aria-label={label("Close menu","关闭菜单")}><Icon name="X"/></button></div>
        <nav aria-label={label("Mobile navigation","移动端导航")}>{links}<Link go={go} to="/contact">{label("Contact","联系")}<Icon name="ArrowUpRight"/></Link></nav>
        <div className="menu-base"><button onClick={onSearch}>{label("Search","搜索")} <Icon name="Search"/></button><Clock/></div>
      </div>
    </dialog>
  </>;
}

export function Footer({go,path,onSearch}){
  return <footer className="colophon">
    {path!=="/contact" && <Link go={go} to="/contact" className="giant-link"><span>{zh?"洽谈项目":<>Start a <em>project.</em></>}</span><Icon name="ArrowUpRight"/></Link>}
    <div className="closing-grid">
      <div><Mark go={go}/><Clock/></div>
      <nav aria-label={label("Footer navigation","页脚导航")}>{pages.map(([label,to])=><Link key={to} go={go} to={to}>{label}</Link>)}</nav>
      <div><a href={"mailto:"+email}>{email}</a><button onClick={onSearch}>{label("Search the site","站内搜索")}<Icon name="Search"/></button></div>
    </div>
    <div className="fineprint"><small>© {new Date().getFullYear()} Lattice Visual Ltd</small>
      <button onClick={()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}>{label("Back to top","回到顶部")}<Icon name="ArrowUp"/></button>
    </div>
  </footer>;
}

const searchItems=[
  ...blogItems,
  {to:zh?"/en/blog":"/zh/blog",name:zh?"English blog":"中文博客",info:label("Page","页面"),terms:["Blog","博客"]},
  ...projects.map(p=>({to:"/work/"+p.slug,name:p.title,info:p.discipline,terms:[p.intro,p.client,p.sector,p.year,...(p.additionalDisciplines || [])],img:p.coverImage})),
  ...newsPosts.map(p=>({to:"/news/"+p.slug,name:p.title,info:"Journal",terms:[p.excerpt,p.category]})),
  ...[...pages,[start,"/contact"]].map(([name,to])=>({name,to,info:label("Page","页面"),terms:[to]}))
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
  return <dialog className="search-panel" aria-label={label("Search","搜索")} ref={ref} onCancel={onDismiss} onClick={e=>{if(e.target===ref.current)onDismiss()}}>
    <div>
      <div className="search-row"><Icon name="Search"/>
        <input type="search" value={term} onChange={e=>setTerm(e.target.value)} placeholder={searchLabel} aria-label={searchLabel}
          onKeyDown={e=>{if(e.key==="Enter" && matches.length)go(matches[0].to)}}/>
        <button aria-label={label("Close search","关闭搜索")} onClick={onDismiss}><Icon name="X"/></button>
      </div>
      <div className="search-hits">
        {matches.map(({to,name,info,img})=><Link to={to} go={go} key={to}>
          {img && <img src={img} alt=""/>}<span>{name}</span><small>{info}</small><Icon name="ArrowUpRight"/>
        </Link>)}
        {!matches.length&&<p role="status">{label("No results. Try a project name, service or sector.","没有匹配的结果，请尝试其他关键词。")}</p>}
      </div>
    </div>
  </dialog>;
}
