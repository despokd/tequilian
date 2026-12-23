import snippets from './snippets.json';

/** The snippets moved here, under the same `/snippets/<slug>` paths */
export const SNIPPETS_URL = 'https://kdomaratius.de/snippets';

/** Old slugs whose post has a different slug on kdomaratius.de */
const renamed = {
	'css-for-ie': 'css-only-for-ie',
	'wordpress-login-anpassen': 'customize-wordpress-login',
	'workaround-prestashop-error-on-installation-an-error-has-occurrederror':
		'workaround-prestashop-error-on-installation-an-error-has-occurred'
};

/** @param {string} path */
const slugOf = (path) => path.slice('/snippets/'.length);

/** Every slug that was ever published here */
export const slugs = [
	...new Set([...snippets.map(({ path }) => slugOf(path)), ...Object.keys(renamed)])
];

/** @param {string} slug */
export function snippetUrl(slug) {
	return `${SNIPPETS_URL}/${renamed[slug] ?? slug}`;
}

/**
 * Metadata of the moved snippets, newest first, with their new URL.
 */
export function getSnippets() {
	return snippets.map((snippet) => ({ ...snippet, url: snippetUrl(slugOf(snippet.path)) }));
}
