<script>
	import '@despokd/kd-design-system/print.css';
	import './reset.scss';
	import { AppHeader, Mention } from '@despokd/kd-design-system-svelte';
	import { page } from '$app/state';
	import { _ } from '#lib/i18n.js';
	import { langOfPath, localize } from '#lib/lang.js';

	let { children } = $props();
</script>

<!-- Frame of every page that is not a design: the legal pages and the 404 page -->
<div class="kd page">
	<AppHeader
		homeHref={localize(langOfPath(page.url.pathname), '/')}
		skipLabel={$_('bar.skip')}
		minimal
	>
		Tequilian
	</AppHeader>

	<main id="main" tabindex="-1">
		{@render children()}
	</main>

	<footer>
		<Mention
			text={$_('inspiration.text')}
			href={$_('inspiration.href')}
			newTabLabel={$_('bar.newTab')}
		/>
	</footer>
</div>

<style>
	.page {
		flex: 1;
	}

	main,
	footer {
		max-width: 68ch;
		margin-inline: auto;
		padding: var(--kd-space-4) var(--kd-space-3);
	}

	footer {
		padding-bottom: var(--bar-space);
	}
</style>
