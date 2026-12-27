import { redirect } from '@sveltejs/kit';
import { LINKS_URL } from '#lib/links.js';

export function load() {
	redirect(301, LINKS_URL, { external: true });
}
