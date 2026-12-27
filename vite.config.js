import { existsSync } from 'node:fs';
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

const staticAdapter = adapter({ pages: 'build', assets: 'build', fallback: undefined });

/**
 * `src/lib/link-images.js` downloads preview images while pages prerender, which is
 * after Vite has copied `static/`, so add them to the client files here.
 * @type {import('@sveltejs/kit').Adapter}
 */
const adapterWithLinkPreviews = {
	...staticAdapter,
	async adapt(builder) {
		const images = 'static/link-previews';
		if (existsSync(images)) {
			builder.copy(images, `${builder.getClientDirectory()}/link-previews`);
		}
		await staticAdapter.adapt(builder);
	}
};

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapterWithLinkPreviews,
			preprocess: vitePreprocess(),
			prerender: {
				entries: ['*', '/api/snippets.json', '/sitemap.xml']
			}
		})
	],

	// Inline only the build-time values the code reads (not the whole environment)
	define: {
		'import.meta.env.GOOGLE_SITE_VERIFICATION': JSON.stringify(
			process.env.GOOGLE_SITE_VERIFICATION || ''
		)
	}
});
