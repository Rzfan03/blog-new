import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_TITLE } from '../../consts';
import { renderOgCard } from '../../lib/og';

interface OgProps {
	title: string;
	label: string;
}

export const getStaticPaths: GetStaticPaths = async () => {
	const posts = await getCollection('blog');

	return [
		{
			params: { slug: 'default' },
			props: { title: 'Catatan tentang pikiran dan keseharian', label: SITE_TITLE },
		},
		...posts
			.filter((post) => !post.data.heroImage)
			.map((post) => ({
				params: { slug: post.id },
				props: { title: post.data.title, label: SITE_TITLE },
			})),
	];
};

export const GET: APIRoute = async ({ props }) => {
	const { title, label } = props as OgProps;
	const png = await renderOgCard(title, label);

	return new Response(new Uint8Array(png), {
		headers: {
			'Content-Type': 'image/png',
		},
	});
};
