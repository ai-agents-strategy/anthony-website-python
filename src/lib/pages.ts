// The copy of a commercial page from EmDash's `pages` collection, merged over the values in
// src/data/pages.ts so an empty field (or a missing entry) falls back to the code copy.
// Meta title and description come from the entry's SEO panel.
import { getEmDashEntry } from 'emdash';
import { PAGE_DEFAULTS, type PageCopy } from '../data/pages';

type Raw = Record<string, any>;

const pick = (value: unknown, fallback = '') => (typeof value === 'string' && value.trim() ? value.trim() : fallback);

export async function getPageCopy(slug: string): Promise<PageCopy & { body: unknown[] }> {
	const base = PAGE_DEFAULTS[slug];
	if (!base) throw new Error(`No default copy for page "${slug}"`);
	let d: Raw = {};
	try {
		const { entry, error } = await getEmDashEntry('pages', slug, { locale: 'id' });
		if (error) throw error;
		// The site is Indonesian: never let an older English entry win over the code copy.
		if (entry && (entry.data as Raw).locale === 'id') d = entry.data as Raw;
	} catch (err) {
		// The page must still render if EmDash is unreachable: log it and use the code copy.
		console.error(`pages/${slug}:`, err);
	}
	return {
		title: pick(d.seo?.title, base.title),
		description: pick(d.seo?.description, base.description),
		heading: pick(d.heading, base.heading),
		intro: pick(d.intro, base.intro),
		ctaLabel: pick(d.cta_label, base.ctaLabel),
		ctaUrl: pick(d.cta_url, base.ctaUrl),
		body: Array.isArray(d.body) ? d.body : [],
	};
}
