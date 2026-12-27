const DIRECTUS_URL = 'https://directus.kdomaratius.de';

/**
 * A legal text from the Directus singleton `global`, as rich text per language.
 * Runs at build time (the pages are prerendered), so visitors never request Directus.
 * Throws if a text is missing: the build must not publish an empty legal page.
 * @param {typeof fetch} fetch
 * @param {'imprint' | 'privacy_policy'} field
 * @returns {Promise<{ de: string, en: string }>}
 */
export async function fetchLegalText(fetch, field) {
	const url = `${DIRECTUS_URL}/items/global?fields=translations.languages_code,translations.${field}`;
	const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
	if (!res.ok) throw new Error(`${url} → ${res.status}`);

	const { data } = await res.json();

	/** @param {string} language */
	const text = (language) => {
		const html = data.translations.find(
			(/** @type {Record<string, string>} */ row) => row.languages_code === language
		)?.[field];
		if (!html) throw new Error(`Directus has no "${field}" text for ${language}`);
		return html;
	};

	return { de: text('de-DE'), en: text('en-GB') };
}
