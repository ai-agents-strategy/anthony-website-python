#!/usr/bin/env node
/**
 * Build seed/seed.json: the EmDash content model plus the posts and projects from
 * scripts/emdash-import/content/ (the markdown the site was built from until 2026-11-29).
 *
 *   node scripts/emdash-import/build-seed.mjs
 *
 * EmDash applies the seed to an empty database during the setup wizard. The schema is always
 * applied; the content only when setup runs with "include content", which is how the live
 * database got its first posts. After that EmDash is the source: edit content in the admin,
 * not here. Re-running the seed on a database that has content skips entries that exist.
 *
 * - The markdown body becomes Portable Text with EmDash's converter (./pt.mjs, shared with
 *   chatagent.so). Astro rendered these posts without `breaks`, so single newlines are spaces.
 * - Quotes, dashes and ellipses are made typographic (“ ” ’ — …) outside code, as Astro's
 *   markdown (smartypants) rendered them. HTML comments (private writing notes) are dropped.
 * - `draft: true` posts are published with `hidden: true`: the page stays online (noindex) so
 *   old links keep working, but it is left out of /blog, the homepage, RSS and the sitemap.
 *   That is what the static site did with them.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { smartypantsu } from 'smartypants';
import { parse as parseYaml } from 'yaml';
import { toPortableText } from './pt.mjs';
import { PAGE_DEFAULTS } from '../../src/data/pages.ts';

const root = resolve(import.meta.dirname, '../..');
const contentDir = join(root, 'scripts/emdash-import/content');

const slugify = (s) =>
	String(s)
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[̀-ͯ]/g, '')
		.replace(/&/g, ' and ')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');

const iso = (d) => (d ? new Date(d instanceof Date ? d : /^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00Z` : d).toISOString() : undefined);

function read(dir) {
	return readdirSync(join(contentDir, dir))
		.filter((f) => f.endsWith('.md'))
		.sort()
		.map((file) => {
			const raw = readFileSync(join(contentDir, dir, file), 'utf-8');
			const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
			if (!m) throw new Error(`${dir}/${file}: no frontmatter`);
			return { slug: file.replace(/\.md$/, ''), fm: parseYaml(m[1]), body: m[2] };
		});
}

// Typographic punctuation per run of text, with code spans held out. The spans of one block
// are joined with a separator first, so a quote next to a bold word still opens or closes.
const SEP = '\uE000';
const CODE = '\uE001';
function smartSpans(spans) {
	const text = spans.filter((c) => c._type === 'span' || typeof c.text === 'string');
	const joined = text.map((c) => (c.marks?.includes('code') ? CODE : c.text)).join(SEP);
	const parts = smartypantsu(joined, 1).split(SEP);
	text.forEach((c, i) => {
		if (!c.marks?.includes('code') && parts[i] !== undefined) c.text = parts[i];
	});
}
function smarten(blocks) {
	for (const b of blocks) {
		if (b._type === 'block') smartSpans(b.children ?? []);
		if (b._type === 'table') for (const row of b.rows ?? []) for (const cell of row.cells ?? []) smartSpans(cell.content ?? []);
	}
	return blocks;
}
const body = (markdown) => smarten(toPortableText(markdown.replace(/<!--[\s\S]*?-->\n?/g, ''), { hardBreaks: false }));

const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== ''));

const tagLabels = new Map();
const posts = read('posts').map(({ slug, fm, body: md }) => {
	const tags = (fm.tags ?? []).map((t) => {
		tagLabels.set(slugify(t), String(t));
		return slugify(t);
	});
	return {
		id: `post-${slug}`,
		slug,
		status: 'published',
		data: clean({
			title: fm.title,
			description: fm.description,
			date: iso(fm.publishedAt),
			updated: iso(fm.updatedAt),
			featured: fm.featured === true,
			hidden: fm.draft === true,
			body: body(md),
		}),
		...(tags.length && { taxonomies: { tag: tags } }),
	};
});

const projects = read('projects').map(({ slug, fm, body: md }) => ({
	id: `project-${slug}`,
	slug,
	status: 'published',
	data: clean({
		title: fm.title,
		description: fm.description,
		stack: (fm.stack ?? []).join(', '),
		project_status: fm.status ?? 'active',
		repo_url: fm.repoUrl,
		demo_url: fm.demoUrl,
		article_slug: fm.articleSlug,
		featured: fm.featured === true,
		problem_statement: fm.problemStatement,
		business_impact: fm.businessImpact,
		before_after: fm.beforeAfter,
		body: body(md),
	}),
}));

// Commercial pages: the copy in src/data/pages.ts. Seed entries carry no SEO panel values, so
// the pages fall back to the code meta until it is filled in the admin.
const pages = Object.entries(PAGE_DEFAULTS).map(([slug, p]) => ({
	id: `page-${slug}`,
	slug,
	status: 'published',
	data: clean({ title: p.name, heading: p.heading, intro: p.intro, cta_label: p.ctaLabel, cta_url: p.ctaUrl }),
}));

const seed = {
	$schema: 'https://emdashcms.com/seed.schema.json',
	version: '1',
	meta: {
		name: 'anthony.id',
		description: 'Content model for www.anthony.id: posts (/blog/<slug>) and projects (/projects/<slug>).',
		author: 'Anthony Christmantoro',
	},
	settings: {
		title: 'Anthony Christmantoro',
		tagline: 'Growth marketing measured in incremental revenue',
		url: 'https://www.anthony.id',
		timezone: 'Asia/Jakarta',
		dateFormat: 'MMM d, yyyy',
	},
	collections: [
		{
			slug: 'posts',
			label: 'Posts',
			labelSingular: 'Post',
			description: 'Writing under /blog/<slug>.',
			icon: 'article',
			supports: ['drafts', 'revisions', 'preview', 'search', 'seo'],
			urlPattern: '/blog/{slug}',
			titleField: 'title',
			dateField: 'date',
			fields: [
				{ slug: 'title', label: 'Title', type: 'string', required: true, searchable: true },
				{ slug: 'description', label: 'Description (list view and meta description)', type: 'text', required: true, searchable: true },
				{ slug: 'date', label: 'Published date', type: 'datetime', required: true },
				{ slug: 'updated', label: 'Last updated', type: 'datetime' },
				{ slug: 'featured', label: 'Featured', type: 'boolean', defaultValue: false },
				{ slug: 'hidden', label: 'Hidden: online but noindex, and left out of /blog, the homepage, RSS and the sitemap', type: 'boolean', defaultValue: false },
				{ slug: 'body', label: 'Body', type: 'portableText', searchable: true },
			],
		},
		{
			slug: 'pages',
			label: 'Pages',
			labelSingular: 'Page',
			description: 'Commercial pages: meta (SEO panel), H1, intro and primary call to action. Slug home is /, every other slug is /<slug>. Layout and sections stay in the site code.',
			icon: 'file',
			supports: ['drafts', 'revisions', 'preview', 'seo'],
			urlPattern: '/{slug}',
			titleField: 'title',
			fields: [
				{ slug: 'title', label: 'Page name (admin only)', type: 'string', required: true },
				{ slug: 'heading', label: 'H1', type: 'string' },
				{ slug: 'intro', label: 'Intro under the H1', type: 'text', searchable: true },
				{ slug: 'cta_label', label: 'Primary button label (pages that have one)', type: 'string' },
				{ slug: 'cta_url', label: 'Primary button URL', type: 'url' },
				{ slug: 'body', label: 'Extra section (optional, shown at the end of the page)', type: 'portableText', searchable: true },
			],
		},
		{
			slug: 'projects',
			label: 'Projects',
			labelSingular: 'Project',
			description: 'Open-source projects under /projects/<slug>, listed on /stack.',
			icon: 'code',
			supports: ['drafts', 'revisions', 'preview'],
			urlPattern: '/projects/{slug}',
			titleField: 'title',
			fields: [
				{ slug: 'title', label: 'Title', type: 'string', required: true },
				{ slug: 'description', label: 'Description', type: 'text', required: true },
				{ slug: 'stack', label: 'Stack (comma separated)', type: 'string' },
				{ slug: 'project_status', label: 'Status', type: 'select', defaultValue: 'active', validation: { options: ['active', 'wip', 'archived'] } },
				{ slug: 'repo_url', label: 'Repository URL', type: 'url' },
				{ slug: 'demo_url', label: 'Demo URL', type: 'url' },
				{ slug: 'article_slug', label: 'Related post slug', type: 'string' },
				{ slug: 'featured', label: 'Featured', type: 'boolean', defaultValue: false },
				{ slug: 'problem_statement', label: 'The problem', type: 'text' },
				{ slug: 'business_impact', label: 'Business impact', type: 'text' },
				{ slug: 'before_after', label: 'Before → after (one pair per sentence, "before → after")', type: 'text' },
				{ slug: 'body', label: 'Body', type: 'portableText' },
			],
		},
	],
	taxonomies: [
		{
			name: 'tag',
			label: 'Tags',
			labelSingular: 'Tag',
			hierarchical: false,
			collections: ['posts'],
			terms: [...tagLabels].sort().map(([slug, label]) => ({ slug, label })),
		},
	],
	content: { posts, projects, pages },
};

writeFileSync(join(root, 'seed/seed.json'), JSON.stringify(seed, null, '\t') + '\n');
const blockTypes = {};
for (const e of [...posts, ...projects]) for (const b of e.data.body ?? []) blockTypes[b._type] = (blockTypes[b._type] ?? 0) + 1;
console.log(`seed/seed.json: ${posts.length} posts (${posts.filter((p) => p.data.hidden).length} hidden), ${projects.length} projects, ${tagLabels.size} tags`, blockTypes);
