import adapter from '@sveltejs/adapter-static';
import preprocess from 'svelte-preprocess';
import { mdsvex } from 'mdsvex';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({ pages: 'build', assets: 'build', fallback: null }),

		// Static build for the VPS: prerender every page plus the JSON/XML endpoints
		prerender: {
			default: true,
			entries: ['*', '/api/snippets.json', '/sitemap.xml']
		},

		// Override http methods in the Todo forms
		methodOverride: {
			allowed: ['PATCH', 'DELETE']
		},

		// Inline only the build-time values the code reads (not the whole environment)
		vite: {
			define: {
				'process.env.GOOGLE_SITE_VERIFICATION': JSON.stringify(
					process.env.GOOGLE_SITE_VERIFICATION || ''
				)
			}
		},
	},

	extensions: ['.svelte', '.md'],
	preprocess: [
		preprocess({
			scss: true
		}),
		mdsvex({
			extensions: ['.md'],
			layout: {
				snippets: 'src/routes/snippets/_snippet.svelte'
			}
		})
	]
};

export default config;
