#!/usr/bin/env node
// Bring a live EmDash site up to date with seed/seed.json and create the commercial pages.
//
//   EMDASH_TOKEN=... node scripts/emdash-import/apply-pages.mjs --url https://www.anthony.id [--dry-run]
//
// 1. Adds the collections and fields from the seed that the site does not have yet (never
//    changes or deletes existing ones; same rule as chatagent.so's apply-schema.mjs).
// 2. Creates and publishes each page of src/data/pages.ts that has no Indonesian entry yet
//    (locale `id`), with its meta in the SEO panel. It is linked to the English entry of the same
//    slug when there is one. Existing entries are left alone: EmDash is the source once they exist.
import { readFileSync } from 'node:fs';
import { EmDashClient } from 'emdash/client';
import { PAGE_DEFAULTS } from '../../src/data/pages.ts';

const arg = (name) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : undefined; };
const baseUrl = arg('--url');
const dry = process.argv.includes('--dry-run');
if (!baseUrl || !process.env.EMDASH_TOKEN) { console.error('Set --url <site> and EMDASH_TOKEN.'); process.exit(1); }

const seed = JSON.parse(readFileSync(new URL('../../seed/seed.json', import.meta.url), 'utf8'));
const client = new EmDashClient({ baseUrl, token: process.env.EMDASH_TOKEN });
const live = await client.schemaExport();
const liveCollections = new Map((live.collections ?? []).map((c) => [c.slug, new Set((c.fields ?? []).map((f) => f.slug))]));

for (const { fields, ...collection } of seed.collections) {
	const have = liveCollections.get(collection.slug);
	if (!have) {
		console.log(`create collection ${collection.slug}`);
		if (!dry) await client.createCollection(collection);
	}
	for (const [i, field] of fields.entries()) {
		if (have?.has(field.slug)) continue;
		console.log(`  add field ${collection.slug}.${field.slug} (${field.type})`);
		if (!dry) await client.createField(collection.slug, { ...field, sortOrder: i });
	}
}

const existing = new Set();
const english = new Map();
if (!dry || liveCollections.has('pages')) {
	for await (const item of client.listAll('pages', { limit: 100, status: 'all' })) {
		if (item.locale === 'id') existing.add(item.slug);
		else english.set(item.slug, item.id);
	}
}
for (const [slug, p] of Object.entries(PAGE_DEFAULTS)) {
	if (existing.has(slug)) { console.log(`page ${slug}: exists, left alone`); continue; }
	console.log(`page ${slug}: create + publish`);
	if (dry) continue;
	const data = Object.fromEntries(Object.entries({ title: p.name, heading: p.heading, intro: p.intro, cta_label: p.ctaLabel, cta_url: p.ctaUrl }).filter(([, v]) => v));
	const item = await client.create('pages', { slug, locale: 'id', translationOf: english.get(slug), data, seo: { title: p.title, description: p.description } });
	await client.publish('pages', item.id, {});
}
console.log(dry ? 'Dry run, nothing written.' : 'Done.');
