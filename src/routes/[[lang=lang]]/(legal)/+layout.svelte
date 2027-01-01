<script>
	import { AppHeader } from '@despokd/kd-design-system-svelte';
	import { page } from '$app/state';
	import { _ } from '#lib/i18n.js';
	import { langOf, localize } from '#lib/lang.js';

	let { children } = $props();
</script>

<div class="kd page">
	<AppHeader homeHref={localize(langOf(page.params), '/')} skipLabel={$_('bar.skip')} minimal>
		Tequilian
	</AppHeader>

	<main id="main" tabindex="-1">
		{@render children()}
	</main>
</div>

<style>
	.page {
		flex: 1;
	}

	main {
		max-width: 68ch;
		margin-inline: auto;
		padding: var(--kd-space-4) var(--kd-space-3) var(--bar-space);
	}
</style>
