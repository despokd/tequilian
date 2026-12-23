<script>
	import { setupI18n } from '#lib/i18n.js';
	import Header from '#lib/layout/Header.svelte';
	import Footer from '#lib/layout/Footer.svelte';
	import '../scss/_app.scss';

	let { children } = $props();

	setupI18n();
</script>

<Header />

<p class="h0">- - Site preview</p>

<main>
	{@render children()}
</main>
<Footer />
