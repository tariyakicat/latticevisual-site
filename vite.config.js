import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { prepareImages } from "./scripts/prepare-images.mjs";
import { readBlog } from "./scripts/blog-content.mjs";
import { buildPages, documentFor, sitemapFor, route } from "./scripts/blog-pages.mjs";

const read = file => readFileSync(file, "utf8");
const searchModule = "virtual:blog-search";
const blogPath = /^\/(en|zh)\/blog(?:\/|$)/;

// Match Pages' clean .html paths and directory-specific 404s during both local modes.
function blogMiddleware(server, preview) {
  const redirects = new Map(read("public/_redirects").trim().split("\n").map(line=>line.split(/\s+/)));
  server.middlewares.use(async (req,res,next) => {
    try {
      const path = req.url.split("?")[0].replace(/\/+$/, "") || "/";
      if (redirects.has(path)) {
        res.writeHead(301, { Location: redirects.get(path) });
        return res.end();
      }
      const match = blogPath.exec(path);
      if (!match && (preview || path !== "/sitemap.xml")) return next();
      const missing = match && route(match[1], "404");
      let status = 200, html;
      if (preview) {
        const file = join(server.config.build.outDir, path + ".html");
        if (!/^\/(en|zh)\/blog(?:\/[a-z0-9-]+)?$/.test(path) || path === missing || !existsSync(file)) status = 404;
        html = read(status === 404 ? join(server.config.build.outDir, missing + ".html") : file);
      } else {
        const pages = buildPages(readBlog());
        if (path === "/sitemap.xml") {
          res.setHeader("Content-Type","application/xml");
          return res.end(sitemapFor(pages,read("public/sitemap.xml")));
        }
        if (!pages.has(path) || path === missing) status = 404;
        const raw = documentFor(pages.get(status === 404 ? missing : path), read("index.html"));
        html = await server.transformIndexHtml("/index.html", raw, req.url);
      }
      res.writeHead(status, { "Content-Type":"text/html; charset=utf-8" });
      res.end(html);
    } catch (error) { next(error); }
  });
}

function blogPlugin() {
  return {
    name: "lattice-blog",
    resolveId(id) { if (id === searchModule) return "\0" + id; },
    load(id) {
      if (id !== "\0" + searchModule) return;
      const items = readBlog().map(post=>({
        to:route(post.lang,post.slug), name:post.title, info:post.lang==="zh"?"博客":"Blog",
        terms:[post.topic,post.query,post.slug], img:post.image
      }));
      return "export default " + JSON.stringify(items);
    },
    configureServer(server) {
      blogMiddleware(server, false);
      server.watcher.on("all", (_,file)=>{
        if (!file.includes("/content/blog/")) return;
        const mod = server.moduleGraph.getModuleById("\0" + searchModule);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type:"full-reload" });
      });
    },
    configurePreviewServer(server) { blogMiddleware(server, true); },
    writeBundle({dir}) {
      const shell = read(join(dir, "index.html"));
      const pages = buildPages(readBlog());
      for (const [path, page] of pages) {
        const file = join(dir,path + ".html");
        mkdirSync(dirname(file), { recursive:true });
        writeFileSync(file,documentFor(page,shell));
      }
      writeFileSync(join(dir,"sitemap.xml"), sitemapFor(pages,read("public/sitemap.xml")));
    }
  };
}

export default defineConfig(async ({ isPreview }) => {
  if (!isPreview) await prepareImages();
  return { plugins: [react(),blogPlugin()], server: { host: "127.0.0.1" } };
});
