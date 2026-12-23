import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, Icon } from "./Common";
import "./case.css";

import { stories } from "./CaseStories";

const BeadsStory = React.lazy(() => import("./beads/BeadsStory"));

const folio = (count) => String(count).padStart(2, "0");

// The source aspect labels describe the placement, not always the image file.
// Reserve the actual proportions so lazy images and mixed spreads stay aligned.
const exceptions = {
  "folk-solstice": { 2: 1.777, 8: 1.821, 9: 1.874, 12: 0.563, 13: 0.563 },
  "fern-coal": { 2: 2, 9: 1.818, 10: 0.563, 11: 2, 13: 0.563, 18: 0.473, 19: 1.681, 21: 0.474 },
  "kiko-home": { 15: 0.563 },
  brume: { 12: 1.7, 13: 1.739, 15: 1.688 },
};

function aspect(slug, id, image) {
  if (exceptions[slug]?.[id]) return exceptions[slug][id];
  if (image.aspectRatio) {
    if (id === 3 && slug !== "yoso") return 1.75;
    if (image.aspectRatio === "3/4") return 2 / 3;
    return image.aspectRatio === "1/1" ? 1 : 1.5;
  }
  return image.aspect === "square" ? 1 : image.aspect === "portrait" ? 2 / 3 : 1.5;
}

function edit(study) {
  const story = stories[study.slug] || {};
  const originals = (study.imageGroups || study.deliverables || []).flatMap(group => group.images);
  if (!originals.length && study.heroImage) {
    originals.push({ src: study.heroImage, alt: story.singleAlt || study.title });
  }
  const gallery = [];
  const included = new Map();
  const take = (id) => {
    const image = originals[id - 1];
    if (!image?.src) return null;
    if (included.has(image.src)) return included.get(image.src);
    const plate = { ...image, index: gallery.length, ratio: aspect(study.slug, id, image) };
    gallery.push(plate);
    included.set(image.src, plate);
    return plate;
  };
  const hero = take(story.hero || 1);
  const chapters = (story.chapters || []).map(chapter => {
    if (chapter.ids) return { ...chapter, images: chapter.ids.map(take).filter(Boolean) };
    if (chapter.details) return {
      ...chapter,
      options: chapter.details.map(([id, name, copy, detail]) => ({
        image: take(id), name, copy, detail,
      })).filter(option => option.image)
    };
    return chapter;
  });
  // Keep future additions visible even before a new spread is art directed.
  originals.forEach((image, i) => {
    if (image.src && !included.has(image.src)) chapters.push({format: "wide", images: [take(i + 1)]});
  });
  return { ...story, hero, chapters, gallery };
}

