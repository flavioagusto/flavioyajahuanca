/**
 * Ajustes centrales del sitio. Cambia aquí tus datos y se actualiza todo.
 */
const GITHUB_USER = 'flavioagusto';
const REPO = 'flavioyajahuanca';

export const SITE = {
	/** URL final del sitio, sin subruta (si usas dominio propio, ponlo aquí). */
	url: `https://${GITHUB_USER}.github.io`,
	/**
	 * Subruta donde vive el sitio. Como el repo NO se llama `usuario.github.io`,
	 * GitHub Pages lo publica en https://flavioagusto.github.io/flavioyajahuanca/
	 * Con dominio propio, cámbialo a '/'.
	 */
	base: `/${REPO}`,
	title: 'Flavio Yajahuanca',
	description:
		'Ciencia de datos, minería y metalurgia, programación y proyectos personales, desde la mirada de un ingeniero químico.',
	lang: 'es',
	locale: 'es_PE',
	postsPerPage: 6,
};

export const AUTHOR = {
	name: 'Flavio Yajahuanca',
	role: 'Ingeniero químico',
	bio: 'Escribo sobre ciencia de datos, minería y metalurgia, programación y proyectos personales.',
	github: `https://github.com/${GITHUB_USER}`,
	// linkedin: 'https://www.linkedin.com/in/tu-perfil',
};

export const REPO_URL = `https://github.com/${GITHUB_USER}/${REPO}`;

/**
 * Giscus: obtén los IDs en https://giscus.app y pégalos aquí.
 * Mientras estén vacíos, los comentarios no se muestran.
 */
export const GISCUS = {
	repo: '', // ej. 'flavioagusto/flavioyajahuanca'
	repoId: '',
	category: 'Announcements',
	categoryId: '',
};

export const NAV = [
	{ href: '/', label: 'Inicio' },
	{ href: '/blog/', label: 'Blog' },
	{ href: '/tags/', label: 'Tags' },
	{ href: '/sobre-mi/', label: 'Sobre mí' },
];

/**
 * Temas destacados en la portada. `tag` debe coincidir con un tag de tus posts.
 * Iconos disponibles: chart, flask, code, spark.
 */
export const TOPICS = [
	{ tag: 'ciencia de datos', title: 'Ciencia de datos', desc: 'Modelos, estadística aplicada y visualización con Python.', icon: 'chart' },
	{ tag: 'metalurgia', title: 'Minería y metalurgia', desc: 'Flotación, balances metalúrgicos y análisis de planta.', icon: 'flask' },
	{ tag: 'programación', title: 'Programación', desc: 'Herramientas, automatización y buenas prácticas.', icon: 'code' },
	{ tag: 'proyectos', title: 'Proyectos', desc: 'Lo que construyo por curiosidad en mis ratos libres.', icon: 'spark' },
] as const;
