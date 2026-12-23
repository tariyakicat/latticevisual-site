import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { createPlayer, materials } from "./Folds";
import { Icon, Link, More, number } from "./Common";
import { projects, bySlug, sectors, disciplines, newsPosts } from "./content";
import { stories } from "./CaseStories";
import "./studio.css";
import "./motion.css";

let holdMotion=false;
function Overture(){
  const stage=useRef(null), canvas=useRef(null), player=useRef(null);
  const reduced=useReducedMotion();
  const [paused,setPaused]=useState(holdMotion||Boolean(reduced));
  const [mode,setMode]=useState(0);
  const [fallback,setFallback]=useState(false);
  const [covered,setCovered]=useState(false);
  useEffect(()=>{
    if(reduced)setPaused(true);
  },[reduced]);
  useLayoutEffect(()=>{
    try { player.current=createPlayer(canvas.current,stage.current,{mode,paused}); }
    catch { setFallback(true); }
    // An open search or navigation sheet should not draw over a running animation.
    const dialogObserver=new MutationObserver(()=>{if(stage.current)setCovered(!!stage.current.ownerDocument.querySelector("dialog[open]"))});
    dialogObserver.observe(document.body,{attributes:true,attributeFilter:["open"],subtree:true,childList:true});
    return ()=>{dialogObserver.disconnect();player.current?.dispose();player.current=null};
  },[]);
  useLayoutEffect(()=>{player.current?.setMode(mode)},[mode]);
  useLayoutEffect(()=>{player.current?.pause(paused||covered)},[paused,covered]);
  const change=step=>setMode(m=>(m+step+materials.length)%materials.length);
  function explore(){
    const target=document.getElementById("selected");
    target.focus({preventScroll:true});
    target.scrollIntoView({behavior:reduced?"instant":"smooth"});
  }
  const {ground,glow,name}=materials[mode];
  return <section className="overture" aria-labelledby="brand-heading" ref={stage} style={{"--base":ground,"--glow":glow}}>
    <div className="folds" aria-hidden="true">
      {fallback ? <img src="/images/cover/lattice-fold.webp" alt=""/> : <canvas ref={canvas}/>}
    </div>
    <div className="opening">
      <h1 id="brand-heading"><span>Brand</span> <em>design.</em></h1>
      <p>Independent London studio for brand<br className="hero-br"/> identity, packaging and art direction.</p>
    </div>
    <div className="hero-base">
      <button type="button" className="scroll-down" onClick={explore} aria-label="Explore selected work">
        <Icon name="ArrowDown"/>Explore work
      </button>
      {!fallback && <div className="player" role="group" aria-label="Motion studies">
        <div className="counter" aria-live="polite" aria-atomic="true">
          <span>{number(mode+1)}</span><i aria-hidden="true"/><span>{number(materials.length)}</span>
          <span className="pigment" key={name}>{name}</span>
        </div>
        <button onClick={()=>change(-1)} aria-label="Previous sculpture"><Icon name="ArrowLeft"/></button>
        <button onClick={()=>change(1)} aria-label="Next sculpture"><Icon name="ArrowRight"/></button>
        <button className="freeze" onClick={()=>{holdMotion=!paused;setPaused(holdMotion)}} aria-label={paused?"Play animation":"Pause animation"}><Icon name={paused?"Play":"Pause"}/></button>
      </div>}
    </div>
  </section>;
}

const imagery={
  "lattice-beads":[bySlug["lattice-beads"].coverImage,"A tulip on a phone beside the same pattern on a pegboard","/images/cover/lattice-beads-detail.webp","One colour at a time."],
  yoso:["/images/yoso/11-lifestyle-01.webp","Sunlit skincare on a stone ledge","/images/yoso/07-packaging-set.webp","A skincare ritual in amber and ivory."],
  atlan:["/images/atlan/04-product-01-washi.webp","An illuminated washi paper pendant against black","/images/atlan/08-detail-shadow-geometry.webp","An identity drawn from light and shadow."],
  "folk-solstice":["/images/folk-solstice/C1-life-table.webp","Botanical drinks on a summer table","/images/folk-solstice/C3-life-ingredients.webp","Four botanical blends for one summer."],
  "morrow-coffee":["/images/cover/morrow.webp","A takeaway cup bearing Morrow’s ring mark","/images/morrow-coffee/C1_cafe_facade.webp","A café identity that starts with the rim of a cup."],
  "kiko-home":["/images/cover/kiko.webp","A Kiko Home poster on a city street","/images/kiko-home/F1_storefront_exterior.webp","One graphic motif, from shopfront to shelf."],
  "fern-coal":["/images/cover/fern.webp","Three candles in a midnight garden","/images/fern-coal/B2_three_vessels_concrete_moody.webp","Ceramic, glass and concrete by candlelight."],
  muru:["/images/muru/15-brand-collection.webp","A collection of stoneware in soft glazes","/images/muru/11-lifestyle-vessel.webp","A hand-thrown collection in winter light."],
  brume:["/images/brume/11-lifestyle-fog.webp","A perfume bottle poised on a rock in the mist","/images/brume/15-brand-collection.webp","A fragrance shaped by the coast."],
  "aurelia-gifting":["/images/aurelia-gifting/cover.webp","A ribbon-tied gift unwrapped in a paper box",null,"The first impression of opening a gift."],
  "foundry-market":["/images/foundry-market/A1_brand_world_hero.webp","Ceramics, textile samples and tools on a dark table","/images/foundry-market/B1_curation_hands.webp","A collection of objects for daily use."]
};

