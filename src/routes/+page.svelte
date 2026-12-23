<script>
	import { _ } from '#lib/i18n.js';
	import Meta from '#lib/components/Meta.svelte';
	import Card from '#lib/components/cards/snippet.svelte';
	import { SNIPPETS_URL } from '#lib/snippets.js';
	import { LinkPreview } from 'svelte-link-preview';

	let { data } = $props();

	/** @param {string} url */
	const fetcher = async (url) => data.previews[url];
</script>

<Meta />

<div class="content">
	<section class="container">
		<h1>Tequilian</h1>
	</section>
	<section class="container snippets">
		<h2>{$_('snippets.title')}</h2>

		<ul class="grid">
			{#each data.snippets as snippet (snippet.path)}
				<li>
					<Card
						title={snippet.meta.title}
						url={snippet.url}
						tags={snippet.meta.tags}
						date={snippet.meta.date}
					/>
				</li>
			{/each}
			<li>
				<a href={SNIPPETS_URL}>More snippets</a>
			</li>
		</ul>
	</section>
	<section class="container links">
		<h2>{$_('links.title')}</h2>

		<ul class="grid">
			<li>
				<h3>Always first</h3>
				<LinkPreview url={data.linksFirst.url} {fetcher} className="link-card" />
			</li>
			<li>
				<h3>Newcomer</h3>
				<LinkPreview url={data.linksLatest.url} {fetcher} className="link-card" />
			</li>
			<li><a href="/links">More usefull pages</a></li>
		</ul>
	</section>
</div>
