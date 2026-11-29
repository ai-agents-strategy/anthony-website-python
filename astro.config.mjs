// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function buildPostDateMap() {
	const map = new Map();
	const postsDir = join(process.cwd(), 'src', 'content', 'posts');
	try {
		for (const file of readdirSync(postsDir)) {
			if (!file.endsWith('.md') && !file.endsWith('.mdx')) continue;
			const content = readFileSync(join(postsDir, file), 'utf-8');
			const match = content.match(/^---\n([\s\S]*?)\n---/);
			if (!match) continue;
			const fm = match[1];
			const updatedAt = fm.match(/^updatedAt:\s*(.+)$/m)?.[1]?.trim();
			const publishedAt = fm.match(/^publishedAt:\s*(.+)$/m)?.[1]?.trim();
			const date = updatedAt ?? publishedAt;
			if (!date) continue;
			map.set(file.replace(/\.(md|mdx)$/, ''), new Date(date).toISOString());
		}
	} catch {}
	return map;
}

// Draft posts are built (noindex) so old links work, but stay out of the sitemap.
function buildDraftPostSlugs() {
	const slugs = new Set();
	const postsDir = join(process.cwd(), 'src', 'content', 'posts');
	try {
		for (const file of readdirSync(postsDir)) {
			if (!file.endsWith('.md') && !file.endsWith('.mdx')) continue;
			const fm = readFileSync(join(postsDir, file), 'utf-8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
			if (/^draft:\s*true\s*$/m.test(fm)) slugs.add(file.replace(/\.(md|mdx)$/, ''));
		}
	} catch {}
	return slugs;
}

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

const postDateMap = buildPostDateMap();
const draftPostSlugs = buildDraftPostSlugs();
const staticPageMtimeMap = buildStaticPageMtimeMap();

// https://astro.build/config
export default defineConfig({
	site: 'https://www.anthony.id',
	redirects: {
		'/sitemap.xml': '/sitemap-index.xml',
		// /products was merged into /stack on 2026-11-28
		'/products': '/stack',
		// renamed 2026-11-29: /consulting became /what-we-do (fractional offer), /writing became /blog
		'/consulting': '/what-we-do',
		'/writing': '/blog',
		'/writing/[...slug]': '/blog/[...slug]',
	},
	integrations: [
		mdx(),
		sitemap({
			filter: (page) => {
				if (page.includes('/case-studies')) return false;
				// /learn and /newsletter are parked (noindex) since 2026-11-29: one message, one mission
				if (/\/(learn|newsletter)\/?$/.test(new URL(page).pathname)) return false;
				const slug = new URL(page).pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1];
				return !(slug && draftPostSlugs.has(slug));
			},
			serialize(item) {
				const urlPath = new URL(item.url).pathname.replace(/\/$/, '') || '/';
				// Blog posts: use frontmatter date (more accurate than file mtime)
				const blogMatch = urlPath.match(/^\/blog\/([^/]+)$/);
				if (blogMatch) {
					const date = postDateMap.get(blogMatch[1]);
					if (date) return { ...item, lastmod: date };
				}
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
