// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { SITE } from './src/config.ts';
import { remarkReadingTime } from './src/plugins/remark-reading-time.mjs';

// https://astro.build/config
export default defineConfig({
	site: SITE.url,
	base: SITE.base,
	trailingSlash: 'always',
	integrations: [mdx(), sitemap()],
	prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
	markdown: {
		remarkPlugins: [remarkMath, remarkReadingTime],
		rehypePlugins: [rehypeKatex],
		shikiConfig: {
			themes: { light: 'github-light', dark: 'vitesse-dark' },
			defaultColor: false,
			wrap: false,
		},
	},
	vite: { plugins: [tailwindcss()] },
});
