<script>
	import { getTheme, setTheme } from '@despokd/kd-design-system/shared';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { _ } from '#lib/i18n.js';
	import { LANGS, basePath, langOf, localize } from '#lib/lang.js';

	const website = 'https://tequilian.de';

	let {
		description: pageDescription = undefined,
		/** German address of the main version, if this page is a variant of another one */
		canonical = undefined,
		title: pageTitle = undefined,
		/** The page follows the theme switch, and so does the colour of the browser bar */
		themed = false,
		imageUrl = 'https://tequilian.de/social-preview.png'
	} = $props();

	const siteVerification = import.meta.env.GOOGLE_SITE_VERIFICATION;

	// Tags added by a navigation do not know a stored theme yet
	onMount(() => {
		if (themed) setTheme(getTheme());
	});

	let path = $derived(canonical ?? basePath(page.url.pathname));
	let url = $derived(website + localize(langOf(page.params), path));
	let description = $derived(pageDescription || $_('general.description'));
	let title = $derived(pageTitle ? pageTitle + ' - ' + $_('general.title') : $_('general.title'));
</script>

<svelte:head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<link rel="manifest" crossorigin="use-credentials" href="/site.webmanifest" />

	{#if siteVerification}
		<meta name="google-site-verification" content={siteVerification} />
	{/if}

	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
	<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
	<link rel="mask-icon" href="/safari-pinned-tab.svg" color="#1d1e20" />
	<meta name="msapplication-TileColor" content="#9f00a7" />
	{#if themed}
		<!-- `--kd-surface`. The theme switch picks one of the two -->
		<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f6f3ec" />
		<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#050505" />
	{:else}
		<meta name="theme-color" content="#1d1e20" />
	{/if}

	<!-- General -->
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	{#each LANGS as lang (lang)}
		<link rel="alternate" hreflang={lang} href={website + localize(lang, path)} />
	{/each}

	<!-- Facebook -->
	<meta property="og:url" content={url} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={imageUrl} />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta property="twitter:domain" content="tequilian.de" />
	<meta property="twitter:url" content={url} />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
</svelte:head>
