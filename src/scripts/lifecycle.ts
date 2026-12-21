/**
 * Ejecuta `fn` ahora y después de cada navegación con View Transitions.
 *
 * Los scripts de Astro son módulos: según el orden de carga, el evento
 * `astro:page-load` inicial puede dispararse antes de que un módulo registre
 * su listener. Por eso se ejecuta también de inmediato. `fn` debe ser
 * idempotente (usar guardas tipo data-bound) porque puede correr dos veces.
 */
export function onPageLoad(fn: () => void): void {
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', fn, { once: true });
	} else {
		fn();
	}
	document.addEventListener('astro:page-load', fn);
}
