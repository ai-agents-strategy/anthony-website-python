// Sitemap of the posts and projects in EmDash (linked from sitemap-index.xml through
// astro.config.mjs `customSitemaps`). Hidden posts are left out; lastmod is the updated
// date, or the published date.
import type { APIRoute } from 'astro';
import { getListedPosts, getProjects } from '../lib/content';

export const prerender = false;

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const GET: APIRoute = async ({ site }) => {
	const base = site ?? new URL('https://www.anthony.id');
	const posts = [...(await getListedPosts('en')), ...(await getListedPosts('id'))];
	const projects = await getProjects();
	const urls = [
		...posts.map((p) => ({ loc: new URL(`${p.locale === 'id' ? '/id' : ''}/blog/${p.id}/`, base).href, lastmod: (p.data.updatedAt ?? p.data.publishedAt).toISOString() })),
		...projects.map((p) => ({ loc: new URL(`/projects/${p.id}/`, base).href })),
	];
	const body =
		'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
		urls.map((u) => `<url><loc>${xml(u.loc)}</loc>${'lastmod' in u && u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n') +
		'\n</urlset>\n';
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
};
