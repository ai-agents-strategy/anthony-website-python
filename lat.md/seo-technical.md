# SEO Technical

Technical SEO audit findings and fix tracker for anthony.id, produced 2026-06-16. Update each item's status as fixes land.

## Crawlability

Issues that affect whether crawlers can find, fetch, and trust the site's pages.

### Missing robots.txt
Status: **Done**. Added `public/robots.txt` with `Sitemap:` directive.

Bing in particular only discovers the sitemap via `robots.txt`, not the `<link rel="sitemap">` tag most crawlers ignore. Fix: add `public/robots.txt` with `User-agent: *`, `Allow: /`, `Sitemap: https://www.anthony.id/sitemap-index.xml`.

### robots.txt Sitemap URL mismatch with site config
Status: **Done**. `public/robots.txt` used `https://anthony.id/...` while `astro.config.mjs` declared `site: 'https://www.anthony.id'`.

Updated `robots.txt` to `https://www.anthony.id/sitemap-index.xml` so the origin matches the canonical site value.

### Missing Person/Organization JSON-LD
Status: **Done**. Added `Person` JSON-LD (name, jobTitle, sameAs GitHub/LinkedIn) to `src/pages/index.astro`.

### Missing BlogPosting JSON-LD on posts
Status: **Done**. `src/layouts/BlogPost.astro` now emits `BlogPosting` JSON-LD (headline, datePublished, dateModified, author).

## On-page

Title, description, and social-card issues that affect SERP and share-card presentation.

### og:type hardcoded to "website" for all pages including posts
Status: **Done**. `BaseHead.astro` now accepts a `type` prop; `BlogPost.astro` passes `type="article"` plus `article:published_time`/`article:modified_time`.

### Same generic OG/Twitter image on every page
Status: **Partial**. `FallbackImage` in `src/components/BaseHead.astro` is now `og-image.png` (1200×630 branded PNG), replacing the old `blog-placeholder-1.jpg` placeholder.

The branded default satisfies the minimum bar. Full fix — per-post images — still needs design assets, not a code-only change.

### Homepage meta description too long
Status: **Done**. `SITE_DESCRIPTION` in `src/consts.ts` trimmed to 148 chars.

### Post titles exceed 60 chars (with brand suffix)
Status: **Done**. `BlogPost.astro` appends ` — Anthony` (~10 chars), so frontmatter titles must stay under ~50 chars.

Four posts were over limit and shortened (slugs/URLs unchanged): `stop-optimizing-meta-ads-for-cheap-leads`, `why-we-moved-chatagent-from-nextjs-to-astro`, `whyrank-keyword-rank-topical-authority`, `python-data-ai-sales-background`.

### Blog post title missing brand suffix
Status: **Done**. `BlogPost.astro` now passes `` `${title} — Anthony` `` to `BaseHead`, matching about/products/projects pages.

### Sitemap missing lastmod
Status: **Done**. `astro.config.mjs` reads post frontmatter at build time via `node:fs` and maps each slug to its `updatedAt` or `publishedAt` date.

The `serialize()` callback matches `/writing/[slug]/` URLs and injects `lastmod`. Non-post pages are returned unchanged.

### Non-post files in src/content/posts/
Status: **Done**. `CLAUDE.md` (duplicate of root) and `lat.md/` (stray lat.md init) were inside `src/content/posts/`. The content glob `**/*.{md,mdx}` would pick them up, failing Zod schema validation and breaking the build. Both removed.

### BlogPost.astro CTA copy off-positioning
Status: **Done**. Article CTA previously led with Python and "marketing automation" language — both explicitly banned in [[positioning#Site Positioning]]. Replaced with revenue-first copy: Meta ads → lead tracking → closed sale.

### /writing and /about titles keyword-free
Status: **Done**. `/writing` title updated to "Meta Ads Writing — Anthony". `/about` title updated to "About — Anthony, Meta Ads Lead Generation Expert".

### One post meta description over 160 chars
Status: **Done**. `entrepreneurship-is-responsibility-not-romance` trimmed from 164 to 142 chars.

## Content / architecture

Page-level issues around indexable but low-value content.

### /case-studies is thin and indexed
Status: **Done**. `src/pages/case-studies/index.astro` now passes `noindex` to `BaseHead`, and the sitemap `filter` in `astro.config.mjs` excludes it from `sitemap-index.xml`.

Still linked from nav — left as-is, that's an IA decision rather than a technical SEO fix.

### No internal linking between pillar posts
Status: **Done**. Added cross-links across all four [[pages#Pages#/writing#Revenue-first pillar posts]].

Each post links out to two related pillar posts at contextually relevant paragraphs — not as a trailing block. Every pillar post now receives inbound links from at least two others.

## Already solid (no action needed)

Things checked during the audit that need no fix.

Canonical tags self-reference correctly on every page. Every page template has exactly one `<h1>`. Sitemap trailing slashes match Astro routing. Draft posts excluded via `getStaticPaths`. HTTPS via Vercel. `lang="en"` and responsive nav present.
