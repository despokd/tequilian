import { getSnippets } from '#lib/snippets.js';
import { fetchAllLinkMetadata } from '#lib/link-preview.js';
import links from './links/data.json';

export async function load({ fetch }) {
	const linksFirst = links[0];
	const linksLatest = links[links.length - 1];

	return {
		snippets: getSnippets().slice(0, 2),
		linksFirst,
		linksLatest,
		previews: await fetchAllLinkMetadata(fetch, [linksFirst.url, linksLatest.url])
	};
}
