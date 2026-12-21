/**
 * Ajustes centrales del sitio. Cambia aquí tus datos y se actualiza todo.
 */
const GITHUB_USER = 'tu-usuario'; // <- tu usuario de GitHub
const REPO = `${GITHUB_USER}.github.io`; // repo de usuario => sin "base"

export const SITE = {
	/** URL final del sitio (si usas dominio propio, ponlo aquí). */
	url: `https://${GITHUB_USER}.github.io`,
	/** Subruta. '/' para repo usuario.github.io; '/nombre-repo' si va en subruta. */
	base: '/',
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
	repo: '', // ej. 'tu-usuario/tu-usuario.github.io'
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
