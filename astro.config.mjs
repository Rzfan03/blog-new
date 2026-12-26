// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

function resolveSiteUrl() {
	const candidates = [
		process.env.SITE_URL,
		process.env.VERCEL_PROJECT_PRODUCTION_URL,
		process.env.CF_PAGES_URL,
		process.env.URL,
		process.env.DEPLOY_PRIME_URL,
		process.env.VERCEL_URL,
	];
	const value = candidates.find(Boolean);
	if (!value) return undefined;
	return /^https?:\/\//.test(value) ? value : `https://${value}`;
}

const siteUrl = resolveSiteUrl() ?? 'https://rzfan-blogs.netlify.app';

// https://astro.build/config
export default defineConfig({
	site: siteUrl,
	redirects: {
		'/blog': '/',
	},
	integrations: [
		mdx(),
		sitemap({
			filter: (page) => !page.includes('/og/'),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
