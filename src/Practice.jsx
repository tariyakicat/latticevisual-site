import React, { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Icon, Link, More, number } from "./Common";
import { bySlug } from "./content";
import "./practice.css";

const materials = [
  ["Clay", "/images/muru/08-detail-clay-foot.webp", "The two circles pressed into the foot of a stoneware bowl"],
  ["Kraft paper", "/images/muru/13-brand-wrap.webp", "A wrapped cup with the same circles stamped above the twine"],
  ["Linen", "/images/muru/14-brand-tag.webp", "MURU’s overlapping circles printed on a linen tag"],
];

const stages = [
  {
    name: "Direction",
    shot: "/images/folk-solstice/C3-life-ingredients.webp",
    alt: "Four bottles with fresh ginger, citrus, herbs and fruit",
    caption: "The ingredients behind each flavour",
    copy: "FOLK had twelve weeks to sell its summer collection. We wanted people to recognise each flavour at a glance, so we started with the colours of the fruit and herbs in each drink.",
  },
  {
    name: "Design",
    shot: "/images/folk-solstice/B4-pkg-label-art.webp",
    alt: "Four prints of the botanical label illustrations, each in its own colour",
    caption: "One label layout, four botanical drawings",
    copy: "We paired each colour with a botanical drawing. We kept the border, type and position of the illustration fixed so the four bottles would read as a family on the shelf.",
  },
  {
    name: "Production",
    shot: "/images/folk-solstice/B2-pkg-collection.webp",
    alt: "The full SOLSTICE range with the four labels wrapped around glass bottles",
    caption: "The collection for the wholesale catalogue",
    copy: "A flat drawing changes when it wraps around glass. We checked how much of each illustration would stay in view from the front, then made product images for the shop and wholesale catalogue.",
  },
  {
    name: "Rollout",
    shot: "/images/folk-solstice/C1-life-table.webp",
    alt: "Bottles chilling in an ice bucket on a sunny garden table",
    caption: "The summer campaign for the website",
    copy: "We framed the garden scene wide for the homepage and brought the bottles closer for social posts. FOLK received fifteen images, organised by where the team would use them.",
  },
];

