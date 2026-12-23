import React, { useEffect, useRef, useState } from "react";
import { Icon, Link } from "../Common";
import { codes, colours, counts, drawBoard, order, rows } from "./board.js";
import { screenLibrary } from "./screens.js";
import "./beads.css";

const icon = "/images/lattice-beads/icon.svg";
// All seven views reference the same artwork, generated from the local tulip pattern.
const definitions = { __html: screenLibrary(rows) };
const gallery = [
  ["focus", "Full pattern with F19 selected", "540 1200", "Isolate one colour."],
  ["progress", "Three checked red beads and 128 remaining", "540 1200", "Count each run from one."],
  [
    "paired",
    "Connected light board with the matching pattern and controls",
    "712 772",
    "Send the pattern to the board.",
  ],
  ["library", "Pattern library", "600 1300"],
  ["stock", "Bead inventory", "600 1300"],
  ["scan", "Pattern recognition", "600 1300"],
  ["connect", "Smart board connection", "600 1300"],
].map(([id, alt, size, caption]) => ({
  id,
  alt,
  caption,
  art: (
    <svg key={id} role="img" aria-label={alt} className="mock" viewBox={"0 0 " + size}>
      <use href={"#lb-" + id} />
    </svg>
  ),
}));

function ConnectedBoard() {
  const canvas = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    drawBoard(canvas.current, active);
  }, [active]);
  const count = (codes[active] || "Full pattern") + " · " + counts[active] + " beads";
  return (
    <section className="feature gutter">
      <div className="interactive">
        <div className="explain">
          <div className="kicker">01 &nbsp; / &nbsp; Connected board</div>
          <h2>
            Follow the <em>light.</em>
          </h2>
          <p className="body">
            Choose a colour in the app and the board lights up just the pegs you need. Try F19 for the petals,
            then A08 for the four stars.
          </p>
          <div className="swatches">
            <div className="palette" role="group" aria-label="Bead colours">
              {order.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={active === k}
                  onClick={() => setActive(active === k ? 0 : k)}
                >
                  <i aria-hidden="true" style={{ "--sw": colours[k] }} />
                  {codes[k]}
                </button>
              ))}
            </div>
            <div className="readout">
              <output aria-live="polite">{count}</output>
              <button type="button" className="reset" disabled={!active} onClick={() => setActive(0)}>
                Show all
              </button>
            </div>
          </div>
        </div>
        <figure className="board">
          <canvas ref={canvas} width="1050" height="1050" role="img" aria-label={count} />
          <figcaption>35 × 35 grid</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Screen({ image, open }) {
  const button = (
    <button className="zoom" type="button" aria-label={"Enlarge " + image.alt} onClick={open}>
      {image.art}
    </button>
  );
  if (!image.caption) return button;
  return (
    <figure>
      <div className={image.id === "paired" ? "hardware" : "screen"}>{button}</div>
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}

export default function BeadsStory({ study, lead, go, Lightbox }) {
  const intro = useRef(null);
  const [index, setIndex] = useState(null);
  function readStory() {
    intro.current.focus({ preventScroll: true });
    intro.current.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }
  const screens = gallery.map((image, i) => <Screen key={image.id} image={image} open={() => setIndex(i)} />);
  return (
    <div className="beads">
      <div aria-hidden="true" className="definitions" dangerouslySetInnerHTML={definitions} />
      <header className="cover">
        <div className="covercopy">
          <div className="edge">
            <Link to="/work" go={go} className="back">
              <Icon name="ArrowLeft" />
              <span>All work</span>
            </Link>
            <span>{study.year}</span>
          </div>
          <div className="hed">
            <div className="product">
              <img alt="" src={icon} />
              <span>{study.title}</span>
            </div>
            <h1>
              One colour
              <br />
              <em>at a time.</em>
            </h1>
          </div>
          <div className="edge">
            <span>Brand identity &nbsp;·&nbsp; Digital product &nbsp;·&nbsp; Launch</span>
            <button type="button" className="go" aria-label="Read the case study" onClick={readStory}>
              <Icon name="ArrowDown" />
            </button>
          </div>
        </div>
        <img
          className="scene"
          width="1560"
          height="1310"
          fetchPriority="high"
          src={study.coverImage}
          alt="The same tulip on the phone and the pegboard"
        />
      </header>
      <section className="intro gutter" ref={intro} tabIndex={-1}>
        <div className="meta">
          <dl>
            <div>
              <dt>Project</dt>
              <dd>{study.title}</dd>
            </div>
            <div>
              <dt>Sector</dt>
              <dd>{study.sector[0]}</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>{study.services.join(", ")}</dd>
            </div>
          </dl>
          <a className="more" href="https://beads.latticevisual.com/" target="_blank" rel="noopener">
            <span>Visit Lattice Beads</span>
            <Icon name="ArrowUpRight" />
          </a>
        </div>
        <div>
          <p className="lead">{lead}</p>
          <p className="body">
            We designed the brand and app for Lattice Beads, a platform for making fuse bead patterns. Each
            time the tweezers leave the board, the app keeps track of the colour, the count and the next place
            to look.
          </p>
        </div>
      </section>
      <ConnectedBoard />
      <section className="chapter gutter">
        <div className="split">
          <div className="kicker">02 &nbsp; / &nbsp; App design</div>
          <div>
            <h2>
              Three down. <em>128 to go.</em>
            </h2>
            <p className="body">
              The tulip uses 131 red F19 beads. Zoom in and each run of red starts at one. Tick off three
              beads and the strip at the bottom reads 128. The next colour is already under your thumb.
            </p>
          </div>
        </div>
        <div className="proof">{screens.slice(0, 3)}</div>
      </section>
      <section className="identity gutter">
        <div className="split">
          <div className="kicker">03 &nbsp; / &nbsp; Identity &amp; launch</div>
          <div>
            <h2>
              A pegboard <em>you can peel.</em>
            </h2>
            <p className="body">
              A pixel heart sits on a dotted pegboard, its corner curling up like a sticker. The same grid
              runs to the edges of the launch artwork. Lime and pine green trade places as you swipe from one
              feature to the next.
            </p>
          </div>
        </div>
        <div className="brandart">
          <div className="badge">
            <img src={icon} alt="Lattice Beads app icon with its curled sticker corner" />
          </div>
          <div className="colourstudy" aria-label="Brand colours and dot grid">
            {["#203E32", "#D4EB8E", "#F7F8F4"].map((hex) => (
              <div key={hex}>
                <span>{hex}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="store">{screens.slice(3)}</div>
        <div className="edge">
          <a className="more" href="https://beads.latticevisual.com/studio" target="_blank" rel="noopener">
            <span>Explore the editor</span>
            <Icon name="ArrowUpRight" />
          </a>
        </div>
      </section>
      {index !== null && (
        <Lightbox title={study.title} initial={index} gallery={gallery} close={() => setIndex(null)} />
      )}
    </div>
  );
}
