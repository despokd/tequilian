import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter({ pages: 'build', assets: 'build', fallback: '404.html' }),
			preprocess: vitePreprocess(),
			prerender: {
				entries: ['*', '/en', '/api/snippets.json', '/sitemap.xml']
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
