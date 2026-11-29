# Deployment

Since 2026-11-29 www.anthony.id runs on Cloudflare Workers with EmDash as the CMS (D1 database, R2 media). It is no longer a static folder served by Caddy.

## Build and deploy

`npm run deploy` builds the site and uploads it with `wrangler deploy`. Pushing to `main` deploys nothing by itself.

The build needs Node ≥ 22.23.4 (Astro 7). On the server: `PATH=/opt/node-22.23.5/bin:$PATH`. Wrangler needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the environment; on the server they are in the key file named in the server's own notes (`lat search "anthony.id token" --dir /opt/ai`), never in this repo.

`astro build` writes `dist/client/` (static files and prerendered pages, served by Workers Static Assets) and `dist/server/` (the Worker). `src/worker.ts` wraps Astro's handler: see [[deployment#Worker]].

## What renders where

Fixed pages (resume, learn, case-studies, …) are prerendered at build time, so changing them needs a deploy. Pages that read EmDash set `prerender = false` and render on the Worker, so a post published in the admin is live at once, with no deploy:

- `/` (latest posts), `/blog/`, `/blog/<slug>/`, `/id/blog/`, `/id/blog/<slug>/`, `/404` (server pages rewrite to it, and Astro cannot rewrite to a prerendered page), `/projects/<slug>/`, `/stack/` (open-source list), `/rss.xml`, `/sitemap-blog.xml`.
- The commercial pages `/what-we-do/`, `/ai-agents-with-your-team/`, `/about/`, `/contact/`, `/youtube/` (meta, H1, intro and button from the EmDash `pages` collection).

## EmDash

The CMS runs on the same Worker at `/_emdash/admin` (passkey login, bound to www.anthony.id). Content model and first content: [[content-collections]].

Bindings in `wrangler.jsonc`: `DB` (D1 `anthony-website`), `MEDIA` (R2 `anthony-website-media`), `SESSION` (KV), `EMDASH_ROOMS` (Durable Object for co-editing), a Cron Trigger every minute for scheduled publishing.

## Worker

`src/worker.ts` handles what static assets and Astro do not.

- `anthony.id` → 301 to `https://www.anthony.id` (same path).
- `/writing/<slug>` → 301 to `/blog/<slug>` (Astro writes a dynamic redirect as a looping `_redirects` rule, which Cloudflare refuses). Fixed renames (`/writing`, `/products`, `/consulting`) are Astro `redirects`, served from `_redirects`.
- `/sitemap.xml` → 301 to `/sitemap-index.xml`; EmDash's own `/sitemap-posts.xml` and `/sitemap-projects.xml` return 404 because they would list hidden posts.
- Security headers (nosniff, `X-Frame-Options: DENY`, referrer policy) on server-rendered pages; static files get them from `public/_headers`.
- Setup gate: while the Worker secret `SETUP_KEY` is set, EmDash's setup endpoints only answer a browser that opened `/__setup?key=<SETUP_KEY>`, so nobody else can claim the first admin.

## Domains

`www.anthony.id` and `anthony.id` are Worker custom domains (`routes` in `wrangler.jsonc`), in the ChatAgent Cloudflare account. The old Caddy site block on the server is no longer reached.
