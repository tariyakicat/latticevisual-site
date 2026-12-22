import { bySlug } from "../src/content.js";

const origin = "https://latticevisual.com";
const languages = { en: "en-GB", zh: "zh-Hans" };
const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
export const route = (lang, slug) => "/" + lang + "/blog" + (slug ? "/" + slug : "");
const arrow = '<span class="blog-arrow" aria-hidden="true">↗</span>';
const fallback = "/images/cover/lattice-fold.webp";

function switcher(lang, slug) {
  return `<nav class="blog-switch" aria-label="${lang === "zh" ? "切换语言" : "Language"}">
    ${[["en","English"],["zh","中文"]].map(([code,name]) =>
      `<a href="${route(code,slug)}" lang="${languages[code]}"${lang === code ? ' aria-current="page"' : ""}>${name}</a>`
    ).join("")}</nav>`;
}

function picture(post, lazy = false) {
  return `<div class="blog-art"><img src="${post.image || fallback}" alt="${escape(post.alt || "")}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}></div>`;
}

function byline(post, includeAuthor = false) {
  const date = new Intl.DateTimeFormat(languages[post.lang], { dateStyle:"long", timeZone:"UTC" }).format(new Date(post.date));
  return `<div class="blog-meta"><span>${escape(post.topic)}</span>
    <time datetime="${post.date}">${date}</time>${includeAuthor ? "<span>" + escape(post.author) + "</span>" : ""}</div>`;
}

function indexPage(lang, list) {
  const zh = lang === "zh";
  const heading = `<header class="blog-top"><h1>${zh ? "博客" : "Blog"}</h1>${switcher(lang)}</header>`;
  const items = list.map((post,i) =>
    `<a class="${i ? "blog-row" : "blog-lead"}" href="${route(lang,post.slug)}">
      ${picture(post, i !== 0)}
      <div class="blog-summary">${byline(post)}
        <h2>${escape(post.title)}</h2>
        <p>${escape(post.excerpt)}</p>
        <span class="blog-cta">${zh ? "阅读全文" : "Read article"} ${arrow}</span>
      </div>
    </a>`);
  if (!items.length) {
    return heading + `<section class="blog-lead blog-empty">
      <div class="blog-art"><img src="/images/cover/flatlay.webp" alt=""></div>
      <div class="blog-summary">
        <h2>${zh ? "从工作室手记读起" : "From the <em>Journal</em>"}</h2>
        <p>${zh ? "首篇双语文章正在准备中。你可以先读读工作室关于品牌识别、包装和产品摄影的英文手记。" :
           "Our first bilingual guide is in progress. Meanwhile, explore our studio notes on identity, packaging and product imagery."}</p>
        <a href="/news" class="blog-cta">${zh ? "阅读英文手记" : "Read the Journal"} ${arrow}</a>
      </div>
    </section>`;
  }
  return heading + items[0] + (items.length > 1 ?
    `<section class="blog-archive"><h2>${zh ? "往期文章" : "Earlier articles"}</h2>${items.slice(1).join("")}</section>` : "");
}

function articlePage(post) {
  const { lang, slug, html, related } = post;
  const zh = lang === "zh";
  const sections = [];
  // Use only the checked Markdown renderer's HTML here. Do not interpolate raw source.
  const prose = html.replace(/<h2>(.*?)<\/h2>/gs, (_, inner) => {
    const id = "section-" + (sections.length + 1);
    sections.push(`<a href="#${id}">${inner.replace(/<[^>]*>/g, "")}</a>`);
    return `<h2 id="${id}" tabindex="-1">${inner}</h2>`;
  });
  const project = related && bySlug[related.slice(6)];
  const back = `<a class="blog-back" href="${route(lang)}"><span aria-hidden="true">←</span> ${zh ? "博客" : "Blog"}</a>`;
  return `<article>
    <div class="blog-bar">${back}${switcher(lang,slug)}</div>
    <header class="blog-hero">
      <div>${byline(post,true)}<h1>${escape(post.title)}</h1><p>${escape(post.excerpt)}</p></div>
      ${picture(post)}
    </header>
    <div class="blog-reading">
      <nav class="blog-guide" aria-label="${zh ? "文章目录" : "Contents"}">
        <strong>${zh ? "文章目录" : "In this article"}</strong>${sections.join("")}
      </nav>
      <div class="blog-prose">${prose}</div>
    </div>
    <div class="blog-end">${back}
      ${project ? `<a href="${related}">${zh ? "相关案例" : "Related work"} &nbsp; ${escape(zh ? project.title : project.title.replace(/\s*\p{Script=Han}+/gu, ""))} ${arrow}</a>` : ""}
    </div>
  </article>`;
}

