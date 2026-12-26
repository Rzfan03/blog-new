import { SITE_AUTHOR, SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export function absoluteUrl(pathOrUrl: string, site: URL | undefined): string {
	if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
	return new URL(pathOrUrl, site ?? 'https://example.com').href;
}

export function websiteSchema(site: URL | undefined) {
	const url = site?.href ?? 'https://example.com/';
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': `${url}#website`,
		name: SITE_TITLE,
		url,
		description: SITE_DESCRIPTION,
		inLanguage: 'id-ID',
		author: {
			'@type': 'Person',
			name: SITE_AUTHOR,
			url,
		},
	};
}

export function blogSchema(
	site: URL | undefined,
	posts: Array<{ id: string; data: { title: string; description: string; pubDate: Date; updatedDate?: Date } }>,
) {
	const url = site?.href ?? 'https://example.com/';
	return {
		'@context': 'https://schema.org',
		'@type': 'Blog',
		'@id': `${url}#blog`,
		name: SITE_TITLE,
		description: SITE_DESCRIPTION,
		url,
		inLanguage: 'id-ID',
		publisher: {
			'@type': 'Person',
			name: SITE_AUTHOR,
			url,
		},
		blogPost: posts.map((post) => ({
			'@type': 'BlogPosting',
			headline: post.data.title,
			description: post.data.description,
			url: new URL(`/blog/${post.id}/`, url).href,
			datePublished: post.data.pubDate.toISOString(),
			dateModified: (post.data.updatedDate ?? post.data.pubDate).toISOString(),
		})),
	};
}

export function articleSchema(options: {
	site: URL | undefined;
	url: string;
	title: string;
	description: string;
	pubDate: Date;
	updatedDate?: Date;
	image: string;
	tags: string[];
}) {
	const { site, url, title, description, pubDate, updatedDate, image, tags } = options;
	const siteUrl = site?.href ?? 'https://example.com/';
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		'@id': `${url}#article`,
		headline: title,
		description,
		image: [image],
		datePublished: pubDate.toISOString(),
		dateModified: (updatedDate ?? pubDate).toISOString(),
		inLanguage: 'id-ID',
		url,
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': url,
		},
		author: {
			'@type': 'Person',
			name: SITE_AUTHOR,
			url: siteUrl,
		},
		publisher: {
			'@type': 'Person',
			name: SITE_AUTHOR,
			url: siteUrl,
		},
		isPartOf: {
			'@type': 'Blog',
			'@id': `${siteUrl}#blog`,
			name: SITE_TITLE,
			url: siteUrl,
		},
		keywords: tags.length > 0 ? tags.join(', ') : undefined,
		wordCount: undefined,
	};
}

export function breadcrumbSchema(site: URL | undefined, items: Array<{ name: string; url: string }>) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}
