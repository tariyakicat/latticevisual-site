import { readFileSync, statSync } from "node:fs";
import { deepStrictEqual, ok } from "node:assert/strict";
import { parse, parseFragment } from "parse5";
import { readBlog } from "./blog-content.mjs";

const origin = "https://latticevisual.com";
const read = file => readFileSync(file, "utf8");
const attr = (node, key) => node.attrs?.find(a => a.name === key)?.value;
const text = node => node.value ?? node.childNodes.map(text).join("");
const words = node => text(node).replace(/\s+/g, " ").trim();
function all(node, tag, attrs = {}) {
  const found = [];
  function visit(n) {
    if (n.tagName === tag && Object.entries(attrs).every(([k, v]) => attr(n, k) === v)) found.push(n);
    n.childNodes?.forEach(visit);
  }
  visit(node);
  return found;
}
function one(node, tag, attrs) {
  const hits = all(node, tag, attrs);
  ok(hits.length === 1, `Expected one <${tag}> ${JSON.stringify(attrs || {})}, found ${hits.length}`);
  return hits[0];
}

function checkPage(post, index) {
  const { lang, slug } = post;
  const code = lang === "en" ? "en-GB" : "zh-Hans";
  const route = locale => `/${locale}/blog${index ? "" : "/" + slug}`;
  const file = "dist" + route(lang) + ".html";
  const canonical = origin + route(lang);
  const equal = (got, expected, key) => deepStrictEqual(got, expected, key + " mismatch");
  try {
    const doc = parse(read(file));
    const head = one(doc, "head"), main = one(doc, "main");
    const meta = property => attr(one(head, "meta", { property }), "content");
    const title = words(one(head, "title"));
    const desc = attr(one(head, "meta", { name: "description" }), "content");
    equal(attr(one(doc, "html"), "lang"), code, "lang");
    equal(attr(one(head, "link", { rel: "canonical" }), "href"), canonical, "canonical");
    for (const [hreflang, locale] of [["en", "en"], ["zh-Hans", "zh"], ["x-default", "en"]]) {
      equal(attr(one(head, "link", { rel: "alternate", hreflang }), "href"), origin + route(locale), hreflang);
    }
    ok(!all(head, "meta", { name: "robots" }).some(n => /noindex|\bnone\b/i.test(attr(n, "content"))), "Unexpected noindex");
    ok(title && desc && meta("og:title") && meta("og:description") && meta("og:image"), "Missing page or Open Graph metadata");
    equal(meta("og:url"), canonical, "og:url");
    equal(meta("og:type"), index ? "website" : "article", "og:type");
    equal(words(one(main, "h1")), index ? (lang === "en" ? "Blog" : "博客") : post.title, "headline");
    const link = href => ok(all(doc, "a", { href }).length, "Missing link to " + href);
    link(route(lang === "en" ? "zh" : "en"));
    if (index) {
      link(`/${lang}/blog/${slug}`);
      ok(words(main).includes(post.title), "Index missing article title");
      return;
    }
    link(`/${lang}/blog`);
    equal(title, post.seoTitle + " | Lattice Visual", "title");
    equal(desc, post.description, "description");
    const article = one(main, "article");
    const prose = all(article, "div").find(n => attr(n, "class")?.split(/\s+/).includes("blog-prose"));
    ok(prose, "Missing article body (.blog-prose)");
    const expected = parseFragment(post.html);
    equal(words(prose), words(expected), "article text");
    const links = root => all(root, "a").map(a => attr(a, "href"));
    equal(links(prose), links(expected), "article links");
    if (post.related) link(post.related);
    if (post.image) {
      ok(all(article, "img", { src: post.image, alt: post.alt }).length, "Missing article image or alt text");
      ok(statSync("dist" + post.image).size > 0, "Empty image asset");
    }
    const data = all(head, "script", { type: "application/ld+json" })
      .map(n => JSON.parse(text(n))).filter(d => d?.["@type"] === "BlogPosting");
    ok(data.length === 1, "Expected one BlogPosting JSON-LD block");
    const [entry] = data;
    equal(entry.author?.name, post.author, "JSON-LD author");
    equal(entry.datePublished, post.date, "JSON-LD datePublished");
    equal(entry.inLanguage, code, "JSON-LD inLanguage");
    equal(entry.url, canonical, "JSON-LD url");
    equal(entry.headline, post.title, "JSON-LD headline");
  } catch (err) {
    throw new Error(file + ": " + err.message, { cause: err });
  }
}

function checkSitemap(posts) {
  const urls = file => Array.from(read(file).matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g), m => m[1]);
  const expected = [...urls("public/sitemap.xml"), origin + "/en/blog", origin + "/zh/blog",
    ...posts.map(p => `${origin}/${p.lang}/blog/${p.slug}`)];
  const actual = urls("dist/sitemap.xml");
  const missing = expected.find(url => !actual.includes(url));
  ok(!missing, "dist/sitemap.xml: missing " + missing);
  deepStrictEqual(actual.sort(), expected.sort(), "dist/sitemap.xml: duplicate or unexpected URLs");
}

try {
  const [slug, option, ...extra] = process.argv.slice(2);
  ok(slug && !extra.length && (!option || option === "--dist"), "Usage: node scripts/check-blog-post.mjs <slug> [--dist]");
  const posts = readBlog();
  const pair = posts.filter(post => post.slug === slug);
  ok(pair.length === 2, "content/blog: no bilingual pair for " + slug);
  if (option === "--dist") {
    for (const post of pair) {
      checkPage(post, true);
      checkPage(post, false);
    }
    checkSitemap(posts);
  }
  console.log("1/1 slugs passed");
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