export function buildPages(posts) {
  const pages = new Map();
  for (const lang of Object.keys(languages)) {
    const list = posts.filter(p => p.lang === lang);
    const zh = lang === "zh";
    const title = zh ? "设计博客" : "Design Blog";
    const description = zh ? "面向品牌团队的设计指南，涵盖品牌识别、包装、产品视觉和新品上市。" :
      "Practical advice on brand identity, packaging, product imagery and campaign design for consumer brands.";
    pages.set(route(lang), { lang, title, description, html:indexPage(lang,list), noindex:!list.length });
    for (const post of list) {
      pages.set(route(lang,post.slug), { lang, title:post.seoTitle, description:post.description,
        html:articlePage(post), post });
    }
    const missing = zh ? "未找到文章" : "Article not found";
    pages.set(route(lang,"404"), { lang, title:missing, description:missing, noindex:true, missing:true,
      html:`<section class="not-found"><h1>${missing}</h1><a href="${route(lang)}">← ${zh ? "返回博客" : "Back to Blog"}</a></section>` });
  }
  return pages;
}

export function documentFor(page, shell) {
  const {lang, post, noindex, missing, html} = page;
  const zh = lang === "zh";
  const title = escape(page.title) + " | Lattice Visual";
  const description = escape(page.description);
  const image = origin + (post?.image || fallback);
  const url = origin + route(lang, post?.slug);
  const alternates = [["en","en"],["zh-Hans","zh"],["x-default","en"]].map(([key,code]) =>
    `<link rel="alternate" hreflang="${key}" href="${origin + route(code,post?.slug)}">`).join("\n    ");
  const schema = post && {
    "@context":"https://schema.org", "@type":"BlogPosting", headline:post.title, url, mainEntityOfPage:url,
    image, description:post.description, inLanguage:languages[lang], datePublished:post.date,
    author:{ "@type":"Organization", name:post.author, url:origin + "/" }
  };
  // Keep Vite's hashed CSS, module preloads and entry script. Do not inherit home metadata.
  const assets = shell.match(/<link\b[^>]+(?:stylesheet|preload)[^>]*>|<script\b[^>]*type="module"[^>]*>[\s\S]*?<\/script>/g);
  if (!assets?.some(a=>a.includes('type="module"'))) throw new Error("Missing Vite entry script");
  return `<!doctype html>
<html lang="${languages[lang]}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <meta name="description" content="${description}">
    <meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
    ${missing ? "" : `<link rel="canonical" href="${url}">
    ${alternates}
    <meta property="og:url" content="${url}">`}
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:type" content="${post ? "article" : "website"}">
    <meta property="og:locale" content="${zh ? "zh_CN" : "en_GB"}">
    <meta property="og:site_name" content="Lattice Visual">
    <meta property="og:image" content="${image}">
    <meta property="og:image:alt" content="${escape(post?.alt || "Lattice Visual")}">
    <meta name="twitter:card" content="summary_large_image">
    ${schema ? `<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<","\\u003c")}</script>` : ""}
    ${assets.join("\n    ")}
  </head>
  <body>
    <div id="root"><header class="mast"><a class="wordmark" href="/">Lattice Visual</a></header></div>
    <main id="main" class="blog-page" tabindex="-1">${html}</main>
    <div id="blog-footer"><noscript><a href="/contact">${zh ? "联系工作室" : "Contact the studio"}</a></noscript></div>
  </body>
</html>`;
}

export function sitemapFor(pages, base) {
  const rows = [...pages].filter(([,page])=>!page.noindex).map(([path])=>
    `  <url><loc>${origin}${path}</loc></url>\n`).join("");
  if (!base.includes("</urlset>")) throw new Error("Missing sitemap root");
  return base.replace("</urlset>",rows + "</urlset>");
}
