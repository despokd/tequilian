export const prerender = true;

const website = 'https://tequilian.de';
const pages = ['links', 'imprint', 'privacy'];

export function GET() {
	return new Response(sitemap(pages), {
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
 * @param {string[]} pages
 */
const sitemap = (pages) => `<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${url(website)}${pages.map((page) => url(`${website}/${page}`)).join('')}
</urlset>`;
