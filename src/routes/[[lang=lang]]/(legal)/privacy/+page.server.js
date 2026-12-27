import { fetchLegalText } from '#lib/legal.js';

export async function load({ fetch }) {
	return { text: await fetchLegalText(fetch, 'privacy_policy') };
}
