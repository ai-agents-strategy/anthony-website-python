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

## /case-studies

`src/pages/case-studies/index.astro` — placeholder. Describes format, points to writing section. Phase 2 work.

## /resume

`src/pages/resume.astro` — single-page CV. Sections: header, About, Work Experience, Education, Skills. Data in `src/data/resume.ts` — edit there to update content. Print-friendly with Ctrl+P bar. Nav link in site header.

### Role-specific resume variants

- `/resume/marketing-manager` — execution-focused: campaigns, attribution, automation, CRM.
- `/resume/head-of-marketing` — leadership-focused: revenue systems, team alignment, product thinking.

Both variants reuse `src/components/ResumeLayout.astro` and pull from role-specific exports in `src/data/resume.ts` (`marketingManagerResume`, `headOfMarketingResume`). A variant picker on each page links between versions; it is hidden when printing.

Resume data includes full work history, education, certifications, languages, and skills. Work history is condensed per role variant to emphasize relevant experience.

### ATS-friendly resumes

- `/resume/ats` — hub listing all ATS-optimized versions.
- `/resume/ats/technical-marketing-lead`
- `/resume/ats/growth-marketing-manager`
- `/resume/ats/marketing-operations-manager`
- `/resume/ats/strategic-account-manager`
- `/resume/ats/marketing-manager`
- `/resume/ats/head-of-marketing`

ATS variants use role-specific job titles that reflect the actual scope of entrepreneurial/agency work while remaining factually accurate. Pages are plain HTML with standard sections, no tables/images/icons, optimized for copy-paste into ATS forms. Each ATS page includes a "Download PDF" button that triggers the browser print dialog, so you can save any version as PDF quickly.

Data lives in `src/data/resumeAts.ts`; layout in `src/pages/resume/ats/[slug].astro` and the hub in `src/pages/resume/ats/index.astro`.

## /rss.xml

`src/pages/rss.xml.js` — RSS feed of all non-draft posts. Uses `@astrojs/rss`. Items link to `/writing/[slug]/`.
