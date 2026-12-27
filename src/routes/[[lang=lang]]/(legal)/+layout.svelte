<script>
	import '@fontsource/pacifico/latin-400.css';
	import { page } from '$app/state';
	import { _ } from '#lib/i18n.js';
	import { langOf, localize } from '#lib/lang.js';

	let { children } = $props();
</script>

<header class="container">
	<a href={localize(langOf(page.params), '/')} title={$_('general.home')}>Tequilian</a>
</header>

<main>
	{@render children()}
</main>

<style lang="scss">
	@use '../../../scss/abstract' as *;

	header {
		box-sizing: border-box;
		width: 100%;
		padding-block: 1rem;
	}

	a {
		width: fit-content;
		font-family: Pacifico, cursive;
		font-size: 1.75rem;
		color: color('text');
	}

	main {
		padding-bottom: var(--bar-space);
	}
</style>
