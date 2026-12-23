import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';

export default [
	{ ignores: ['build/', '.svelte-kit/'] },
	js.configs.recommended,
	...svelte.configs.recommended,
	prettier,
	...svelte.configs.prettier,
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node }
		},
		rules: {
			// Served from the domain root (no `paths.base`), so plain hrefs are fine
			'svelte/no-navigation-without-resolve': 'off'
		}
	}
];
