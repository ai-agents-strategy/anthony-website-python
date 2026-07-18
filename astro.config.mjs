// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

function buildPostDateMap() {
	const map = new Map();
	const postsDir = fileURLToPath(new URL('./src/content/posts', import.meta.url));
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

const postDateMap = buildPostDateMap();

// https://astro.build/config
export default defineConfig({
	site: 'https://www.anthony.id',
	redirects: {
		'/sitemap.xml': '/sitemap-index.xml',
	},
	integrations: [
		mdx(),
		sitemap({
			filter: (page) => !page.includes('/case-studies'),
			serialize(item) {
				const match = item.url.match(/\/writing\/([^/]+)\/?$/);
				if (match) {
					const date = postDateMap.get(match[1]);
					if (date) return { ...item, lastmod: date };
				}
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
