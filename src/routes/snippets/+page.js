import { getSnippets } from '$lib/snippets.js';

export function load() {
	return { snippets: getSnippets() };
}
