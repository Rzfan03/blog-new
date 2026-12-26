import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { SITE_TITLE } from '../../consts';

interface OgProps {
	title: string;
	label: string;
}

function escapeXml(value: string) {
	return value.replace(/[<>&"']/g, (character) => {
		const entities: Record<string, string> = {
			'<': '&lt;',
			'>': '&gt;',
			'&': '&amp;',
			'"': '&quot;',
			"'": '&apos;',
		};
		return entities[character];
	});
}

function wrapTitle(title: string, maxChars = 26) {
	const words = title.split(/\s+/);
	const lines: string[] = [];
	let current = '';

	for (const word of words) {
		const next = current ? `${current} ${word}` : word;
		if (next.length > maxChars && current) {
			lines.push(current);
			current = word;
		} else {
			current = next;
		}
	}
	if (current) lines.push(current);

	if (lines.length <= 3) return lines;
	return [...lines.slice(0, 2), `${lines.slice(2).join(' ').slice(0, maxChars - 1)}…`];
}

export const getStaticPaths: GetStaticPaths = async () => {
	const posts = await getCollection('blog');

	return [
		{
			params: { slug: 'default' },
			props: { title: 'Catatan tentang pikiran dan keseharian', label: SITE_TITLE },
		},
		...posts.map((post) => ({
			params: { slug: post.id },
			props: { title: post.data.title, label: SITE_TITLE },
		})),
	];
};

export const GET: APIRoute = async ({ props }) => {
	const { title, label } = props as OgProps;
	const lines = wrapTitle(title);
	const titleSize = lines.length > 2 ? 54 : 64;
	const startY = 300;
	const lineHeight = titleSize + 18;
	const tspans = lines
		.map(
			(line, index) =>
				`<tspan x="96" dy="${index === 0 ? 0 : lineHeight}">${escapeXml(line)}</tspan>`,
		)
		.join('');

	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
		<rect width="1200" height="630" fill="#0b0b0b" />
		<text x="96" y="112" fill="#9a9a9a" font-family="Arial, Helvetica, sans-serif" font-size="28">${escapeXml(label)}</text>
		<text x="96" y="${startY}" fill="#f2f2f2" font-family="Arial, Helvetica, sans-serif" font-size="${titleSize}" font-weight="700" letter-spacing="-1.5">${tspans}</text>
		<text x="96" y="548" fill="#9a9a9a" font-family="Arial, Helvetica, sans-serif" font-size="26">Catatan pikiran, kesehatan mental, dan teknologi</text>
	</svg>`;

	const png = await sharp(Buffer.from(svg)).png().toBuffer();

	return new Response(new Uint8Array(png), {
		headers: {
			'Content-Type': 'image/png',
		},
	});
};
