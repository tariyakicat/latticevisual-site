import React, { useEffect, useRef, useState } from "react";
import { Link, Icon } from "./Common";
import "./journal.css";

const plates = {
  "visual-consistency-small-brands": {
    name: "Kiko Home", slug: "kiko-home",
    lead: "/images/kiko-home/B4_ooh_transit_format.webp",
    alt: "A Kiko Home poster in a street shelter",
    detail: "/images/kiko-home/C2_hang_tag_family.webp",
    caption: "The same slot motif, scaled down from a street poster to a product tag.",
  },
  "premium-packaging-without-overdesigning": {
    name: "BRUME", slug: "brume",
    lead: "/images/brume/08-detail-kraft-label.webp",
    alt: "The BRUME mark pressed into uncoated paper",
    detail: "/images/brume/07-detail-brass-cap.webp",
    caption: "Light catches the concentric machining lines on a brass perfume cap.",
  },
  "launch-visuals-before-product-photoshoot": {
    name: "FOLK × SOLSTICE", slug: "folk-solstice",
    lead: "/images/folk-solstice/C2-life-pour.webp",
    alt: "Backlit botanical sparkling water pouring from a FOLK bottle into a glass",
    detail: "/images/folk-solstice/B4-pkg-label-art.webp",
    caption: "Four printed labels set the palette for a summer drinks launch.",
  },
};

function JournalIndex({ newsPosts, go }) {
  return (
    <section className="jr-page">
      <header className="jr-mast">
        <h1>Journal</h1>
        <p>Studio notes on identity, packaging and launching a brand.</p>
      </header>
      <div className="jr-stories">
        {newsPosts.map((post, index) => {
          const plate = plates[post.slug];
          return (
            <Link key={post.slug} go={go} to={`/news/${post.slug}`} className="jr-story">
              <div className="jr-frame">
                <img src={plate.lead} alt={plate.alt} loading={index ? "lazy" : "eager"} />
              </div>
              <div className="jr-story-text">
                <div className="jr-meta"><span>{post.category}</span><span>{post.date}</span></div>
                <h2>{post.title}</h2>
                <div className="jr-read">
                  <span>Read article <Icon name="ArrowUpRight" /></span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function ReadingGuide({ sections, anchors }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    let raf;
    const update = () => {
      const top = Math.max(140, window.innerHeight * .34);
      let active = 0;
      anchors.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= top) active = i;
      });
      setCurrent(active);
      raf = null;
    };
    function queue() {
      if (!raf) raf = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.cancelAnimationFrame(raf);
    };
  }, [anchors]);
  function readSection(i) {
    const heading = anchors.current[i];
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  return (
    <nav aria-label="In this article" className="jr-guide">
      <p>In this article</p>
      {sections.map(({ heading }, i) => (
        <button key={heading} onClick={() => readSection(i)} aria-current={current === i ? "location" : undefined}>
          <span>0{i + 1}</span>{heading}
        </button>
      ))}
    </nav>
  );
}

function Article({ post, next, go }) {
  const anchors = useRef([]);
  const plate = plates[post.slug];
  return (
    <article className="jr-page jr-article">
      <header>
        <div className="jr-line">
          <Link go={go} to="/news"><Icon name="ArrowLeft"/> Journal</Link>
          <div className="jr-meta"><span>{post.category}</span><span>{post.date}</span><span>{post.readTime}</span></div>
        </div>
        <h1>{post.title}</h1>
        <p className="jr-deck">{post.excerpt}</p>
        <div className="jr-wide">
          <img src={plate.lead} alt={plate.alt} />
        </div>
      </header>
      <div className="jr-spread">
        <ReadingGuide sections={post.sections} anchors={anchors}/>
        <div className="jr-text">
          {post.sections.map(({heading, paragraphs}, i) => (
            <React.Fragment key={heading}>
              <section>
                <h2 ref={el => { anchors.current[i] = el; }} tabIndex={-1}>{heading}</h2>
                {paragraphs.map(text => <p key={text}>{text}</p>)}
              </section>
              {i === 1 && (
                <figure className="jr-study">
                  <img src={plate.detail} alt={plate.caption} loading="lazy"/>
                  <figcaption>
                    <span>{plate.caption}</span>
                    <Link go={go} to={`/work/${plate.slug}`}>{plate.name} <Icon name="ArrowUpRight"/></Link>
                  </figcaption>
                </figure>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <Link className="jr-next" go={go} to={`/news/${next.slug}`}>
        <span>Next article</span>
        <h2>{next.title}</h2>
        <Icon name="ArrowRight"/>
      </Link>
    </article>
  );
}

export default function Journal({ slug, newsPosts, go }) {
  if (!slug) return <JournalIndex newsPosts={newsPosts} go={go} />;
  const i = newsPosts.findIndex(post => post.slug === slug);
  if (i < 0) return (
    <section className="jr-page">
      <div className="jr-mast">
        <h1>Article not found</h1>
        <Link to="/news" go={go}><Icon name="ArrowLeft"/> Back to Journal</Link>
      </div>
    </section>
  );
  return <Article key={slug} post={newsPosts[i]} next={newsPosts[(i + 1) % newsPosts.length]} go={go}/>;
}
