import { getCollection, render, type CollectionEntry } from 'astro:content';
import { SITE } from './config';
import { TRABAJANDO } from './data/trabajando';

export type Post = CollectionEntry<'blog'>;

/** Prefija una ruta con el `base` del sitio. url('/blog/') */
export function url(path = '/'): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** URL absoluta (para OG, RSS, canonical). */
export function absoluteUrl(path: string): string {
	return new URL(url(path), SITE.url).toString();
}

/** Posts publicados, del más nuevo al más antiguo. Los borradores solo se ven en dev. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function slugifyTag(tag: string): string {
	return tag
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/** Todos los tags con su conteo, ordenados por uso. */
export function collectTags(posts: Post[]) {
	const map = new Map<string, { slug: string; name: string; count: number }>();
	for (const post of posts) {
		for (const name of post.data.tags) {
			const slug = slugifyTag(name);
			const entry = map.get(slug);
			if (entry) entry.count++;
			else map.set(slug, { slug, name, count: 1 });
		}
	}
	return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'es'));
}

const dateFmt = new Intl.DateTimeFormat('es-PE', {
	day: 'numeric',
	month: 'long',
	year: 'numeric',
	timeZone: 'UTC',
});
export const formatDate = (d: Date) => dateFmt.format(d);

export type PostMeta = { post: Post; minutes: number };

/** Posts con su tiempo de lectura calculado (remark plugin). */
export async function getPostsWithMeta(): Promise<PostMeta[]> {
	const posts = await getPosts();
	return Promise.all(
		posts.map(async (post) => {
			const { remarkPluginFrontmatter } = await render(post);
			return { post, minutes: (remarkPluginFrontmatter.minutes as number) ?? 1 };
		}),
	);
}

/**
 * Posts agrupados por trabajo (slug de src/data/trabajando.ts), del más nuevo al más antiguo.
 * Falla la compilación si un post usa un slug que no existe, para detectar errores de tipeo.
 */
export function groupPostsByTrabajo(items: PostMeta[]): Map<string, PostMeta[]> {
	const valid = new Set(TRABAJANDO.map((t) => t.slug));
	const map = new Map<string, PostMeta[]>(TRABAJANDO.map((t) => [t.slug, []]));
	for (const item of items) {
		for (const slug of item.post.data.trabajo) {
			if (!valid.has(slug)) {
				throw new Error(
					`El post "${item.post.id}" usa trabajo: '${slug}', que no existe en src/data/trabajando.ts. Slugs válidos: ${[...valid].join(', ')}`,
				);
			}
			map.get(slug)!.push(item);
		}
	}
	return map;
}
