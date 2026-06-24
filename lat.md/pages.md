# Pages

All pages live in `src/pages/`. Static output — no SSR.

## /

`src/pages/index.astro`

Sections:
1. **Hero** — "Python for Marketing" headline, subheadline from `SITE_DESCRIPTION`, two CTAs (primary: Writing, secondary: Open Source)
2. **Writing** — latest 3 non-draft posts sorted by `publishedAt` desc, link to `/writing`
3. **Open Source** — featured projects (`featured: true`), up to 3, link to `/open-source`
4. **About snippet** — two-sentence bio, link to `/about`

## /writing

`src/pages/writing/index.astro` — all non-draft posts, sorted newest first. Shows title, description, date, tags.

`src/pages/writing/[...slug].astro` — post detail via `getStaticPaths` over `posts` collection. Renders `BlogPost` layout with post data + `<Content />`.

## /open-source

`src/pages/open-source/index.astro` — all projects as cards. Shows title, status badge, description, stack tags, GitHub/demo/details links.

## /projects/[slug]

`src/pages/projects/[slug].astro` — project detail via `getStaticPaths` over `projects` collection. Shows full metadata + rendered markdown body.

## /about

`src/pages/about.astro` — inline page (no layout wrapper). Story: sales/marketing → Python. Current focus list. Links to GitHub, LinkedIn, email, writing.

## /contact

`src/pages/contact.astro` — three contact cards: email, GitHub, LinkedIn. No form — direct links for v1.

## /ats

`/ats` redirects to `/resume/ats`, the canonical role-first resume hub.

## /resume/ats

`/resume/ats` lists all resume variants with links to both the visual resume and the ATS-optimized plain-text version. The hub is generated from `atsVariants` in `src/data/resumeAts.ts` so it stays in sync when new variants are added.

Entities listed:
- Flow Office Space
- Midplaza Group
- Coworking Space
- Tentram (Cleaning Services)
- Globa Virtuoso (Accounting Outsourcing)

Data lives inline in `src/pages/ats.astro`.

## /case-studies

`src/pages/case-studies/index.astro` — placeholder. Describes format, points to writing section. Phase 2 work.

## /resume

Single-page CV plus role-specific and ATS-optimized variants. Data in `src/data/resume.ts` and `src/data/resumeAts.ts`. Print-friendly.

### Visual resumes

Human-facing resume pages with clean layout and a Download PDF button.

- `/resume` — Technical Marketing Lead
- `/resume/marketing-manager` — execution-focused
- `/resume/head-of-marketing` — leadership-focused
- `/resume/product-marketing-manager` — positioning and launch
- `/resume/growth-manager` — experiments and retention
- `/resume/digital-marketing-manager` — full-funnel digital execution
- `/resume/technical-sales-specialist` — demos, POCs, solution scoping
- `/resume/enterprise-client-partner` — enterprise AI account growth and strategic partnerships
- `/resume/enterprise-technical-sales-specialist` — Meta Business Messaging / APAC enterprise technical sales
- `/resume/ai-solution-architect` — LLM-centric AI solution design, multi-agent workflows, rapid prototyping, and pre-sales delivery

### ATS-friendly resumes

- `/resume/ats` — hub listing all variants
- `/resume/ats/ai-solution-architect`
- `/resume/ats/enterprise-technical-sales-specialist`
- `/resume/ats/enterprise-client-partner` — plain-text Enterprise Client Partner CV
- `/resume/ats/technical-marketing-lead`
- `/resume/ats/marketing-manager`
- `/resume/ats/head-of-marketing`
- `/resume/ats/product-marketing-manager`
- `/resume/ats/growth-manager`
- `/resume/ats/digital-marketing-manager`
- `/resume/ats/technical-sales-specialist`
- `/resume/ats/growth-marketing-manager`
- `/resume/ats/marketing-operations-manager`
- `/resume/ats/strategic-account-manager`

ATS pages are plain HTML, standard sections, no tables/images/icons. Each includes a Download PDF button.

## /rss.xml

`src/pages/rss.xml.js` — RSS feed of all non-draft posts. Uses `@astrojs/rss`. Items link to `/writing/[slug]/`.
