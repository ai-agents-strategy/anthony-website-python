# anthony.id

Source for **[www.anthony.id](https://www.anthony.id)**, the personal site of Anthony Christmantoro, marketing engineer.

The site is about one idea: the sales system between your ads and your bank account. That means WhatsApp sales teams, a CRM with memory, ad spend traced to closed deals, and AI agents doing the busywork while people keep the relationship.

It is a static [Astro](https://astro.build) site with no framework runtime. Most pages ship no JavaScript; the homepage ships a little.

## What is in it

- **Homepage**: a terminal-themed page with a typed shell session, a funnel that plays one sample lead from ad impression to paid invoice, and a before/after calculator that shows how lifting meeting rate and order value moves revenue from the same leads.
- **Writing** (`/writing`): posts on marketing engineering, ads-to-revenue attribution and running companies with AI agents.
- **Stack** (`/stack`): the products and agents behind the work: [chatagent.so](https://www.chatagent.so), [read.ad](https://read.ad) and [pseo.bot](https://www.pseo.bot).
- **Consulting, about, resume, learn, newsletter, YouTube**: the supporting pages.

## Run it locally

Requires Node 22.12 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in ./dist
npm run preview   # serve ./dist locally
```

## Project layout

```text
src/
  pages/            routes (index.astro is the homepage)
  components/       Header, Footer, HeadMeta, LiftCalculator, ...
  content/posts/    writing, Markdown/MDX
  content/projects/ project pages
  content.config.ts collection schemas (Zod)
  lib/lift.js       funnel math shared by the server render and the browser
  scripts/          homepage behaviour: session, flow, lift, reveal
  styles/           tokens.css (design tokens), home.css, global.css
  data/             resume data for the /resume variants
lat.md/             knowledge graph: what each page does and why
public/             static files, llms.txt, robots.txt, OG image
```

## Design and motion

The homepage uses a terminal theme: a dark green-cast background, Martian Mono and one phosphor-green accent. Every colour, size and duration comes from `src/styles/tokens.css`.

The motion follows three rules:

- **No JavaScript needed to read the page.** With JS off or reduced motion on, every section shows its finished state.
- **Nothing loads early.** GSAP is imported only when the funnel section scrolls near the viewport.
- **No layout shift.** The typed session only changes the visibility of characters that are already laid out.

## Writing a post

Add a `.md` or `.mdx` file to `src/content/posts/`:

```yaml
---
title: "Post title"
description: "One sentence summary"
publishedAt: 2026-11-28
updatedAt: 2026-11-28   # optional
tags: ["marketing-engineering"]
featured: false
draft: false            # drafts are built as noindex and left out of the sitemap
---
```

The URL is `/writing/<file-name>/`.

## Documentation

`lat.md/` describes each page, the design decisions behind it, and the deployment, as a linked knowledge graph built with [lat.md](https://www.npmjs.com/package/lat.md). After changing behaviour, update the matching section and run:

```sh
npx lat.md check
```

## Deployment

`npm run build` produces a fully static `dist/`, which Caddy serves on the production server. Pushing to `main` does not deploy by itself: the server pulls `main` and rebuilds.

## License

The code is shared so you can read it and learn from it. The writing, resume data and brand assets are © Anthony Christmantoro, all rights reserved. If you want to reuse something, ask first.
