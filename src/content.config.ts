import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string().max(120),
			description: z.string().max(220),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags: z.array(z.string()).default([]),
			cover: image().optional(),
			coverAlt: z.string().default(''),
			draft: z.boolean().default(false),
			/** Slugs de src/data/trabajando.ts con los que se relaciona el post */
			trabajo: z.array(z.string()).default([]),
		}),
});

export const collections = { blog };
