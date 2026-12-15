#!/usr/bin/env node
// Overwrite live Indonesian page entries with the copy of src/data/pages.ts, then publish them.
// Use after changing that copy in code. It replaces admin edits, so the slugs must be named.
//
//   EMDASH_TOKEN=... node scripts/emdash-import/sync-pages.mjs home about [--dry-run]
import { EmDashClient } from 'emdash/client';
import { PAGE_DEFAULTS } from '../../src/data/pages.ts';

const dry = process.argv.includes('--dry-run');
const slugs = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const client = new EmDashClient({ baseUrl: 'https://www.anthony.id', token: process.env.EMDASH_TOKEN });
for await (const { id, slug, locale } of client.listAll('pages', { limit: 100, status: 'all' })) {
	const p = PAGE_DEFAULTS[slug];
	if (locale !== 'id' || !slugs.includes(slug) || !p) continue;
	const item = await client.get('pages', id, { raw: true });
	const data = { ...item.data, title: p.name, heading: p.heading, intro: p.intro };
	if (p.ctaLabel) Object.assign(data, { cta_label: p.ctaLabel, cta_url: p.ctaUrl });
	console.log(`${slug}: "${item.data.heading}" -> "${p.heading}"`);
	if (dry) continue;
	// client.update() has no `seo` field, so this calls the same endpoint directly.
	await client.request('PUT', `/content/pages/${id}`, { data, seo: { ...item.seo, title: p.title, description: p.description }, _rev: item._rev });
	await client.publish('pages', id, { publishedAt: item.publishedAt });
}
