<script>
	import { _ } from '#lib/i18n.js';
	import { LINKS_URL } from '#lib/links.js';
	import Meta from '#lib/components/Meta.svelte';
</script>

<Meta />

<div class="content">
	<section class="container">
		<h1>Tequilian</h1>
	</section>
	<section class="container links">
		<h2>{$_('links.title')}</h2>
		<p><a href={LINKS_URL}>More usefull pages</a></p>
	</section>
</div>
