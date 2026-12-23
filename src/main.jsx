import React, { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import "./styles.css";
import "./blog.css";
import { readPath, urlFor, More } from "./Common";
import { caseStudies, newsPosts, projects } from "./content";
import { Header, Footer, Search } from "./Frame";
import { Home, Portfolio } from "./Studio";
import { Services, Studio } from "./Practice";
import CasePage from "./Case";
import Journal from "./Journal";
import ContactPage from "./Contact";

// Blog pages have their own crawlable document. React enhances only the shared frame.
const blogFooter = document.getElementById("blog-footer");

function App() {
  const [path, setPath] = useState(readPath);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setSearchOpen(false);
      setPath(readPath());
    };
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !document.querySelector("dialog[open]")) {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onPopState);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onPopState);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (blogFooter) return;
    const resource = path.replace(/^\/journal(\/|$)/,"/news$1").replace(/^\/studio$/,"/about");
    const title = getPageTitle(resource);
    const description = getMetaDescription(resource);
    const canonicalUrl = new URL(getCanonicalPath(resource), "https://latticevisual.com").href;
    const imageUrl = new URL(getMetaImage(path), "https://latticevisual.com").href;

    document.title = title;
    setMetaContent("meta[name='description']", description);
    setMetaContent("meta[property='og:title']", title);
    setMetaContent("meta[property='og:description']", description);
    setMetaContent("meta[property='og:url']", canonicalUrl);
    setMetaContent("meta[property='og:image']", imageUrl);
    setMetaContent("meta[property='og:type']", path.startsWith("/news/") ? "article" : "website");
    setMetaContent("meta[name='twitter:title']", title);
    setMetaContent("meta[name='twitter:description']", description);
    setMetaContent("meta[name='twitter:image']", imageUrl);
    document.querySelector("link[rel='canonical']")?.setAttribute("href", canonicalUrl);
  }, [path]);

  function navigate(target) {
    if (blogFooter || /^\/(en|zh)\/blog(\/|$)/.test(target)) {
      window.location.assign(target);
      return;
    }
    if (target !== readPath()) {
      const destination = urlFor(target);
      // Local documents can change the fragment even when pushState is blocked.
      if (destination.startsWith("#")) window.location.hash = destination;
      else window.history.pushState({}, "", destination);
    }
    setPath(target);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  const [gallery,setGallery]=useState({view:"Grid",sector:"All",discipline:"All"});
  useLayoutEffect(()=>{
    if (blogFooter) return;
    window.scrollTo({top:0,behavior:"instant"});
    document.querySelector("main")?.focus({preventScroll:true});
  },[path]);

  const go=navigate;
  const openSearch=()=>setSearchOpen(true);
  function page(){
    if (path==="/") return <Home go={go}/>;
    if (path==="/work") return <Portfolio go={go} options={gallery} setOptions={setGallery} onSearch={openSearch}/>;
    if (path.startsWith("/work/") && projects.some(p=>p.slug===path.slice(6)))
      return <CasePage slug={path.slice(6)} caseStudies={caseStudies} projects={projects} go={go}/>;
    if (path==="/services") return <Services go={go}/>;
    if (path==="/about" || path==="/studio") return <Studio go={go}/>;
    if (path==="/news" || path==="/journal") return <Journal slug="" newsPosts={newsPosts} go={go}/>;
    if (/^\/(news|journal)\//.test(path) && newsPosts.some(p=>p.slug===getNewsSlugFromPath(path)))
      return <Journal slug={getNewsSlugFromPath(path)} newsPosts={newsPosts} go={go}/>;
    if (path==="/contact") return <ContactPage go={go}/>;
    return <section className="not-found"><h1>Page not found.</h1><More go={go} to="/work">Browse all work</More></section>;
  }
  const footer = <Footer path={path} go={go} onSearch={openSearch}/>;
  return <MotionConfig reducedMotion="user">
    <div className="site-shell">
      <Header path={path} go={go} onSearch={openSearch}/>
      {blogFooter ? createPortal(footer, blogFooter) : <>
        <main key={path} id="main" tabIndex={-1}>{page()}</main>
        {footer}
      </>}
      {searchOpen && <Search go={go} onDismiss={()=>setSearchOpen(false)}/>}
    </div>
  </MotionConfig>;
}

function getNewsSlugFromPath(path) {
  return path.replace(/^\/(news|journal)\//, "");
}

function getPageTitle(path) {
  if (path === "/work") return "Work | Lattice Visual";
  if (path.startsWith("/work/")) {
    const slug = path.replace("/work/", "");
    const caseStudy = caseStudies.find((item) => item.slug === slug);
    return `${caseStudy?.title || "Case Study"} | Lattice Visual`;
  }
  if (path === "/services") return "Services | Lattice Visual";
  if (path === "/about") return "Studio | Lattice Visual";
  if (path.startsWith("/news/")) {
    const post = newsPosts.find((item) => item.slug === getNewsSlugFromPath(path));
    return `${post?.title || "News"} | Lattice Visual`;
  }
  if (path === "/news") return "Journal | Lattice Visual";
  if (path === "/contact") return "Contact | Lattice Visual";
  return "Lattice Visual | Brand Visualization Studio";
}

function setMetaContent(selector, content) {
  document.querySelector(selector)?.setAttribute("content", content);
}

function getCanonicalPath(path) {
  return path === "/" ? "/" : path.replace(/\/$/, "");
}

function getMetaImage(path) {
  if (path.startsWith("/work/")) {
    const slug = path.replace("/work/", "");
    return caseStudies.find((item) => item.slug === slug)?.coverImage || "/images/cover/lattice-fold.webp";
  }

  return "/images/cover/lattice-fold.webp";
}

function getMetaDescription(path) {
  if (path === "/work") {
    return "Selected brand identity, digital product design, packaging, product visualization and campaign work by Lattice Visual.";
  }

  if (path.startsWith("/work/")) {
    const slug = path.replace("/work/", "");
    return caseStudies.find((item) => item.slug === slug)?.intro || "A brand visualization case study by Lattice Visual.";
  }

  if (path === "/services") {
    return "Brand identity, brand direction, packaging, product visualization and campaign design services from Lattice Visual.";
  }

  if (path === "/about") {
    return "About Lattice Visual, a brand visualization studio helping emerging consumer brands build clear, useful visual systems.";
  }

  if (path === "/contact") {
    return "Contact Lattice Visual to discuss brand identity, packaging, product visualization or campaign design.";
  }

  if (path.startsWith("/news/")) {
    const post = newsPosts.find((item) => item.slug === getNewsSlugFromPath(path));
    return post?.metaDescription || "Articles on brand identity, packaging, product visuals and campaign design from Lattice Visual.";
  }

  if (path === "/news") {
    return "Articles on brand identity, packaging, product visuals and campaign design for emerging consumer brands.";
  }

  return "Lattice Visual is a brand visualization studio for identity, packaging, product visuals and campaign design.";
}

createRoot(document.getElementById("root")).render(<App />);
