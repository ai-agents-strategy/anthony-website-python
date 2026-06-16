import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		publishedAt: z.coerce.date(),
		updatedAt: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		featured: z.boolean().default(false),
		draft: z.boolean().default(false),
	}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		stack: z.array(z.string()).default([]),
		status: z.enum(['active', 'archived', 'wip']).default('active'),
		repoUrl: z.string().url().optional(),
		demoUrl: z.string().url().optional(),
		articleSlug: z.string().optional(),
		featured: z.boolean().default(false),
		problemStatement: z.string().optional(),
		businessImpact: z.string().optional(),
		beforeAfter: z.string().optional(),
	}),
});

const caseStudies = defineCollection({
	loader: glob({ base: './src/content/case-studies', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		publishedAt: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		repoUrl: z.string().url().optional(),
		featured: z.boolean().default(false),
	}),
});

const notes = defineCollection({
	loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		publishedAt: z.coerce.date(),
		tags: z.array(z.string()).default([]),
	}),
});

const products = defineCollection({
	loader: glob({ base: './src/content/products', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		status: z.enum(['live', 'beta', 'wip', 'archived']).default('wip'),
		category: z.string(),
		stack: z.array(z.string()).default([]),
		featured: z.boolean().default(false),
		link: z.string().optional(),
	}),
});

export const collections = {
	posts,
	projects,
	'case-studies': caseStudies,
	notes,
	products,
};
