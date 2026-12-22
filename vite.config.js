import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.md'],
			templates: { default: '/src/lib/layout/Snippet.svelte' },
			// mdsvex 0.x ran smartypants on every document by default
			smart_punctuation: true,
			// no SCSS/LESS grammar yet: CSS is close enough
			highlight: { languages: { scss: 'css', less: 'css' } }
		}),
		sveltekit({
			adapter: adapter({ pages: 'build', assets: 'build', fallback: undefined }),
			extensions: ['.svelte', '.md'],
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
