import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE } from '../../config';
import { renderOg } from '../../lib/og';
import { getPosts } from '../../utils';

export const getStaticPaths = (async () => {
	const posts = await getPosts();
	return [
		{ params: { slug: 'default' }, props: { title: SITE.title, subtitle: SITE.description, tags: [] as string[] } },
		...posts.map((p) => ({
			params: { slug: p.id },
			props: { title: p.data.title, subtitle: p.data.description, tags: p.data.tags },
		})),
	];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
	const png = await renderOg(props as { title: string; subtitle?: string; tags: string[] });
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
