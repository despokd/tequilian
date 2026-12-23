import { error, redirect } from '@sveltejs/kit';
import { slugs, snippetUrl } from '#lib/snippets.js';

export function entries() {
	return slugs.map((slug) => ({ slug }));
}

export function load({ params }) {
	if (!slugs.includes(params.slug)) error(404);

	redirect(301, snippetUrl(params.slug), { external: true });
}
