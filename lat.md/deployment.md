# Deployment

Static Astro build served by Caddy on Anthony's server; there is no CI deploy. Pushing to `main` changes nothing live until the server pulls and rebuilds.

## Build

`npm run build` writes a fully static site to `./dist/`: HTML, CSS, a little homepage JS, the sitemap and the RSS feed.

## Server

The production checkout lives at `/opt/ai/customers/anthony-id/site`, and Caddy serves its `dist/` folder for `www.anthony.id`; the bare `anthony.id` redirects to `www`.

To deploy: `git pull --ff-only`, `npm ci`, `npm run build` in that checkout. The old GitHub Pages workflow was removed, and the repo has been public since 2026-11-28.

## Site URL

`astro.config.mjs` sets `site: 'https://www.anthony.id'` with no `base`, so canonical URLs, the sitemap and RSS all use `www`.
