# anthony.id

Personal brand site for Anthony — writing and open-source work under the "Python for Marketing" banner.

Built with [Astro](https://astro.build). Static output, deployed to GitHub Pages via GitHub Actions.

## What this is

Journal + CV/portfolio for a marketer who builds with Python, data, and AI. Topics: automation, analytics, decision-making workflows, practical LLM use.

## Project structure

```text
├── .github/workflows/deploy.yml   # GitHub Actions → GitHub Pages
├── lat.md/                        # Architecture docs (lat.md tool)
├── public/                        # Static assets
├── src/
│   ├── components/                # Header, Footer, BaseHead, FormattedDate
│   ├── content/
│   │   ├── posts/                 # Writing (/writing/[slug])
│   │   ├── projects/              # Open source (/projects/[slug])
│   │   ├── case-studies/          # Phase 2
│   │   └── notes/                 # Phase 2
│   ├── layouts/BlogPost.astro
│   ├── pages/
│   │   ├── index.astro            # Homepage
│   │   ├── writing/               # Post list + detail
│   │   ├── open-source/           # Project list
│   │   ├── projects/[slug].astro  # Project detail
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── case-studies/          # Placeholder
│   │   └── rss.xml.js
│   ├── consts.ts                  # Site-wide constants (title, URLs, email)
│   └── content.config.ts          # Collection schemas (Zod)
├── astro.config.mjs               # site: 'https://anthony.id'
└── package.json
```

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Dev server at `localhost:4321`              |
| `npm run build`   | Build to `./dist/`                          |
| `npm run preview` | Preview build locally                       |

## Content

Add posts to `src/content/posts/` as `.md` or `.mdx`. Required frontmatter:

```yaml
---
title: "Post title"
description: "One sentence summary"
publishedAt: 2026-06-14
tags: ["python-for-marketing"]
featured: false
draft: false
---
```

Add projects to `src/content/projects/`. Required frontmatter:

```yaml
---
title: "Project name"
description: "What it does"
stack: ["Python", "pandas"]
status: active   # active | wip | archived
repoUrl: https://github.com/christmantoro/...
featured: true
---
```

## Deployment

Push to `main` → GitHub Actions builds and deploys to GitHub Pages automatically.

Requires: Settings → Pages → Source set to "GitHub Actions".

Site configured for `https://anthony.id`. See `lat.md/deployment.md` for custom domain DNS setup.
