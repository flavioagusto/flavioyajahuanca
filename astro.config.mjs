// @ts-check
import mdx from '@astrojs/mdx';
import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { SITE } from './src/config.ts';
import { remarkCallouts } from './src/plugins/remark-callouts.mjs';
import { remarkReadingTime } from './src/plugins/remark-reading-time.mjs';

// https://astro.build/config
export default defineConfig({
	site: SITE.url,
	base: SITE.base,
	trailingSlash: 'always',
	integrations: [mdx(), sitemap()],
	prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
	markdown: {
		remarkPlugins: [remarkMath, remarkReadingTime, remarkCallouts],
		rehypePlugins: [
			rehypeHeadingIds,
			rehypeKatex,
			[
				rehypeAutolinkHeadings,
				{
					behavior: 'append',
					properties: { className: ['heading-anchor'], ariaHidden: 'true', tabIndex: -1, 'data-pagefind-ignore': '' },
					content: { type: 'text', value: '#' },
				},
			],
		],
		shikiConfig: {
			themes: { light: 'github-light', dark: 'vitesse-dark' },
			defaultColor: false,
			wrap: false,
		},
	},
	vite: { plugins: [tailwindcss()] },
});
