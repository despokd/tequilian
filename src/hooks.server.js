import themeInit from '@despokd/kd-design-system/theme-init.js?raw';
import { langOf } from '#lib/lang.js';

/**
 * Sets the language, and puts KD's theme script into the head of every page,
 * so a stored theme applies before the first paint.
 * @type {import('@sveltejs/kit').Handle}
 */
export function handle({ event, resolve }) {
	return resolve(event, {
		transformPageChunk: ({ html }) =>
			html
				.replace('%lang%', langOf(event.params))
				.replace('%theme-init%', () => `<script>${themeInit}</script>`)
	});
}
