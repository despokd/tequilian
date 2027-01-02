<script>
	import '@despokd/kd-design-system/base.css';
	import '@despokd/kd-design-system/fonts.css';
	import { page } from '$app/state';
	import { locale } from '#lib/i18n.js';
	import { langOfPath } from '#lib/lang.js';
	import SiteBar from '#lib/layout/SiteBar.svelte';
	import '../app.css';

	let { children } = $props();

	// The address decides the language. Effects do not run while prerendering, so set it here too
	locale.set(langOfPath(page.url.pathname));
	$effect.pre(() => {
		const lang = langOfPath(page.url.pathname);
		locale.set(lang);
		document.documentElement.lang = lang;
	});
</script>

{@render children()}
<SiteBar />
