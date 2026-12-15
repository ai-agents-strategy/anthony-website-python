import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getListedPosts } from '../lib/content';

export const prerender = false;

export async function GET(context) {
	const posts = await getListedPosts('id');

	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		customData: '<language>id</language>',
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.publishedAt,
			link: `/id/blog/${post.id}/`,
		})),
	});
}
