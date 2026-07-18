# Site Architecture

Personal brand website for "Python for Marketing" — Anthony's public identity, writing, and open-source work.

Built with Astro (static output), Markdown/MDX content collections, and deployed via GitHub Actions to GitHub Pages.

Site URL configured in `astro.config.mjs` as `https://anthony.id`. No base path — assumes custom domain. GitHub repo: `christmantoro/anthony-id`.

## Stack

Core dependencies and their roles in the build.

- **Astro** — static site generator, content collections, zero-JS by default
- **MDX** — enabled via `@astrojs/mdx` for interactive content later
- **Sitemap** — auto-generated via `@astrojs/sitemap`
- **Atkinson font** — loaded locally via `astro/config` font API, woff files in `src/assets/fonts/`

## Global constants

`src/consts.ts` holds all site-wide values: `SITE_TITLE`, `SITE_DESCRIPTION`, `SITE_AUTHOR`, `GITHUB_URL`, `LINKEDIN_URL`, `EMAIL`. Import from here — do not hardcode strings in components.

## Layout system

`src/layouts/BlogPost.astro` — used for writing post detail pages. Props: `title`, `description`, `publishedAt`, `updatedAt?`, `tags?`. Not tied to any specific collection type.

Other pages use full inline `<!doctype html>` with `<BaseHead>`, `<Header>`, `<Footer>` components — no shared page layout wrapper for non-article pages.

## Components

Shared UI components used across pages.

- `BaseHead.astro` — meta tags, OG, canonical, font preload, RSS link
- `Header.astro` — nav (Learn, Blog, Newsletter, Products) + GitHub and LinkedIn icon links (desktop only). Resume removed — contradicts educator identity per [[positioning#Site Positioning#Teach-to-attract model]].
- `Footer.astro` — copyright, GitHub + LinkedIn + email icon links
- `FormattedDate.astro` — formats Date to human-readable string
- `HeaderLink.astro` — nav anchor with active state styling
- `HomeHero.astro` — hero section with headline, tagline, and CTA buttons (index page only)
- `HomePostList.astro` — Writing section; accepts `posts: CollectionEntry<'posts'>[]`, renders top 3
- `HomeProjectList.astro` — Open Source section; accepts `projects: CollectionEntry<'projects'>[]`, renders top 3
- `HomeAbout.astro` — About snippet section with link to `/about` (index page only)

## CSS

`src/styles/global.css` — base styles, CSS variables (`--accent`, `--gray`, `--gray-light`, `--gray-dark`, `--black`, `--box-shadow`). Bear Blog-derived. All component-level styles are scoped via `<style>` blocks in `.astro` files.

Mobile-first: base styles target mobile (18px body, 1em padding, full-width main). `@media (min-width: 720px)` scales up to desktop (20px, 720px max-width, 3em padding). No `max-width` breakpoints — all enhancement queries use `min-width`.
