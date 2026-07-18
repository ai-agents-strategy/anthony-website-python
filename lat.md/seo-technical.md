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

### Two post titles exceed 60 chars
Status: **Done**. Shortened both frontmatter titles to under 60 chars (slugs/URLs unchanged).

### Blog post title missing brand suffix
Status: **Done**. `BlogPost.astro` now passes `` `${title} — Anthony` `` to `BaseHead`, matching about/products/projects pages.

### Sitemap missing lastmod
Status: **Open**. `@astrojs/sitemap` output in `dist/sitemap-0.xml` has no `lastmod` per URL.

Wire `serialize()` to use frontmatter `publishedAt`/`updatedAt` so crawlers get a freshness signal.

## Content / architecture

Page-level issues around indexable but low-value content.

### /case-studies is thin and indexed
Status: **Done**. `src/pages/case-studies/index.astro` now passes `noindex` to `BaseHead`, and the sitemap `filter` in `astro.config.mjs` excludes it from `sitemap-index.xml`.

Still linked from nav — left as-is, that's an IA decision rather than a technical SEO fix.

## Already solid (no action needed)

Things checked during the audit that need no fix.

Canonical tags self-reference correctly on every page. Every page template has exactly one `<h1>`. Sitemap trailing slashes match Astro routing. Draft posts excluded via `getStaticPaths`. HTTPS via Vercel. `lang="en"` and responsive nav present.
