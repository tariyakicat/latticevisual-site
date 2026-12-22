import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import MarkdownIt from "markdown-it";
import { parse } from "yaml";
import { projects, newsPosts } from "../src/content.js";

const fields = ["slug", "lang", "date", "title", "seoTitle", "description", "excerpt", "topic", "query", "type", "author"];
const optional = ["image", "alt", "related"];
const cases = projects.map(p => "/work/" + p.slug);
const site = "https://latticevisual.com";
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const hasHan = text => /\p{Script=Han}/u.test(text);
const read = file => readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const check = (ok, message) => { if (!ok) throw new Error(message); };

// Match the portfolio image generator's inputs so the source check works before the first build.
function imageCatalogue(root) {
  const src = join(root, "src");
  const images = new Set();
  for (const file of readdirSync(src).filter(name => /\.jsx?$/.test(name))) {
    const code = read(join(src, file));
    for (const [url] of code.matchAll(/\/images\/[\w-]+\/[\w.-]+\.webp/g)) images.add(url);
  }
  return path => {
    if (!/^\/images\/[\w-]+\/[\w-][\w.-]*\.webp$/.test(path)) return false;
    const file = join(root, "public", path);
    const exists = p => statSync(p, { throwIfNoEntry: false })?.isFile();
    if (path.startsWith("/images/cover/")) return exists(file);
    return images.has(path) && [".jpg", ".jpeg", ".png"].some(ext => exists(file.slice(0, -5) + ext));
  };
}

function metadata(raw, lang, slug, validImage) {
  const post = parse(raw, { maxAliasCount: 0, onWarning: error => { throw error; } });
  check(post && typeof post === "object" && !Array.isArray(post), "Expected a YAML mapping");
  for (const key of new Set([...fields, ...Object.keys(post)])) {
    check(fields.includes(key) || optional.includes(key), "Unknown field " + key);
    const value = post[key];
    check(typeof value === "string" && value.trim() && value === value.trim() && !/[<>|\p{Cc}]/u.test(value),
      key + " must be plain, single-line text without angle brackets or pipes");
  }
  check(post.lang === lang, "lang must match " + lang);
  check(slug !== "404", "404 is reserved for missing articles");
  check(post.slug === slug && slugPattern.test(slug), "slug must match the lowercase, hyphenated filename");
  const date = new Date(post.date + "T00:00:00Z");
  check(/^\d{4}-\d{2}-\d{2}$/.test(post.date) && !isNaN(+date) && date.toISOString().startsWith(post.date),
    "date must be a valid UTC day (YYYY-MM-DD)");
  check(["guide", "comparison", "checklist", "case-note"].includes(post.type), "Unknown article type");
  check(post.author === "Lattice Visual", "author must be Lattice Visual");
  check(!post.related || cases.includes(post.related), "related must be a published /work case");
  check(Boolean(post.image) === Boolean(post.alt), "image and alt must appear together");
  check(!post.image || validImage(post.image), "image must be an existing portfolio WebP or cover");
  for (const key of ["title", "seoTitle", "description", "excerpt", "topic", "query", "alt"]) {
    if (post[key]) check(hasHan(post[key]) === (lang === "zh"), key + " must be in " + lang);
  }
  return post;
}

