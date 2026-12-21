/**
 * "En qué estoy trabajando" (portada).
 * Edita esta lista: cada elemento es una tarjeta y aparecen en este mismo orden.
 * Si la lista queda vacía, la sección no se muestra.
 */
export type Trabajo = {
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
	/** URL (opcional): la tarjeta se vuelve clicable */
	enlace?: string;
};

export const TRABAJANDO: Trabajo[] = [
	{
		tipo: 'certificacion',
		titulo: 'IBM Data Science Professional Certificate',
		fuente: 'IBM · Coursera',
	},
	{
		tipo: 'libro',
		titulo: 'Mineral Processing Technology',
		subtitulo: 'An Introduction to the Practical Aspects of Ore Treatment and Mineral Recovery',
		fuente: 'Barry A. Wills, Tim Napier-Munn',
	},
	{
		tipo: 'libro',
		titulo: 'Oráculo manual y arte de prudencia',
		fuente: 'Baltasar Gracián',
	},
	{
		tipo: 'tesis',
		titulo: 'Predicción de leyes y recuperación en flotación con machine learning',
		fuente: 'Tesis de pregrado',
		nota: 'Modelos que predicen las leyes de los concentrados de plomo y zinc, y sus recuperaciones, en una planta concentradora, con datos de proceso y la metodología CRISP-DM.',
	},
];
