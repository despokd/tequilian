/**
 * @param {Date} date
 * @param {string} locale
 */
export function formatDate(date, locale) {
	return date.toLocaleDateString(locale, { month: 'long', day: 'numeric', year: 'numeric' });
}

/**
 * Fallback preview image derived from the first tag.
 * @param {string[]} tags
 */
export function tagPreview(tags) {
	return tags.length > 0
		? '/thumbnails/tags/' + tags[0].toLowerCase().replaceAll(' ', '-') + '.png'
		: null;
}
