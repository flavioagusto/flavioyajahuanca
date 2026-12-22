/**
 * "En qué estoy trabajando" y "Lo que viene" (portada).
 * Edita esta lista: cada elemento es una tarjeta y aparecen en este mismo orden.
 * Los que tienen `estado: 'proximo'` van a "Lo que viene"; el resto, a "En qué estoy trabajando".
 * Si una sección queda vacía, no se muestra.
 */
export type Trabajo = {
	/**
	 * Identificador para la URL (/trabajando/<slug>/) y para relacionar posts:
	 * en el frontmatter de un post pon `trabajo: ['<slug>']`.
	 */
	slug: string;
	/** libro | curso | proyecto | certificacion | tesis | otro */
	tipo: 'libro' | 'curso' | 'proyecto' | 'certificacion' | 'tesis' | 'otro';
	/** Nombre del libro, curso o proyecto */
	titulo: string;
	/** Nombre corto para el dashboard de avance (si no, se usa el título) */
	corto?: string;
	/** Subtítulo (opcional) */
	subtitulo?: string;
	/** Autor, plataforma o institución (opcional) */
	fuente?: string;
	/** Una frase: por qué o qué estás aprendiendo (opcional) */
	nota?: string;
	/** De 0 a 100 (opcional): avance para el dashboard */
	progreso?: number;
	/**
	 * Alternativa a `progreso` cuando el avance se cuenta en unidades
	 * (cursos, capítulos…): el porcentaje se calcula solo. Ej.: { hecho: 8.5, total: 12, unidad: 'cursos' }
	 */
	pasos?: { hecho: number; total: number; unidad: string };
	/** Por defecto: 'en curso'. Con 'proximo' aparece en "Lo que viene". */
	estado?: 'en curso' | 'terminado' | 'pausado' | 'proximo';
	/** Solo para 'proximo' (opcional): cuándo piensas empezar, p. ej. '2027' o 'Después de la tesis' */
	cuando?: string;
	/** URL externa (opcional): aparece como botón en la página del trabajo */
	enlace?: string;
};

export const TRABAJANDO: Trabajo[] = [
	{
		slug: 'ibm-data-science',
		tipo: 'certificacion',
		titulo: 'IBM Data Science Professional Certificate',
		corto: 'IBM Data Science',
		fuente: 'IBM · Coursera',
		pasos: { hecho: 8.5, total: 12, unidad: 'cursos' },
	},
	{
		slug: 'wills-mineral-processing',
		tipo: 'libro',
		titulo: 'Mineral Processing Technology',
		corto: 'Mineral Processing Technology (Wills)',
		subtitulo: 'An Introduction to the Practical Aspects of Ore Treatment and Mineral Recovery',
		fuente: 'Barry A. Wills, Tim Napier-Munn',
		progreso: 25,
	},
	{
		slug: 'meditaciones',
		tipo: 'libro',
		titulo: 'Meditaciones',
		corto: 'Meditaciones (Marco Aurelio)',
		fuente: 'Marco Aurelio',
		progreso: 0,
	},
	{
		slug: 'cant-hurt-me',
		tipo: 'libro',
		titulo: "Can't Hurt Me",
		corto: "Can't Hurt Me (Goggins)",
		subtitulo: 'Master Your Mind and Defy the Odds',
		fuente: 'David Goggins',
		progreso: 0,
	},
	{
		slug: 'tesis',
		tipo: 'tesis',
		titulo: 'Predicción de leyes y recuperación en flotación con machine learning',
		corto: 'Tesis: flotación con machine learning',
		fuente: 'Tesis de pregrado',
		progreso: 50,
		nota: 'Modelos que predicen las leyes de los concentrados de plomo y zinc, y sus recuperaciones, en una planta concentradora, con datos de proceso y la metodología CRISP-DM.',
	},
];

export const getTrabajo = (slug: string) => TRABAJANDO.find((t) => t.slug === slug);
export const esProximo = (t: Trabajo) => t.estado === 'proximo';
/** Lo que tengo entre manos (todo menos lo próximo) */
export const ACTUALES = TRABAJANDO.filter((t) => !esProximo(t));
/** Lo que voy a empezar más adelante */
export const PROXIMOS = TRABAJANDO.filter(esProximo);

const num = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 1 });

/** Avance en % (entero) y su detalle legible, o undefined si no hay dato. */
export function avanceDe(t: Trabajo): { pct: number; detalle: string } | undefined {
	if (t.pasos) {
		const pct = Math.round((t.pasos.hecho / t.pasos.total) * 100);
		return { pct, detalle: `${num.format(t.pasos.hecho)} de ${num.format(t.pasos.total)} ${t.pasos.unidad}` };
	}
	if (t.progreso !== undefined) return { pct: Math.round(t.progreso), detalle: `${Math.round(t.progreso)} % completado` };
	return undefined;
}

/** Etiqueta e icono por tipo (se usan en la portada, la página del trabajo y los posts). */
export const TIPO_INFO = {
	libro: { label: 'Libro', icon: 'book' },
	curso: { label: 'Curso', icon: 'cap' },
	proyecto: { label: 'Proyecto', icon: 'code' },
	certificacion: { label: 'Certificación', icon: 'award' },
	tesis: { label: 'Tesis', icon: 'cap' },
	otro: { label: 'Otro', icon: 'spark' },
} as const;

export const ESTADO_INFO = {
	'en curso': { label: 'En curso', cls: 'bg-accent-soft text-accent', dot: true },
	terminado: { label: 'Terminado', cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300', dot: false },
	pausado: { label: 'Pausado', cls: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300', dot: false },
	proximo: { label: 'Próximo', cls: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300', dot: false },
} as const;
