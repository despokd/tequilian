<script>
	import { Button, ErrorPage } from '@despokd/kd-design-system-svelte';
	import { page } from '$app/state';
	import { _ } from '#lib/i18n.js';
	import KdPage from '#lib/layout/KdPage.svelte';
	import { langOfPath, localize } from '#lib/lang.js';

	let notFound = $derived(page.status === 404);
	let heading = $derived(notFound ? $_('notFound.title') : (page.error?.message ?? ''));
</script>

<svelte:head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta name="robots" content="noindex" />
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
	<title>{heading} - {$_('general.title')}</title>
</svelte:head>

<KdPage>
	<ErrorPage code={String(page.status)} {heading}>
		{#if notFound}<p>{$_('notFound.text')}</p>{/if}
		{#snippet actions()}
			<Button href={localize(langOfPath(page.url.pathname), '/')}>{$_('notFound.home')}</Button>
		{/snippet}
	</ErrorPage>
</KdPage>
