import type { APIRoute, GetStaticPaths } from 'astro';
import type { ImageMetadata } from 'astro';
import { getCollection } from 'astro:content';
import { renderOgPhoto } from '../../lib/og';

interface OgProps {
	sourcePath: string;
}

type LocalImageMetadata = ImageMetadata & { fsPath?: string };

export const getStaticPaths: GetStaticPaths = async () => {
	const posts = await getCollection('blog');

	return posts.flatMap((post) => {
		const heroImage = post.data.heroImage as LocalImageMetadata | undefined;
		if (!heroImage) return [];
		if (!heroImage.fsPath) {
			throw new Error(`heroImage untuk "${post.id}" tidak punya path lokal`);
		}

		return [{ params: { slug: post.id }, props: { sourcePath: heroImage.fsPath } }];
	});
};

export const GET: APIRoute = async ({ props }) => {
	const { sourcePath } = props as OgProps;
	const jpeg = await renderOgPhoto(sourcePath);

	return new Response(new Uint8Array(jpeg), {
		headers: {
			'Content-Type': 'image/jpeg',
		},
	});
};
