import { fetchAllLinkMetadata } from '$lib/link-preview.js';
import links from './data.json';

export async function load({ fetch }) {
	return {
		links,
		previews: await fetchAllLinkMetadata(
			fetch,
			links.map((link) => link.url)
		)
	};
}
