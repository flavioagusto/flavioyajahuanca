import { visit } from 'unist-util-visit';

const TYPES = {
	NOTE: 'Nota',
	TIP: 'Consejo',
	IMPORTANT: 'Importante',
	WARNING: 'Advertencia',
	CAUTION: 'Precaución',
};

/**
 * Cajas destacadas al estilo GitHub:
 *   > [!NOTE]
 *   > Texto de la nota.
 * Tipos: NOTE, TIP, IMPORTANT, WARNING, CAUTION.
 */
export function remarkCallouts() {
	return (tree) => {
		visit(tree, 'blockquote', (node) => {
			const p = node.children[0];
			const t = p?.type === 'paragraph' ? p.children[0] : undefined;
			if (t?.type !== 'text') return;
			const m = t.value.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/i);
			if (!m) return;
			const type = m[1].toUpperCase();
			t.value = t.value.slice(m[0].length);
			if (!t.value) p.children.shift();
			if (p.children[0]?.type === 'break') p.children.shift();
			if (p.children.length === 0) node.children.shift();
			node.data = {
				hName: 'aside',
				hProperties: {
					className: ['callout', `callout-${type.toLowerCase()}`],
					'data-callout': TYPES[type],
					role: 'note',
				},
			};
		});
	};
}