function Caption({project, featured=false}){
  const {slug,title,discipline,year}=project;
  const description=imagery[slug][3];
  return <div className="work-tag">
    <div><h3>{title}</h3><p>{featured?description:discipline}</p></div>
    {!featured && <time>{year}</time>}<Icon name="ArrowUpRight"/>
  </div>;
}

function WorkImage({project,go,featured=false,priority=false}){
  const {slug}=project;
  const [image,alt,detail]=imagery[slug];
  return <Link go={go} to={"/work/"+slug} className={"work-item tile-"+slug}>
    <div className="work-frame">
      <img loading={priority?"eager":"lazy"} src={image} alt={alt} decoding="async"/>
      {detail && <img className="work-reverse" loading="lazy" src={detail} alt="" decoding="async"/>}
    </div>
    <Caption project={project} featured={featured}/>
  </Link>;
}

function SkinStudy({go}){
  return <Link go={go} to="/work/yoso" className="work-item tile-yoso yoso-study">
    <div className="skin-pair">
      <div className="work-frame">
        <img src="/images/yoso/11-lifestyle-01.webp" alt="The YŌSO skincare range in sunlight on limestone" loading="lazy"/>
        <img className="work-reverse" src="/images/yoso/07-packaging-set.webp" alt="" loading="lazy"/>
      </div>
      <div className="work-frame">
        <img src="/images/yoso/12-label-detail.webp" alt="A single drop pressed into the cream jar lid" loading="lazy"/>
        <img className="work-reverse" src="/images/yoso/03-mark-detail.webp" alt="" loading="lazy"/>
      </div>
    </div>
    <div className="lead-caption">
      <h3>YŌSO <span lang="zh-Hant">養素</span></h3>
      <p>A drop of serum, drawn in ink for the label and pressed into the lid of the jar.</p>
      <span>View project <Icon name="ArrowUpRight"/></span>
    </div>
  </Link>;
}

const summer=[
  ["Campaign","/images/folk-solstice/C1-life-table.webp","Three bottles in an ice bucket on a garden table"],
  ["Ingredients","/images/folk-solstice/C3-life-ingredients.webp","Four botanical blends with fresh fruit and herbs"],
  ["Illustration","/images/folk-solstice/B4-pkg-label-art.webp","A botanical illustration for each flavour"],
  ["Packaging","/images/folk-solstice/B2-pkg-collection.webp","The four SOLSTICE labels on glass bottles"]
];
function Summer({go}){
  const [active,choose]=useState(0);
  const photo=summer[active];
  const gesture=useRef(null);
  return <section className="summer" aria-labelledby="folk-name">
    <div className="summer-photo"
      onTouchStart={e=>{const t=e.touches[0];gesture.current=[t.clientX,t.clientY]}}
      onTouchEnd={e=>{
        if(!gesture.current)return;
        const [x,y]=gesture.current,t=e.changedTouches[0];gesture.current=null;
        if(Math.abs(t.clientX-x)>Math.max(44,Math.abs(t.clientY-y)*1.45))choose((active+(x>t.clientX?1:3))%4)
      }}>
      <Link go={go} className="work-item tile-folk-solstice" to="/work/folk-solstice">
        <img key={photo[0]} src={photo[1]} alt={photo[2]} loading="lazy" data-name={photo[0]}/>
      </Link>
    </div>
    <div className="summer-foot">
      <Link go={go} className="summer-name" to="/work/folk-solstice">
        <h3 id="folk-name">FOLK × SOLSTICE <Icon name="ArrowUpRight"/></h3>
        <p>Four flavours for a twelve-week summer collection.</p>
      </Link>
      <div className="summer-controls" role="group" aria-label="FOLK project views">
        {summer.map(([name],i)=><button key={name} aria-pressed={i===active} onClick={()=>choose(i)}>{name}</button>)}
      </div>
    </div>
  </section>;
}

