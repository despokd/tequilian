<script>
	import '@despokd/kd-design-system/base.css';
	import '@despokd/kd-design-system/fonts.css';
	import { page } from '$app/state';
	import { locale } from '#lib/i18n.js';
	import { langOf } from '#lib/lang.js';
	import SiteBar from '#lib/layout/SiteBar.svelte';
	import '../app.css';

	let { children } = $props();

	// The address decides the language. Effects do not run while prerendering, so set it here too
	locale.set(langOf(page.params));
	$effect.pre(() => {
		const lang = langOf(page.params);
		locale.set(lang);
		document.documentElement.lang = lang;
	});
</script>

{@render children()}
<SiteBar />
