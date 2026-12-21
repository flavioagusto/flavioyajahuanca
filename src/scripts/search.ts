/** Carga Pagefind UI una sola vez y lo monta en un contenedor. */
const TRANSLATIONS = {
	placeholder: 'Buscar en el blog…',
	clear_search: 'Limpiar',
	load_more: 'Cargar más resultados',
	search_label: 'Buscar',
	filters_label: 'Filtros',
	zero_results: 'Sin resultados para [SEARCH_TERM]',
	many_results: '[COUNT] resultados para [SEARCH_TERM]',
	one_result: '[COUNT] resultado para [SEARCH_TERM]',
	searching: 'Buscando [SEARCH_TERM]…',
};

let loader: Promise<void> | null = null;

function loadPagefind(bundle: string): Promise<void> {
	if ((window as any).PagefindUI) return Promise.resolve();
	loader ??= new Promise<void>((ok, fail) => {
		const css = document.createElement('link');
		css.rel = 'stylesheet';
		css.href = `${bundle}pagefind-ui.css`;
		document.head.appendChild(css);
		const s = document.createElement('script');
		s.src = `${bundle}pagefind-ui.js`;
		s.onload = () => ok();
		s.onerror = () => {
			loader = null;
			fail(new Error('Pagefind no disponible'));
		};
		document.head.appendChild(s);
	});
	return loader;
}

let counter = 0;

/**
 * Monta la búsqueda en `el` (que debe tener data-bundle).
 * Devuelve false si el índice no existe (por ejemplo, en `npm run dev`).
 */
export async function mountSearch(el: HTMLElement, autofocus = false): Promise<boolean> {
	if (el.dataset.ready || el.dataset.mounting) {
		if (autofocus) el.querySelector<HTMLInputElement>('input')?.focus();
		return true;
	}
	el.dataset.mounting = '1';
	try {
		await loadPagefind(el.dataset.bundle!);
	} catch {
		delete el.dataset.mounting;
		return false;
	}
	el.id ||= `pagefind-${++counter}`;
	el.dataset.ready = '1';
	new (window as any).PagefindUI({
		element: `#${el.id}`,
		bundlePath: el.dataset.bundle,
		showImages: false,
		showSubResults: true,
		autofocus,
		translations: TRANSLATIONS,
	});
	return true;
}
