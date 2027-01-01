<script>
	import { Article, Title } from '@despokd/kd-design-system-svelte';
	import { page } from '$app/state';
	import { langOf } from '#lib/lang.js';

	/** @type {{ title: string, text: { de: string, en: string } }} `text` is rich text from Directus */
	let { title, text } = $props();

	// The texts in Directus start with their own h1, which would repeat the title
	let html = $derived(text[langOf(page.params)].replace(/^\s*<h1[^>]*>.*?<\/h1>/s, ''));
</script>

<div>
	<Title level={1}>{title}</Title>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- own content, read from Directus at build time -->
	<Article>{@html html}</Article>
</div>

<style>
	div {
		display: grid;
		gap: var(--kd-space-4);
	}
</style>
