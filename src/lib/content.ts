// Posts and projects, read from EmDash in the shape the pages used when they were markdown
// content collections (`{ id, data }`), so the templates barely changed in the move.
// The body is Portable Text; pages render it with emdash/ui's <PortableText>.
import { getEmDashCollection, getEmDashEntry, getTermsForEntries } from 'emdash';

export type Locale = 'en' | 'id';

export interface Post {
	id: string;
	locale: Locale;
	data: {
		title: string;
		description: string;
		publishedAt: Date;
		updatedAt?: Date;
		tags: string[];
		featured: boolean;
		/** Online but noindex, and left out of every list, RSS and the sitemap. */
		draft: boolean;
	};
	body: unknown[];
}

export interface Project {
	id: string;
	data: {
		title: string;
		description: string;
		stack: string[];
		status: 'active' | 'archived' | 'wip';
		repoUrl?: string;
		demoUrl?: string;
		articleSlug?: string;
		featured: boolean;
		problemStatement?: string;
		businessImpact?: string;
		beforeAfter?: string;
	};
	body: unknown[];
}

type Raw = Record<string, any>;
type Entry = { id: string; data: unknown };

/** The entry's database id (terms are stored by it); `entry.id` is the slug. */
const dbId = (e: Entry) => String((e.data as Raw).id ?? e.id);
/** The URL slug. `entry.id` carries the locale for non-default languages (`id/<slug>`). */
const slugOf = (e: Entry) => String((e.data as Raw).slug ?? e.id.replace(/^[a-z]{2}\//, ''));

async function published(collection: string, locale?: Locale): Promise<Entry[]> {
	const entries: Entry[] = [];
	let cursor: string | undefined;
	do {
		const page = await getEmDashCollection(collection, { status: 'published', limit: 100, cursor, ...(locale && { locale }) } as any);
		// A failed query must not look like an empty list.
		if (page.error) throw page.error;
		entries.push(...page.entries);
		cursor = page.nextCursor;
	} while (cursor);
	return entries;
}

const date = (v: unknown) => (v ? new Date(String(v)) : undefined);

function toPost(e: Entry, tags: string[]): Post {
	const d = e.data as Raw;
	return {
		id: slugOf(e),
		locale: d.locale === 'id' ? 'id' : 'en',
		data: {
			title: d.title ?? '',
			description: d.description ?? '',
			publishedAt: date(d.date) ?? date(d.publishedAt) ?? new Date(0),
			updatedAt: date(d.updated),
			tags,
			featured: d.featured === true,
			draft: d.hidden === true,
		},
		body: Array.isArray(d.body) ? d.body : [],
	};
}

function toProject(e: Entry): Project {
	const d = e.data as Raw;
	return {
		id: slugOf(e),
		data: {
			title: d.title ?? '',
			description: d.description ?? '',
			stack: String(d.stack ?? '')
				.split(',')
				.map((s) => s.trim())
				.filter(Boolean),
			status: ['active', 'archived', 'wip'].includes(d.project_status) ? d.project_status : 'active',
			repoUrl: d.repo_url || undefined,
			demoUrl: d.demo_url || undefined,
			articleSlug: d.article_slug || undefined,
			featured: d.featured === true,
			problemStatement: d.problem_statement || undefined,
			businessImpact: d.business_impact || undefined,
			beforeAfter: d.before_after || undefined,
		},
		body: Array.isArray(d.body) ? d.body : [],
	};
}

async function tagsFor(entries: Entry[]) {
	if (entries.length === 0) return new Map<string, string[]>();
	const terms = await getTermsForEntries('posts', entries.map(dbId), 'tag');
	return new Map(entries.map((e) => [slugOf(e), (terms.get(dbId(e)) ?? []).map((t: Raw) => String(t.label ?? t.slug))]));
}

/** Every published post of one language (English by default), newest first, including hidden
 * ones (filter on `data.draft`). English posts live under /blog/, Indonesian ones under /id/blog/. */
export async function getPosts(locale: Locale = 'en'): Promise<Post[]> {
	const entries = await published('posts', locale);
	const tags = await tagsFor(entries);
	return entries
		.map((e) => toPost(e, tags.get(slugOf(e)) ?? []))
		.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

/** Published posts that show in lists, RSS and the sitemap. */
export async function getListedPosts(locale: Locale = 'en'): Promise<Post[]> {
	return (await getPosts(locale)).filter((p) => !p.data.draft);
}

/** One post by slug (a preview link also shows a draft), or undefined. */
export async function getPost(slug: string, locale: Locale = 'en'): Promise<Post | undefined> {
	const { entry, error } = await getEmDashEntry('posts', slug, { locale });
	if (error) throw error;
	if (!entry) return undefined;
	// A slug can exist in one language only; never show an English post under /id/ or back.
	if (((entry.data as Raw).locale ?? 'en') !== locale) return undefined;
	const tags = await tagsFor([entry]);
	return toPost(entry, tags.get(slugOf(entry)) ?? []);
}

/** Every published project, featured first, then by slug (the order the markdown files had). */
export async function getProjects(): Promise<Project[]> {
	return (await published('projects'))
		.map(toProject)
		.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || a.id.localeCompare(b.id));
}

export async function getProject(slug: string): Promise<Project | undefined> {
	const { entry, error } = await getEmDashEntry('projects', slug);
	if (error) throw error;
	return entry ? toProject(entry) : undefined;
}
