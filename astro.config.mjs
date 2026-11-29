// @ts-check

import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { d1, r2 } from '@emdash-cms/cloudflare';
import emdash from 'emdash/astro';
import { defineConfig, fontProviders } from 'astro/config';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function buildStaticPageMtimeMap() {
	const map = new Map();
	const pagesDir = join(process.cwd(), 'src', 'pages');
	try {
		function walk(dir) {
			for (const entry of readdirSync(dir, { withFileTypes: true })) {
				const full = join(dir, entry.name);
				if (entry.isDirectory()) {
					walk(full);
				} else if (entry.name.endsWith('.astro') && !entry.name.includes('[')) {
					const rel = full.replace(pagesDir, '').replace(/\\/g, '/');
						let urlPath;
						if (rel === '/index.astro') {
							urlPath = '/';
						} else if (rel.endsWith('/index.astro')) {
							urlPath = rel.replace('/index.astro', '') || '/';
						} else {
							urlPath = rel.replace('.astro', '') || '/';
						}
					const mtime = statSync(full).mtime;
					map.set(urlPath, mtime.toISOString());
				}
			}
		}
		walk(pagesDir);
	} catch {}
	return map;
}

const staticPageMtimeMap = buildStaticPageMtimeMap();

const site = 'https://www.anthony.id';

// https://astro.build/config
// Static output with the Cloudflare adapter: fixed pages are prerendered, the pages that read
// EmDash (home, /blog, posts, projects, /stack, RSS, the blog sitemap) set `prerender = false`
// and render on the Worker. EmDash's admin and API (/_emdash/) also run on the Worker.
export default defineConfig({
	site,
	adapter: cloudflare(),
	// Astro 7 changed the default to 'jsx', which drops spaces between inline elements.
	// Keep the Astro 6 behaviour so the HTML stays the same as before the move.
	compressHTML: true,
	// English at the root, Indonesian posts under /id/blog/ (our own routes, so routing is manual).
	// EmDash reads the locales from here for per-language entries.
	i18n: { locales: ['en', 'id'], defaultLocale: 'en', routing: 'manual' },
	redirects: {
		// /sitemap.xml is EmDash's own sitemap route now; the full index is /sitemap-index.xml.
		// /products was merged into /stack on 2026-11-28
		'/products': '/stack',
		// renamed 2026-11-29: /consulting became /what-we-do (fractional offer), /writing became /blog
		'/consulting': '/what-we-do',
		'/writing': '/blog',
		// /writing/<slug> -> /blog/<slug> is done in src/worker.ts: Astro writes a dynamic redirect
		// as `/writing/* /blog/*/index.html`, which Cloudflare refuses as a loop.
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: 'DB' }),
			storage: r2({ binding: 'MEDIA' }),
			// Passkeys are bound to this host, so the admin is set up and used on www.anthony.id.
			siteUrl: site,
		}),
		sitemap({
			// Prerendered pages are found by the integration. The server-rendered ones (EmDash copy)
			// are listed here; posts and projects come from EmDash in /sitemap-blog.xml (src/pages).
			customPages: ['/', '/blog/', '/id/blog/', '/stack/', '/what-we-do/', '/ai-agents-with-your-team/', '/about/', '/contact/', '/youtube/'].map((p) => `${site}${p}`),
			customSitemaps: [`${site}/sitemap-blog.xml`],
			filter: (page) => {
				if (page.includes('/case-studies')) return false;
				// /learn and /newsletter are parked (noindex) since 2026-11-29: one message, one mission
				return !/\/(learn|newsletter)\/?$/.test(new URL(page).pathname);
			},
			serialize(item) {
				const urlPath = new URL(item.url).pathname.replace(/\/$/, '') || '/';
				// Static pages: use file modification time
				const mtime = staticPageMtimeMap.get(urlPath);
				if (mtime) return { ...item, lastmod: mtime };
				// Fallback: use build time
				return item;
			},
		}),
	],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
