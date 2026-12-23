import { redirect } from '@sveltejs/kit';
import { SNIPPETS_URL } from '#lib/snippets.js';

export function load() {
	redirect(301, SNIPPETS_URL, { external: true });
}
