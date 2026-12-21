import { toString } from 'mdast-util-to-string';
import getReadingTime from 'reading-time';

/** Calcula el tiempo de lectura y lo expone en `remarkPluginFrontmatter.minutes`. */
export function remarkReadingTime() {
	return function (tree, { data }) {
		const { minutes } = getReadingTime(toString(tree));
		data.astro.frontmatter.minutes = Math.max(1, Math.ceil(minutes));
	};
}
