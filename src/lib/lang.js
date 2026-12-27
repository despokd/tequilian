/** @typedef {'de' | 'en'} Lang */

/** @type {Lang[]} */
export const LANGS = ['de', 'en'];

/**
 * Language of a page, from the optional `[[lang=lang]]` route parameter.
 * @param {{ lang?: string }} params
 * @returns {Lang}
 */
export const langOf = (params) => (params.lang === 'en' ? 'en' : 'de');

/**
 * Address of a page in a language: German lives at `/`, English at `/en`.
 * @param {Lang} lang
 * @param {string} path address of the German page
 */
export function localize(lang, path) {
	if (lang === 'de') return path;
	return path === '/' ? '/en' : '/en' + path;
}

/**
 * The German address of a page in any language.
 * @param {string} pathname
 */
export const basePath = (pathname) => pathname.replace(/^\/en(?=\/|$)/, '') || '/';
