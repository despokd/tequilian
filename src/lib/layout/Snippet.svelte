<script>
	import { _ } from '#lib/i18n.js';
	import Meta from '#lib/components/Meta.svelte';
	import { formatDate, tagPreview } from '#lib/snippet-meta.js';

	let { title = 'Snippet', date = 'now', tags = [], preview = null, children } = $props();

	let parsedDate = $derived(new Date(date));
	let dateFormatted = $derived(formatDate(parsedDate, $_('id')));
	let image = $derived(preview || tagPreview(tags));
</script>

<Meta {title} />

<div class="content">
	<div class="container container-small">
		{#if image}
			<img src={image} alt="" />
		{/if}

		<h1>{title}</h1>
		<time datetime={parsedDate.toISOString()}>{dateFormatted}</time>

		{@render children?.()}
	</div>
</div>

<style lang="scss">
	@use '../../scss/abstract' as *;

	img {
		width: 100%;
		object-fit: cover;
		background-color: color('background-alt');
		aspect-ratio: 16/9;
	}
</style>