function Film({ study, suspended, fallback }) {
  const video = useRef(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(() =>
    typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
  const [visible, setVisible] = useState(() => !window.IntersectionObserver);
  const [background, setBackground] = useState(document.visibilityState === "hidden");
  useEffect(() => {
    const update = () => setBackground(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    if (failed || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(video.current);
    return () => observer.disconnect();
  }, [failed]);
  useEffect(() => {
    if (!video.current) return;
    if (suspended || !visible || paused || background) video.current.pause();
    else video.current.play()?.catch(() => {});
  }, [suspended, visible, paused, background]);
  if (failed) return fallback;
  return (
    <div className="cs-film">
      <video ref={video} muted loop playsInline preload="none" poster={study.heroImage} aria-label={study.title + " animated identity"}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)}>
        <source src={`/videos/${study.slug}/${study.localVideo}.mp4`} type="video/mp4" />
      </video>
      <button type="button" onClick={() => {
        if (playing) setPaused(true);
        else {
          setPaused(false);
          video.current.play()?.catch(() => setFailed(true));
        }
      }}>{playing ? "Pause" : "Play"} film</button>
    </div>
  );
}

const details = {
  knot: "Brown ribbon tied round the parcel",
  tag: "Cream gift tag above a folded card",
  fold: "Tissue folded against the edge of the box"
};

function Plate({ image, open, hero = false, detail }) {
  return (
    <button type="button"
      className={`cs-plate${hero ? " cs-hero" : ""}${detail ? " cs-detail cs-" + detail : ""}`}
      style={{ "--ratio": image.ratio }} onClick={() => open(image.index)}
      aria-label={`Enlarge ${details[detail] || image.alt}`}>
      <img src={image.src} alt={details[detail] || image.alt} loading={hero ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : undefined} decoding="async" />
      <span aria-hidden="true"><Icon name="Maximize2" /></span>
    </button>
  );
}

function Lightbox({ gallery, initial, title, close }) {
  const dialog = useRef(null);
  const touch = useRef();
  const [index, setIndex] = useState(initial);
  const image = gallery[index];
  const step = (direction) => setIndex(i => (i + direction + gallery.length) % gallery.length);
  useEffect(() => {
    const box = dialog.current;
    const html = document.documentElement;
    const previous = html.style.overflow;
    box.showModal();
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
      box.close();
    };
  }, []);
  return (
    <dialog ref={dialog} className="cs-lightbox" aria-label={title + " gallery"}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onKeyDown={(event) => {
        if (event.key === "Home") setIndex(0);
        if (event.key === "End") setIndex(gallery.length - 1);
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}>
      <div className="cs-bar">
        <span>{title}</span>
        <button type="button" aria-label="Close gallery" onClick={close} autoFocus><Icon name="X" /></button>
      </div>
      <div className="cs-stage"
        onClick={event => { if (event.target === event.currentTarget) close(); }}
        onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
        onTouchEnd={event => {
          if (!touch.current) return;
          const dx = event.changedTouches[0].clientX - touch.current.clientX;
          const dy = event.changedTouches[0].clientY - touch.current.clientY;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
          touch.current = null;
        }}>
        {image.art || <img key={image.src} src={image.src} alt={image.alt} draggable={false} />}
      </div>
      <div className="cs-bar">
        <div className="cs-caption" aria-live="polite" aria-atomic="true">
          {gallery.length > 1 && <span>{folio(index + 1)} / {folio(gallery.length)}</span>}
          <span>{image.alt}</span>
        </div>
        {gallery.length > 1 && (
          <div className="cs-arrows">
            <button type="button" onClick={() => step(-1)} aria-label="Previous image"><Icon name="ArrowLeft" /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next image"><Icon name="ArrowRight" /></button>
          </div>
        )}
      </div>
    </dialog>
  );
}

// Every process study pairs one design decision with its evidence. The
// original plates stay in the gallery in the same order as the controls.
function DetailStudy({ chapter, open }) {
  const [choice, setChoice] = useState(0);
  const id = React.useId();
  const refs = useRef([]);
  const { title, options } = chapter;
  const select = index => {
    setChoice(index);
    refs.current[index]?.focus({ preventScroll: true });
  };
  function onKey(event, index) {
    const next = {
      ArrowRight: (index + 1) % options.length,
      ArrowLeft: (index + options.length - 1) % options.length,
      End: options.length - 1, Home: 0
    }[event.key];
    if (typeof next === "number") {
      event.preventDefault();
      select(next);
    }
  }
  if (!options.length) return null;
  return <section className="cs-study" aria-labelledby={id}>
    <div className="cs-study-copy">
      <h2 id={id}>{title}</h2>
      <div className="cs-choices" role="group" aria-label={title}>
        {options.map(({name}, i) => <button type="button" key={name}
          ref={node => { refs.current[i] = node; }}
          aria-pressed={choice === i} aria-controls={id+"-detail"}
          onClick={() => setChoice(i)} onKeyDown={event => onKey(event, i)}>
          <span>{folio(i+1)}</span>{name}<Icon name="ArrowRight"/>
        </button>)}
      </div>
      <p id={id+"-detail"} aria-live="polite" aria-atomic="true">{options[choice].copy}</p>
    </div>
    <div className="cs-study-art">
      {options.map(({ image, name, detail }, i) => (
        <div className="cs-proof" key={name} hidden={i !== choice}>
          <Plate image={image} open={open} detail={detail}/>
        </div>
      ))}
    </div>
  </section>;
}

function Chapter({chapter, study, open, suspended}) {
  if (chapter.film) {
    return study.localVideo
      ? <Film study={study} suspended={suspended} fallback={null}/>
      : null;
  }
  if (chapter.options) return <DetailStudy chapter={chapter} open={open}/>;
  if (chapter.images) {
    const images = chapter.images;
    if (!images.length) return null;
    const portraitFirst = images.length === 3 && images[0].ratio < .8;
    return <div className={"cs-spread cs-"+chapter.format} data-count={images.length}
      data-portrait={portraitFirst || undefined}>
      {images.map(image => <Plate key={image.src} image={image} open={open} />)}
    </div>;
  }
  return <section className="cs-note"><h2>{chapter.title}</h2><p>{chapter.copy}</p></section>;
}

function CoverTitle({title, slug}) {
  if (slug === "yoso") return <h1>YŌSO <span lang="zh-Hant">養素</span></h1>;
  const parts = title.split(" ");
  return <h1>{parts.length < 2 ? title :
    <>{parts.slice(0, -1).join(" ")} <span>{parts.at(-1)}</span></>}
  </h1>;
}

function coverFor(next, studies) {
  const data = studies.find(item => item.slug === next.slug);
  const photos = (data?.imageGroups || data?.deliverables || []).flatMap(group => group.images);
  return photos[stories[next.slug]?.hero - 1]?.src || next.coverImage;
}

function ProjectStory({ study, project, number, total, go }) {
  const [index, setIndex] = useState(null);
  const { hero, chapters, gallery, line, lead } = useMemo(() => edit(study), [study]);
  const open = imageIndex => setIndex(imageIndex);
  const { title, slug } = study;
  const intro = useRef(null);
  function readStory(){
    intro.current.focus({preventScroll:true});
    intro.current.scrollIntoView({behavior:window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  }
  return (
    <>
      <header className="cs-mast">
        <div className="cs-cover">
          <div className="cs-top">
            <Link className="cs-action" go={go} to="/work"><Icon name="ArrowLeft" />All work</Link>
            <span>{folio(number)} / {folio(total)}</span>
          </div>
          <div className="cs-title">
            <CoverTitle title={title} slug={slug}/>
            <p><em>{line || study.tagline}</em></p>
          </div>
          <div className="cs-credits">
            <span>{project.sector} <span aria-hidden="true">·</span> {study.year}</span>
            <button onClick={readStory} aria-label="Read the project story"><Icon name="ArrowDown"/></button>
          </div>
        </div>
        {hero && <Plate image={hero} open={open} hero />}
      </header>
      <div className="cs-intro" ref={intro} tabIndex={-1}>
        <div className="cs-meta">
          <dl>
            <div><dt>Client</dt><dd>{study.client}</dd></div>
            <div><dt>Sector</dt><dd>{project.sector}</dd></div>
            <div><dt>Year</dt><dd>{study.year}</dd></div>
            <div><dt>Scope</dt><dd>{study.services.map(service => <span key={service}>{service}</span>)}</dd></div>
          </dl>
          {gallery.length > 1 && (
            <button type="button" className="cs-action" onClick={() => open(0)}>
              <Icon name="Maximize2" />View gallery ({gallery.length})
            </button>
          )}
        </div>
        <p>{lead || project.intro}</p>
      </div>
      {chapters.map((chapter, i) => <Chapter key={i} chapter={chapter} open={open}
        study={study} suspended={index !== null} />)}
      {index !== null && (
        <Lightbox gallery={gallery} initial={index} title={title} close={() => setIndex(null)} />
      )}
    </>
  );
}

export default function CasePage({ slug, caseStudies, projects, go }) {
  const study = caseStudies.find(item => item.slug === slug);
  const index = projects.findIndex(item => item.slug === slug);
  if (!study || index < 0) {
    return (
      <div className="cs-page cs-mast">
        <div className="cs-title"><h1>Project unavailable</h1></div>
        <Link className="cs-action" go={go} to="/work"><Icon name="ArrowLeft" />All work</Link>
      </div>
    );
  }
  const { paper, ink, lead } = stories[slug] || {};
  const next = projects[(index + 1) % projects.length];
  return (
    <article key={slug} className="cs-page" data-slug={slug} style={{"--cs-paper":paper,"--cs-ink":ink}}>
      {slug === "lattice-beads" ? (
        <React.Suspense fallback={<div className="cs-mast" aria-busy="true" />}>
          <BeadsStory study={study} lead={lead} go={go} Lightbox={Lightbox} />
        </React.Suspense>
      ) : (
        <ProjectStory study={study} project={projects[index]} go={go} number={index+1} total={projects.length} />
      )}
      {next && (
        <div className="cs-end">
          <div className="cs-top">
            <span>Next project</span>
            <Link className="cs-action" go={go} to="/work">All work<Icon name="ArrowUpRight" /></Link>
          </div>
          <Link className="cs-next" go={go} to={"/work/" + next.slug}>
            {next.coverImage && <span><img src={coverFor(next, caseStudies)} alt="" loading="lazy" decoding="async" /></span>}
            <h2>{next.title}</h2>
            <Icon name="ArrowRight" />
          </Link>
        </div>
      )}
    </article>
  );
}
