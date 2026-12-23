<script>
	import { _ } from '#lib/i18n.js';
	import Meta from '#lib/components/Meta.svelte';
	import Card from '#lib/components/cards/snippet.svelte';

	let { data } = $props();
</script>

<Meta title={$_('snippets.title')} />

<div class="content">
	<div class="container container-fluid">
		<h1>{$_('snippets.title')}</h1>

		<ul class="grid">
			{#each data.snippets as snippet (snippet.path)}
				<li>
					<Card
						title={snippet.meta.title}
						url={snippet.path}
						tags={snippet.meta.tags}
						date={snippet.meta.date}
					/>
				</li>
			{/each}
		</ul>
	</div>
</div>