function sourceURL(href, routes) {
  check(!/[\\\s]|%(?:2e|2f|5c)|(?:^|\/)\.{1,2}(?:[/?#]|$)/i.test(href), "Unsafe link " + href);
  check(/^\/(?!\/)|^https:\/\/[^/]/.test(href), "Use a root-relative path or HTTPS link: " + href);
  const url = new URL(href, site);
  check(!url.username && !url.password, "Credentials not allowed in links");
  if (url.hostname.replace(/^www\./, "") === "latticevisual.com") {
    check(url.origin === site && routes.has(url.pathname) && !url.hash && !url.search, "Unknown site link " + href);
    return;
  }
  check(url.hostname.includes(".") && !url.hostname.endsWith("."), "Invalid source hostname " + href);
  return url;
}

const md = new MarkdownIt({ html: false, linkify: false });
// Markdown normally turns unsupported protocols into inert text. Fail the draft instead.
const allowed = md.validateLink;
md.validateLink = href => {
  check(allowed(href), "Unsupported link protocol");
  return true;
};

function article(body, lang, routes) {
  check(!/<(?:\/?[a-z][\w-]*(?:\s[^>]*)?\/?|![^>]*|\?[^>]*)>/i.test(body), "Raw HTML is not permitted");
  const tokens = md.parse(body, {});
  check(tokens[0]?.type === "paragraph_open" && tokens.some(t => t.type === "heading_open" && t.tag === "h2"),
    "Open with a paragraph and include a ## heading");
  const sources = new Set(), publishers = new Set();
  let text = "";
  for (const block of tokens) {
    if (block.type === "heading_open") check(["h2", "h3"].includes(block.tag), "Use ## or ### headings");
    for (const part of block.children || []) {
      check(part.type !== "image", "Set image and alt in front matter instead of using inline images");
      if (part.type === "text") text += part.content;
      if (part.type !== "link_open") continue;
      const url = sourceURL(part.attrGet("href"), routes);
      if (!url) continue;
      sources.add(url.href);
      publishers.add(url.hostname.replace(/^www\./, ""));
    }
  }
  check(hasHan(text) === (lang === "zh"), "Body language does not match " + lang);
  check(publishers.size >= 2, "Cite at least two independent HTTPS sources in the body");
  return { html: md.renderer.render(tokens, md.options, {}), sources: [...sources] };
}

function checkLedger(file, pairs) {
  const rows = read(file).split("\n").map(line => line.trim()).filter(line => line.startsWith("|"));
  const [header, separator, ...entries] = rows.map(line => {
    const cells = line.slice(1, -1).split("|").map(s => s.trim());
    check(line.endsWith("|") && cells.length === 8, "topics.md needs eight columns with outer pipes");
    return cells;
  });
  check(header?.join("|") === "Date|Slug|English title|Chinese title|English query|Chinese query|Type|Sources" &&
    separator?.every(cell => /^:?-{3,}:?$/.test(cell)), "topics.md has an invalid table header");
  const seen = new Set();
  for (const [date, slug, titleEn, titleZh, queryEn, queryZh, type, urls] of entries) {
    check(pairs.has(slug) && !seen.has(slug), "topics.md unknown or duplicate slug " + slug);
    const { en, zh } = pairs.get(slug);
    check(date === en.date && titleEn === en.title && titleZh === zh.title &&
      queryEn === en.query && queryZh === zh.query && type === en.type, "topics.md metadata mismatch for " + slug);
    const sources = [...new Set([...en.sources, ...zh.sources])].sort();
    check(urls.split(/\s+/).sort().join(" ") === sources.join(" "), "topics.md source mismatch for " + slug);
    seen.add(slug);
  }
  for (const slug of pairs.keys()) check(seen.has(slug), "topics.md missing row for " + slug);
}

export function readBlog(root = process.cwd()) {
  const dir = join(root, "content/blog");
  const routes = new Set(["/", "/about", "/services", "/contact", "/work", "/news", "/en/blog", "/zh/blog",
    ...cases, ...newsPosts.map(p => "/news/" + p.slug)]);
  const files = ["en", "zh"].flatMap(lang => readdirSync(join(dir, lang), { withFileTypes: true })
    .filter(f => f.name.endsWith(".md")).map(f => {
      check(f.isFile(), lang + "/" + f.name + " must be a regular file");
      const slug = f.name.slice(0, -3);
      routes.add("/" + lang + "/blog/" + slug);
      return { lang, slug, file: join(lang, f.name) };
    }));
  const pairs = new Map(), dates = new Map(), posts = [];
  const validImage = imageCatalogue(root);
  for (const { lang, slug, file } of files) {
    try {
      const match = read(join(dir, file)).match(/^---\n([\s\S]*?)\n---\n([\s\S]+)$/);
      check(match, "Expected YAML front matter delimited by --- and a Markdown body");
      const meta = metadata(match[1], lang, slug, validImage);
      check(!dates.has(meta.date) || dates.get(meta.date) === slug, "Duplicate publication date " + meta.date);
      dates.set(meta.date, slug);
      const post = { ...meta, ...article(match[2], lang, routes) };
      const pair = pairs.get(slug) || {};
      pair[lang] = post;
      pairs.set(slug, pair);
      posts.push(post);
    } catch (error) {
      throw new Error(file + ": " + error.message, { cause: error });
    }
  }
  for (const [slug, { en, zh }] of pairs) {
    check(en && zh, slug + ": missing " + (en ? "zh" : "en") + " article");
    check(en.date === zh.date && en.type === zh.type, slug + ": date and type must match across languages");
  }
  checkLedger(join(dir, "topics.md"), pairs);
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}
