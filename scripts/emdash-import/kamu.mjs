#!/usr/bin/env node
// One-off, 2026-12-15: bring the live Indonesian EmDash entries to the "kamu" voice.
//   EMDASH_TOKEN=... node scripts/emdash-import/kamu.mjs --backup <file> [--write]
// Pages take the copy of src/data/pages.ts. Posts only change the pronoun, inside text spans.
import { writeFileSync } from 'node:fs';
import { EmDashClient } from 'emdash/client';
import { PAGE_DEFAULTS } from '../../src/data/pages.ts';

const write = process.argv.includes('--write');
const backup = process.argv[process.argv.indexOf('--backup') + 1];
const client = new EmDashClient({ baseUrl: 'https://www.anthony.id', token: process.env.EMDASH_TOKEN });
const load = async (col) => {
	const out = [];
	for await (const i of client.listAll(col, { limit: 100, status: 'all' })) if (i.locale === 'id') out.push(await client.get(col, i.id, { raw: true }));
	return out;
};
const pages = await load('pages');
const posts = await load('posts');
if (!write) writeFileSync(backup, JSON.stringify({ pages, posts }, null, 1));

const swap = (t, first) => t.replace(/\bAnda\b/g, (m, at) => {
	const before = t.slice(0, at);
	const start = (before === '' && first) || /(^|[.?!]["”’)]?\s+|["“])$/.test(before) && before !== '';
	if (!write) console.log(`  ${start ? 'K' : 'k'} …${before.slice(-45)}[Anda]${t.slice(at + 4, at + 25)}`.replace(/\n/g, ' '));
	return start ? 'Kamu' : 'kamu';
});
const walk = (n, first = true) => {
	if (Array.isArray(n)) return n.map((x, i) => walk(x, i === 0));
	if (n && typeof n === 'object') return Object.fromEntries(Object.entries(n).map(([k, v]) => [k, k === 'text' && typeof v === 'string' ? swap(v, first) : k.startsWith('_') || typeof v !== 'object' ? v : walk(v)]));
	return n;
};
async function save(col, item, data, seo) {
	if (!write) return;
	await client.request('PUT', `/content/${col}/${item.id}`, { data, seo, _rev: item._rev });
	await client.publish(col, item.id, { publishedAt: item.publishedAt });
	console.log('saved', col, item.slug);
}
for (const item of pages) {
	const p = PAGE_DEFAULTS[item.slug];
	if (!p) continue;
	const data = { ...item.data, title: p.name, heading: p.heading, intro: p.intro };
	if (p.ctaLabel) Object.assign(data, { cta_label: p.ctaLabel, cta_url: p.ctaUrl });
	await save('pages', item, data, { ...item.seo, title: p.title, description: p.description });
}
for (const item of posts) {
	if (!write) console.log(item.slug, typeof item.data.body, item.draftRevisionId);
	const s = (v) => (typeof v === 'string' ? swap(v, true) : v);
	const data = { ...item.data, title: s(item.data.title), description: s(item.data.description), body: walk(item.data.body) };
	await save('posts', item, data, { ...item.seo, title: s(item.seo?.title), description: s(item.seo?.description) });
}