const morrow=[
  ["Cup","/images/morrow-coffee/B1_takeaway_cup.webp","A white ring on a dark takeaway cup","The rim of a coffee cup gave Morrow its mark. On a dark paper cup, a single white ring holds its shape even as the paper curves."],
  ["Loyalty card","/images/morrow-coffee/D3_loyalty_stamp_card.webp","Ten rings on a coffee loyalty card","We repeated the ring in two rows on the loyalty card. Each one leaves just enough room for a stamp."],
  ["Shopfront","/images/morrow-coffee/C1_cafe_facade.webp","Morrow’s ring on the café fascia","Above the door, the ring sits high on a dark fascia. From across the street it comes into focus before the name does."],
];
function Morrow({go}){
  const [step,set]=useState(0);
  const [name,shot,alt,detail]=morrow[step];
  return <section className="morrow" aria-labelledby="story-head">
    <div className="morrow-copy">
      <Link to="/work/morrow-coffee" go={go} className="story-kicker">Morrow Coffee <Icon name="ArrowUpRight"/></Link>
      <div>
        <h3 id="story-head">One ring, from<br/> cup to <em>café.</em></h3>
        <p aria-live="polite" key={name}>{detail}</p>
      </div>
      <div className="morrow-steps" role="group" aria-label="Morrow Coffee applications">
        {morrow.map(([title],i)=><button key={title} onClick={()=>set(i)} aria-pressed={i===step}><span>{number(i+1)}</span>{title}</button>)}
      </div>
    </div>
    <Link to="/work/morrow-coffee" go={go} className="work-item tile-morrow-coffee">
      <img key={name} src={shot} alt={alt} loading="lazy"/>
    </Link>
  </section>;
}

const journalArt=[
  "/images/kiko-home/C2_hang_tag_family.webp","/images/brume/07-detail-brass-cap.webp","/images/folk-solstice/C2-life-pour.webp"
];
function Notes({go}){
  return <section className="notes">
    <header className="spread-header">
      <h2>Studio <em>notes</em></h2>
      <More to="/news" go={go}>Read the journal</More>
    </header>
    <div>{newsPosts.map((post,i)=><Link key={post.slug} go={go} to={"/news/"+post.slug}>
      <div><img src={journalArt[i]} loading="lazy" alt=""/></div>
      <p>{post.category}<span>{post.readTime}</span></p>
      <h3>{post.title}</h3>
    </Link>)}</div>
  </section>;
}
export function Home({go}){
  return <>
    <Overture/>
    <section aria-label="Selected work" id="selected" tabIndex={-1}>
      <header className="spread-header">
        <h2>Selected <em>work</em></h2>
        <More go={go} to="/work">All projects ({projects.length})</More>
      </header>
      <div className="selection">
        <SkinStudy go={go}/>
        <WorkImage go={go} project={bySlug["lattice-beads"]} featured/>
        <div className="twin-study">
          {["atlan","brume"].map(slug=><WorkImage go={go} project={bySlug[slug]} key={slug} featured/>)}
        </div>
        <Summer go={go}/>
        <Morrow go={go}/>
      </div>
      <div className="to-index"><More go={go} to="/work">Explore all {projects.length} projects</More></div>
    </section>
    <section className="studio-note">
      <h2>Our studio</h2>
      <div>
        <p>We design identities, packaging and campaigns for the things people <em>bring home.</em></p>
        <div className="note-links"><More go={go} to="/about">Meet the studio</More><More go={go} to="/services">Our services</More></div>
      </div>
      <Link className="desk-link" go={go} to="/about" aria-label="Inside the studio"><img loading="lazy" src="/images/cover/flatlay.webp" alt="Printed samples and a box proof on the studio table"/></Link>
    </section>
    <Notes go={go}/>
  </>;
}

