<script>
	import { _ } from '#lib/i18n.js';

	/** @type {{ text: { de: string, en: string } }} `text` is rich text from Directus */
	let { text } = $props();
</script>

<div class="content">
	<div class="container legal">
		<!-- One block per language: hydration keeps the prerendered (German) value of a
		     single {@html} block, so other visitors would never get the English text -->
		<!-- eslint-disable svelte/no-at-html-tags -- own content, read from Directus at build time -->
		{#if $_('id') == 'de'}
			{@html text.de}
		{:else}
			{@html text.en}
		{/if}
		<!-- eslint-enable svelte/no-at-html-tags -->
	</div>
</div>

<style lang="scss">
	.legal {
		overflow-wrap: break-word;
		hyphens: manual;
	}
</style>
