import { getSnippets } from '$lib/snippets.js';

export const prerender = true;

const website = 'https://tequilian.de';
const pages = ['snippets', 'links', 'imprint'];

export function GET() {
	return new Response(sitemap(getSnippets(), pages), {
		headers: {
			'Cache-Control': 'max-age=0, s-maxage=3600',
			'Content-Type': 'application/xml'
		}
	});
}

/** @param {string} loc */
const url = (loc) => `
  <url>
    <loc>${loc}</loc>
    <changefreq>daily</changefreq>
    <priority>0.7</priority>
  </url>`;

/**
 * @param {{ path: string }[]} snippets
 * @param {string[]} pages
 */
const sitemap = (snippets, pages) => `<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${url(website)}${pages.map((page) => url(`${website}/${page}`)).join('')}${snippets
	.map((snippet) => url(website + snippet.path))
	.join('')}
</urlset>`;
