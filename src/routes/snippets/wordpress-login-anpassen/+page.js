import { redirect } from '@sveltejs/kit';

export function load() {
	redirect(301, '/snippets/customize-wordpress-login');
}
