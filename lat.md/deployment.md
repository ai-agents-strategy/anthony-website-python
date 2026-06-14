# Deployment

Static build deployed to GitHub Pages via GitHub Actions.

## Workflow

`.github/workflows/deploy.yml` — triggers on push to `main` and manual `workflow_dispatch`.

Two jobs:
1. **build** — checkout, Node 22, `npm ci`, `npm run build`, upload `./dist` as Pages artifact
2. **deploy** — deploy artifact to GitHub Pages environment

Permissions: `pages: write`, `id-token: write` (required for OIDC-based Pages deploy).

## GitHub setup required

In the repo Settings → Pages → set **Source** to "GitHub Actions" (not "Deploy from a branch").

## Site URL

`astro.config.mjs` sets `site: 'https://anthony.id'`. No `base` configured — assumes custom domain at root.

If deploying to `christmantoro.github.io/anthony-id` before custom domain is ready, add `base: '/anthony-id'` to `astro.config.mjs` and prefix all internal `href` values with `import.meta.env.BASE_URL`.

## Build output

`npm run build` → `./dist/` — fully static HTML/CSS/JS, 11 pages + sitemap + RSS feed.

## Custom domain (future)

Add CNAME file to `public/` with `anthony.id`. Configure DNS: CNAME `www` → `christmantoro.github.io`, A records for apex to GitHub Pages IPs.
