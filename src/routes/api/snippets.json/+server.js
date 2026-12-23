import { json } from '@sveltejs/kit';
import { getSnippets } from '#lib/snippets.js';

export const prerender = true;

export function GET() {
	return json(getSnippets());
}
