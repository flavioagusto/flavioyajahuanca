import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';
import satori from 'satori';
import { html } from 'satori-html';
import { AUTHOR, SITE } from '../config';

const fontFile = (w: number) =>
	readFileSync(resolve(process.cwd(), `node_modules/@fontsource/geist/files/geist-latin-${w}-normal.woff`));
const fonts = [
	{ name: 'Geist', data: fontFile(400), weight: 400 as const, style: 'normal' as const },
	{ name: 'Geist', data: fontFile(700), weight: 700 as const, style: 'normal' as const },
];

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Genera una imagen Open Graph de 1200×630 en PNG. */
export async function renderOg({ title, subtitle, tags = [] }: { title: string; subtitle?: string; tags?: string[] }) {
	const size = title.length > 70 ? 54 : title.length > 40 ? 64 : 76;
	const chips = tags
		.slice(0, 3)
		.map((t) => `<div style="display:flex;padding:8px 18px;border-radius:999px;background:rgba(165,180,252,.16);color:#c7d2fe;font-size:24px;margin-right:12px;">#${esc(t)}</div>`)
		.join('');
	const markup = html(`
	<div style="display:flex;flex-direction:column;justify-content:space-between;width:1200px;height:630px;padding:72px;box-sizing:border-box;background:linear-gradient(135deg,#0c0c0f 0%,#1e1b4b 60%,#4338ca 130%);font-family:Geist;color:#f4f4f5;">
		<div style="display:flex;align-items:center;">
			<div style="display:flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:14px;background:#4338ca;color:#fff;font-weight:700;font-size:30px;margin-right:16px;">F</div>
			<div style="display:flex;font-size:28px;color:#c7d2fe;">${esc(SITE.title)}</div>
		</div>
		<div style="display:flex;flex-direction:column;width:1056px;">
			<div style="display:flex;width:1056px;font-size:${size}px;line-height:1.12;font-weight:700;letter-spacing:-0.02em;">${esc(title)}</div>
			${subtitle ? `<div style="display:flex;width:1056px;margin-top:24px;font-size:30px;line-height:1.4;color:#a1a1aa;">${esc(subtitle)}</div>` : ''}
		</div>
		<div style="display:flex;align-items:center;justify-content:space-between;width:1056px;">
			<div style="display:flex;">${chips}</div>
			<div style="display:flex;font-size:24px;color:#a1a1aa;">${esc(AUTHOR.name)}</div>
		</div>
	</div>`);
	const svg = await satori(markup as any, { width: 1200, height: 630, fonts });
	return sharp(Buffer.from(svg)).png().toBuffer();
}
