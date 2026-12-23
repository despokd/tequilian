<script>
	import { _ } from '#lib/i18n.js';
	import Meta from '#lib/components/Meta.svelte';
	import { LinkPreview } from 'svelte-link-preview';

	let { data } = $props();

	/** @param {string} url */
	const fetcher = async (url) => data.previews[url];
</script>

<Meta title={$_('links.title')} />

<div class="content">
	<div class="container container-fluid">
		<h1>{$_('links.title')}</h1>
		<ul class="grid">
			{#each data.links as link (link.url)}
				<li title={link.url}>
					<LinkPreview url={link.url} {fetcher} className="link-card" />
				</li>
			{/each}
		</ul>
	</div>
</div>
