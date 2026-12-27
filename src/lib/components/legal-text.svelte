<script>
	import { page } from '$app/state';
	import { langOf } from '#lib/lang.js';

	/** @type {{ text: { de: string, en: string } }} `text` is rich text from Directus */
	let { text } = $props();
</script>

<div class="content">
	<div class="container legal">
		<!-- eslint-disable svelte/no-at-html-tags -- own content, read from Directus at build time -->
		{@html text[langOf(page.params)]}
		<!-- eslint-enable svelte/no-at-html-tags -->
	</div>
</div>

<style lang="scss">
	.legal {
		overflow-wrap: break-word;
		hyphens: manual;
	}
</style>
