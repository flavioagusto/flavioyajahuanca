/**
 * "En qué estoy trabajando" (portada).
 * Edita esta lista: cada elemento es una tarjeta y aparecen en este mismo orden.
 * Si la lista queda vacía, la sección no se muestra.
 */
export type Trabajo = {
	/** libro | curso | proyecto | certificacion | otro */
	tipo: 'libro' | 'curso' | 'proyecto' | 'certificacion' | 'otro';
	/** Nombre del libro, curso o proyecto */
	titulo: string;
	/** Autor, plataforma o institución (opcional) */
	fuente?: string;
	/** Una frase: por qué o qué estás aprendiendo (opcional) */
	nota?: string;
	/** De 0 a 100 (opcional) */
	progreso?: number;
	/** Por defecto: 'en curso' */
	estado?: 'en curso' | 'terminado' | 'pausado' | 'proximo';
	/** URL (opcional): la tarjeta se vuelve clicable */
	enlace?: string;
};

export const TRABAJANDO: Trabajo[] = [
	{
		tipo: 'libro',
		titulo: 'Título del libro que estás leyendo',
		fuente: 'Autor del libro',
		nota: 'Reemplaza esta tarjeta con tu libro actual.',
		progreso: 45,
	},
	{
		tipo: 'curso',
		titulo: 'Nombre del curso que estás llevando',
		fuente: 'Plataforma o institución',
		nota: 'Reemplaza esta tarjeta con tu curso actual.',
		progreso: 70,
	},
	{
		tipo: 'proyecto',
		titulo: 'Nombre de tu proyecto actual',
		fuente: 'Proyecto personal',
		nota: 'Reemplaza esta tarjeta con el proyecto en el que estás trabajando.',
	},
];
