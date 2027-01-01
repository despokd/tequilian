<script>
	import { FloatingBar, Link, ThemeSwitch } from '@despokd/kd-design-system-svelte';
	import { page } from '$app/state';
	import { _ } from '#lib/i18n.js';
	import { designs } from '#lib/designs.js';
	import { LANGS, basePath, langOf, localize } from '#lib/lang.js';
	import { aboutUrl } from '#lib/links.js';

	let lang = $derived(langOf(page.params));
	let path = $derived(basePath(page.url.pathname));
	let themes = $derived({
		system: $_('theme.system'),
		dark: $_('theme.dark'),
		light: $_('theme.light')
	});
</script>

<!-- Floats above every page, whatever its design. Design and language are plain links, so they
     also work without JavaScript. Pages keep `--bar-space` free at their end (app.css) -->
<FloatingBar role="region" aria-label={$_('bar.label')}>
	<nav class="designs" aria-label={$_('bar.design')}>
		{#each designs as { id, path: target, swatch } (id)}
			<a
				href={localize(lang, target)}
				title={$_('designs.' + id)}
				aria-label={$_('designs.' + id)}
				aria-current={target === path ? 'page' : undefined}
				data-sveltekit-noscroll
			>
				<span style:background={swatch}></span>
			</a>
		{/each}
	</nav>
	<nav aria-label={$_('bar.language')}>
		{#each LANGS as option (option)}
			<Link
				href={localize(option, path)}
				hreflang={option}
				lang={option}
				aria-label={option === 'de' ? 'DE, Deutsch' : 'EN, English'}
				current={option === lang}
				standalone
				data-sveltekit-noscroll
			>
				{option.toUpperCase()}
			</Link>
		{/each}
	</nav>
	<ThemeSwitch label={$_('theme.label')} labels={themes} variant="dropdown" minimal />
	<nav aria-label={$_('bar.more')}>
		<Link href={localize(lang, '/imprint')} current={path === '/imprint'} standalone>
			{$_('imprint.title')}
		</Link>
		<Link href={localize(lang, '/privacy')} current={path === '/privacy'} standalone>
			{$_('bar.privacy')}
		</Link>
		<Link href={aboutUrl(lang)} target="_blank" newTabLabel={$_('bar.newTab')} standalone>
			{$_('general.aboutMe')}
		</Link>
	</nav>
</FloatingBar>

<style>
	nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0 var(--kd-space-2);
	}

	.designs {
		gap: 0;
	}

	/* A sample of each design. Its colours belong to the design, not to KD */
	.designs a {
		display: grid;
		place-items: center;
		width: var(--kd-control);
		height: var(--kd-control);
	}

	.designs a:focus-visible {
		outline: 3px solid var(--kd-focus);
		outline-offset: -3px;
	}

	.designs span {
		box-sizing: border-box;
		width: 20px;
		height: 20px;
		border: 1px solid var(--kd-text-muted);
	}

	.designs a:hover span {
		outline: 2px solid var(--kd-text-muted);
		outline-offset: 2px;
	}

	.designs [aria-current] span {
		outline: 2px solid var(--kd-text);
		outline-offset: 3px;
	}
</style>