function Filter({name,value,choices,update}){
  return <label className={"filter"+(value!=="All"?" applied":"")}>
    <span>{value==="All"?name:value}</span><Icon name="ChevronDown"/>
    <select aria-label={name} value={value} onChange={e=>update(e.target.value)}>
      {choices.map(choice=><option key={choice} value={choice}>{choice==="All"?"All "+name.toLowerCase()+"s":choice}</option>)}
    </select>
  </label>;
}
function Directory({items,go}){
  const [focus,setFocus]=useState(null);
  return <div className="directory" onMouseLeave={()=>setFocus(null)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(null)}}>
    {items.map(p=><Link key={p.slug} className="entry" go={go} to={"/work/"+p.slug} onMouseEnter={()=>setFocus(p.slug)} onFocus={()=>setFocus(p.slug)}>
      <div className="entry-preview"><img src={imagery[p.slug][0]} alt="" loading="lazy"/></div>
      <h2>{p.title}</h2><span>{p.sector}</span><span>{p.discipline}</span><span>{p.year}</span><Icon name="ArrowUpRight"/>
      {focus===p.slug && <img className="index-float" aria-hidden="true" src={imagery[p.slug][0]} alt=""/>}
    </Link>)}
  </div>;
}
function Volume({go,items}){
  const [pos,set]=useState(0);
  const project=items[pos%items.length];
  const {title,slug,discipline}=project;
  const [image,alt,second]=imagery[slug];
  const {paper,ink,lead}=stories[slug];
  const move=delta=>set(i=>(i+delta+items.length)%items.length);
  return <section className="volume" aria-label="Project slideshow" style={{"--stock":paper,"--type":ink}}
    onKeyDown={e=>{if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1)}}>
    <div className="volume-info">
      <div>
        <p>{discipline}</p>
        <h2>{title}</h2>
        <p>{lead}</p>
        <More go={go} to={"/work/"+slug}>View project</More>
      </div>
      <div className="volume-nav">
        <span aria-live="polite">{number(pos%items.length+1)} / {number(items.length)}<span className="sr-only"> {title}</span></span>
        {items.length>1&&<><button aria-label="Previous project" onClick={()=>move(-1)}><Icon name="ArrowLeft"/></button>
        <button aria-label="Next project" onClick={()=>move(1)}><Icon name="ArrowRight"/></button></>}
      </div>
    </div>
    <Link key={slug} go={go} to={"/work/"+slug} className={"volume-art tile-"+slug}>
      <img src={image} alt={alt}/>
      {second && <img src={second} alt=""/>}
    </Link>
  </section>;
}
export function Portfolio({options,setOptions,go,onSearch}){
  const {view,sector,discipline}=options;
  const update=changes=>setOptions(current=>({...current,...changes}));
  const items=projects
    .filter(p=>sector==="All" || p.sector===sector)
    .filter(p=>discipline==="All" || p.discipline===discipline || p.additionalDisciplines?.includes(discipline))
    .map(p=>discipline==="All" || p.discipline===discipline ? p : {...p, discipline});
  const picked=sector!=="All"||discipline!=="All";
  return <section className="inner-plate portfolio">
    <div className="spread-header">
      <h1>Work<sup aria-live="polite">({number(items.length)})</sup></h1>
      <div className="view-switch" role="group" aria-label="Display work">
        {["Grid","Index","Focus"].map(v=><button key={v} aria-pressed={view===v} onClick={()=>update({view:v})}><Icon name={v==="Grid"?"Grid2X2":v==="Focus"?"Maximize2":"List"}/>{v}</button>)}
      </div>
    </div>
    <div className="filter-line">
      <Filter name="Discipline" value={discipline} choices={disciplines} update={discipline=>update({discipline})}/>
      <Filter name="Sector" value={sector} choices={sectors.filter(s=>s==="All"||projects.some(p=>p.sector===s))} update={sector=>update({sector})}/>
      {picked && <button className="clear-filters" aria-label="Clear filters" onClick={()=>update({sector:"All",discipline:"All"})}><Icon name="X"/><span>Clear filters</span></button>}
      <button className="find-work" aria-label="Search work" onClick={onSearch}><Icon name="Search"/><span>Search</span></button>
    </div>
    {!items.length?
      <div className="empty-work"><p>No projects match both filters.</p><button className="more-link" onClick={()=>update({sector:"All",discipline:"All"})}>Show all projects<Icon name="ArrowRight"/></button></div>
      :view==="Grid"?<div className="work-grid" key={sector+discipline}>
        {items.map((p,i)=><WorkImage go={go} key={p.slug} project={p} priority={i<2}/>)}
      </div>:view==="Index"?<Directory items={items} go={go}/>:<Volume key={sector+discipline} go={go} items={items}/>}
  </section>;
}