function jump(id, reduced) {
  const node = document.getElementById(id);
  if (!node) return;
  node.focus({ preventScroll: true });
  node.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

function Process({ go }) {
  const [step, setStep] = useState(0);
  const stage = stages[step];
  return (
    <section className="practice-process process-block" id="practice-process" tabIndex={-1} aria-labelledby="practice-process-title">
      <header className="practice-section-head">
        <h2 id="practice-process-title">Our <em>process</em></h2>
        <More go={go} to="/services">Our services</More>
      </header>
      <div className="practice-process-grid">
        <div className="practice-steps process-steps">
          {stages.map(({ name, copy }, i) => (
            <section key={name}>
              <h3>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  aria-controls={"process-" + i}
                  aria-expanded={i === step}
                  aria-disabled={i === step}
                >
                  <span>{number(i + 1)}</span>{name}
                  <Icon name={i === step ? "Minus" : "Plus"} />
                </button>
              </h3>
              <p hidden={i !== step} id={"process-" + i}>{copy}</p>
            </section>
          ))}
        </div>
        <figure className="practice-stage">
          <Link go={go} to="/work/folk-solstice" aria-label="View FOLK × SOLSTICE">
            <div className="practice-stage-photo" data-stage={stage.name}>
              <img key={step} src={stage.shot} alt={stage.alt} loading="lazy" decoding="async" />
            </div>
          </Link>
          <figcaption>
            <span aria-live="polite">{stage.caption}</span>
            <More go={go} to="/work/folk-solstice">FOLK × SOLSTICE</More>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Studio({ go }) {
  const reduced = useReducedMotion();
  return (
    <article className="practice-page practice-studio">
      <header className="practice-desk">
        <img src="/images/cover/flatlay.webp" alt="Paper samples, proofs and packaging laid out on a black worktable" fetchPriority="high" />
        <div className="practice-desk-copy">
          <h1>Studio</h1>
          <p>Lattice Visual is an independent brand design studio in London.</p>
        </div>
        <button className="practice-skip" type="button" onClick={() => jump("practice-process", reduced)}>
          Our process <Icon name="ArrowDown" />
        </button>
      </header>

      <section className="practice-approach" aria-labelledby="practice-approach-title">
        <div className="practice-approach-intro">
          <div>
            <h2 id="practice-approach-title">Where does a potter <em>sign a bowl?</em></h2>
          </div>
          <div className="practice-essay">
            <p>We design identities, packaging and campaigns with founders and their teams. We start by looking closely at what they make.</p>
            <p>For MURU, a Helsinki ceramics studio, we turned a bowl over. Two overlapping circles fit inside its foot. The lines had to hold their shape in soft clay and stay legible on a small linen tag.</p>
            <More go={go} to="/work">Explore our work</More>
          </div>
        </div>
        <div className="practice-materials">
          {materials.map(([name, src, alt]) => (
            <figure key={name}>
              <Link go={go} to="/work/muru" aria-label={"View MURU in " + name.toLowerCase()}>
                <img src={src} alt={alt} loading="lazy" decoding="async" />
              </Link>
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
        <More go={go} to="/work/muru">View MURU</More>
      </section>

      <Process go={go} />
    </article>
  );
}

// Each service shows three different applications of the same design decision.
const examples = [
  {
    slug: "atlan",
    nav: "Identity",
    title: "Brand identity",
    cover: "/images/atlan/07-detail-brass-hardware.webp",
    description: "We draw a mark, choose type and colour, and test the combination at the smallest and largest sizes your team will use.",
    includes: ["Wordmarks and symbols", "Typography and colour palettes", "Brand guidelines"],
    note: "For ATLAN, the cord and globe of a pendant became a line and a circle. The same two shapes fit in the corner of a specification card.",
    images: [
      ["Pendant", "/images/atlan/10-lifestyle-dining.webp", "A glowing paper globe suspended above a dining table"],
      ["Symbol", "/images/atlan/01-logo-dark.webp", "ATLAN’s cord and globe reduced to two shapes on charcoal"],
      ["Stationery", "/images/atlan/14-brand-card.webp", "The pendant symbol at the top of a textured ivory card"],
    ],
  },
  {
    slug: "morrow-coffee",
    nav: "Direction",
    title: "Brand direction",
    cover: "/images/morrow-coffee/B3_cup_sleeve.webp",
    description: "We look at who you want to reach and what they already buy. Together we decide how to position the brand, what to call it and which visual idea to build on.",
    includes: ["Positioning and brand story", "Naming", "Art direction"],
    note: "The rim of a coffee cup gave Morrow a ring. On the café sign it catches the eye from across the street. On the loyalty card it becomes a place to stamp.",
    images: [
      ["Shopfront", "/images/morrow-coffee/C1_cafe_facade.webp", "The Morrow ring above the café entrance"],
      ["Cup", "/images/cover/morrow.webp", "A white ring on the dark takeaway cup"],
      ["Loyalty card", "/images/morrow-coffee/D3_loyalty_stamp_card.webp", "Rows of rings on Morrow Coffee loyalty cards"],
    ],
  },
  {
    slug: "yoso",
    nav: "Packaging",
    title: "Packaging & product visuals",
    cover: "/images/yoso/12-label-detail.webp",
    description: "We design the pack around how people choose and use the product. We plan the images for your shop alongside the artwork, while there’s still time to change both.",
    includes: ["Labels, cartons and gift sets", "Product renders and texture studies", "Online shop imagery"],
    note: "A drop of serum inspired YŌSO’s mark. It appears in ink on the bottle, in relief on the lid and in a close-up of the formula itself.",
    images: [
      ["Range", "/images/yoso/07-packaging-set.webp", "The YŌSO range in amber glass and ivory packaging"],
      ["Lid", "/images/yoso/09-render-02.webp", "The drop mark pressed into an ivory cream jar lid"],
      ["Formula", "/images/yoso/16-ecom-02.webp", "A drop of amber serum above a pool of the formula"],
    ],
  },
  {
    slug: "kiko-home",
    nav: "Campaigns",
    title: "Campaigns & communication",
    cover: "/images/kiko-home/C1_shopping_bag.webp",
    description: "We develop the campaign idea and adapt it to each place people will see it. Your team gets finished artwork and templates for the next release.",
    includes: ["Campaign concepts and key visuals", "Retail displays and outdoor advertising", "Social templates"],
    note: "For Kiko Home, a single cut in a square connects a street poster to a product tag. The square also sets the proportions of the social layouts.",
    images: [
      ["Street", "/images/cover/kiko.webp", "Kiko Home’s graphic poster at a bus shelter"],
      ["Tags", "/images/kiko-home/C2_hang_tag_family.webp", "The same square mark on a set of product tags"],
      ["Social", "/images/kiko-home/E3_instagram_grid_preview.webp", "Campaign imagery and squares arranged in a social grid"],
    ],
  },
];

function Service({ example, index, go }) {
  const [view, setView] = useState(0);
  const { slug, title, description, includes, note, images } = example;
  const project = bySlug[slug].title;
  const route = "/work/" + slug;
  const [, src, alt] = images[view];
  return (
    <section className="practice-service service-chapter" id={"s" + index} aria-labelledby={"chapter-" + index} tabIndex={-1}>
      <div className="practice-offer">
        <h2 id={"chapter-" + index}>{title}</h2>
        <p>{description}</p>
        <ul aria-label="Deliverables">{includes.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="practice-offer-note">{note}</p>
        <More go={go} to={route}>View {project}</More>
      </div>
      <figure className="practice-samples">
        <Link go={go} to={route} className="practice-sample cap-image" id={"sample-" + index} aria-label={"View " + project}>
          <img key={src} src={src} alt={alt} loading={index ? "lazy" : "eager"} decoding="async" />
        </Link>
        <figcaption>
          <div className="practice-views" role="group" aria-label={"Examples from " + project}>
            {images.map(([label], i) => (
              <button type="button" key={label} onClick={() => setView(i)} aria-pressed={i === view} aria-controls={"sample-" + index}>{label}</button>
            ))}
          </div>
          <span className="sr-only" aria-live="polite">{alt}</span>
        </figcaption>
      </figure>
    </section>
  );
}

export function Services({ go }) {
  const reduced = useReducedMotion();
  return (
    <article className="practice-page practice-services">
      <header className="practice-heading">
        <h1>Services</h1>
        <p>We help founders build a new brand and established teams launch their next product.</p>
      </header>
      <nav className="practice-jump service-nav" aria-label="Jump to a service">
        {examples.map(({ nav, cover }, i) => (
          <button type="button" key={nav} onClick={() => jump("s" + i, reduced)}>
            <span className="practice-swatch"><img src={cover} alt="" decoding="async" /></span>
            <span className="practice-jump-caption">{nav}<Icon name="ArrowDown" /></span>
          </button>
        ))}
      </nav>
      {examples.map((item, i) => <Service go={go} key={item.slug} example={item} index={i} />)}
    </article>
  );
}
