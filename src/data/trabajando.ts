/**
 * "En qué estoy trabajando" (portada).
 * Edita esta lista: cada elemento es una tarjeta y aparecen en este mismo orden.
 * Si la lista queda vacía, la sección no se muestra.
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
	/** Subtítulo (opcional) */
	subtitulo?: string;
	/** Autor, plataforma o institución (opcional) */
	fuente?: string;
	/** Una frase: por qué o qué estás aprendiendo (opcional) */
	nota?: string;
	/** De 0 a 100 (opcional): muestra una barra de progreso */
	progreso?: number;
	/** Por defecto: 'en curso' */
	estado?: 'en curso' | 'terminado' | 'pausado' | 'proximo';
	/** URL externa (opcional): aparece como botón en la página del trabajo */
	enlace?: string;
};

export const TRABAJANDO: Trabajo[] = [
	{
		slug: 'ibm-data-science',
		tipo: 'certificacion',
		titulo: 'IBM Data Science Professional Certificate',
		fuente: 'IBM · Coursera',
	},
	{
		slug: 'wills-mineral-processing',
		tipo: 'libro',
		titulo: 'Mineral Processing Technology',
		subtitulo: 'An Introduction to the Practical Aspects of Ore Treatment and Mineral Recovery',
		fuente: 'Barry A. Wills, Tim Napier-Munn',
	},
	{
		slug: 'oraculo-manual',
		tipo: 'libro',
		titulo: 'Oráculo manual y arte de prudencia',
		fuente: 'Baltasar Gracián',
	},
	{
		slug: 'tesis',
		tipo: 'tesis',
		titulo: 'Predicción de leyes y recuperación en flotación con machine learning',
		fuente: 'Tesis de pregrado',
		nota: 'Modelos que predicen las leyes de los concentrados de plomo y zinc, y sus recuperaciones, en una planta concentradora, con datos de proceso y la metodología CRISP-DM.',
	},
];

export const getTrabajo = (slug: string) => TRABAJANDO.find((t) => t.slug === slug);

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
