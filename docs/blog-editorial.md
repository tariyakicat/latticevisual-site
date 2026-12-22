# The Lattice Visual Blog

The Blog helps consumer brand founders and teams make a particular design or production decision. The English edition uses British English. The Simplified Chinese edition helps teams taking a brand overseas. Write each text for its reader with its own example, headline, opening and search query. Both editions must lead to the same supported conclusion.

## Select and substantiate a question

Read the archive and the Journal references in `content/blog/topics.md`. Choose a distinct reader need in brand direction, identity, packaging, product visualisation or campaign design. Answer in the first paragraph. Give a concrete trade-off, a worked example and something reusable such as a briefing checklist or a shot list.

Open at least two independent original sources for each article. Check the exact wording, geography and date of the relevant section. Link directly to the guidance beside the claim in each language. Prefer specifications, platform documentation and primary research. The automated host check cannot establish editorial independence or the truth of a claim. Verify these yourself.

Use public, approved work. Explain visible details of a relevant portfolio image. Label design recommendations as judgement. Never invent client relationships, counts, testimonials, results, statistics, awards, search volume, timelines or prices. A concept does not imply a commission. Do not publish confidential material. End with a relevant next step if useful.

## Daily files

Start from fresh main in a separate dated worktree. Inspect both languages and the ledger for the current UTC date. Stop if occupied or inconsistent. Each day may add only these files and append one ledger row.

- `content/blog/en/{slug}.md`
- `content/blog/zh/{slug}.md`
- `content/blog/topics.md`

Use the same ASCII slug, date and type. Use lowercase letters, numbers and single hyphens. The slug `404` is reserved. Choose `guide`, `checklist`, `comparison` or `case-note`. All values are single-line YAML strings. Quote punctuation-sensitive strings. No HTML, pipes, multiline metadata or unknown keys. The following are format examples only. Replace the date, queries and copy with the researched article.

```yaml
---
slug: carton-proof
lang: en
date: "YYYY-MM-DD"
title: What should you check on the first carton proof?
seoTitle: Checking your first printed carton proof
description: Check the fold, type and finish on a physical proof before signing it off.
excerpt: A fold through a product name can disappear from a flat PDF.
topic: Packaging
query: how to check a printed carton proof
type: checklist
author: Lattice Visual
image: /images/yoso/07-packaging-set.webp
alt: Amber bottles, a cream jar and a mask sachet on stone.
related: /work/yoso
---
```

```yaml
---
slug: carton-proof
lang: zh
date: "YYYY-MM-DD"
title: 包装打样寄到后，先看哪几处？
seoTitle: 包装盒印前打样验收清单
description: 收到纸盒样品后，怎样核对折线、品名和表面工艺，整理给印厂的修改意见。
excerpt: 把纸盒折起来，先看看品名有没有压到折线。
topic: 包装设计
query: 包装盒打样怎么验收
type: checklist
author: Lattice Visual
image: /images/yoso/07-packaging-set.webp
alt: 石台上的琥珀色瓶子、面霜罐和面膜袋。
related: /work/yoso
---
```

Only `image`, `alt` and `related` are optional. Supply image and alt together. Use an existing checked-in cover or a WebP path referenced by a portfolio source file and backed by the original image in `public/images`. Pick an image that illustrates your decision. Use only a listed `/work/{slug}` for related work.

After the closing delimiter, start with a paragraph and use at least one `##` heading. A title is generated from metadata. Use `###` subheadings, short paragraphs, lists and descriptive Markdown links. Use existing root-relative internal paths and direct HTTPS source URLs. Inline images and raw HTML are rejected.

Append one line to the eight-column table. The final cell contains the union of distinct normalised source URLs in the two texts separated by spaces. The following row shows the column order. Replace all placeholders.

```text
| YYYY-MM-DD | carton-proof | What should you check on the first carton proof? | 包装打样寄到后，先看哪几处？ | how to check a printed carton proof | 包装盒打样怎么验收 | checklist | SOURCE_URL_A SOURCE_URL_B |
```

## Check and release

Use the Node version pinned in `.node-version`. Run these commands with SLUG set to the exact filename stem. If the default npm cache is read-only, set npm_config_cache to a writable temporary directory outside Git. Do not change permissions on the original cache.

```sh
npm ci --no-audit --no-fund
node scripts/check-blog-post.mjs "$SLUG"
npm run build
node scripts/check-blog-post.mjs "$SLUG" --dist
npm run preview -- --host 127.0.0.1
```

Both checks must print `1/1 slugs passed`. Inspect the two indexes, both full pages, images, mobile layout, language switch, search results and linked sources. Never hand-edit the sitemap or templates for a new post. Empty indexes intentionally stay out of search.

Only an authorised publishing run may push. Inspect the staged diff for exactly the two new posts and the single new ledger row. Commit, fetch main again, and repeat date, slug and topic checks if main moved. Rebase only if still clear. Rebuild and revalidate after a rebase. Stop on conflicts or day changes. Never force-push.

Cloudflare Pages publishes from main. Confirm the exact SHA and its Pages check, both article responses at `https://latticevisual.com/{lang}/blog/{slug}`, their real initial body and canonical metadata, language links, listing pages and sitemap entries. A 200 response alone can be a fallback page. On partial failure preserve the worktree and report the SHA and failed step. Check remote history before any retry. Do not publish a second pair. Clean up only a verified, clean worktree whose commit is present on main.
