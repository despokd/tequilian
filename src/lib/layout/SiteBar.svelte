<script>
	import { page } from '$app/state';
	import { _ } from '#lib/i18n.js';
	import { designs } from '#lib/designs.js';
	import { LANGS, basePath, langOf, localize } from '#lib/lang.js';
	import { aboutUrl } from '#lib/links.js';

	let lang = $derived(langOf(page.params));
	let path = $derived(basePath(page.url.pathname));
</script>

<!-- Floats above every page, whatever its design. Plain links, so it also works without
     JavaScript. Pages keep `--bar-space` free at their end (layout.scss) -->
<div class="site-bar">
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
	<nav class="languages" aria-label={$_('bar.language')}>
		{#each LANGS as option (option)}
			<a
				href={localize(option, path)}
				hreflang={option}
				lang={option}
				aria-label={option === 'de' ? 'Deutsch' : 'English'}
				aria-current={option === lang ? 'page' : undefined}
				data-sveltekit-noscroll
			>
				{option.toUpperCase()}
			</a>
		{/each}
	</nav>
	<nav class="more" aria-label={$_('bar.more')}>
		<a href={localize(lang, '/imprint')} aria-current={path === '/imprint' ? 'page' : undefined}>
			{$_('imprint.title')}
		</a>
		<a href={localize(lang, '/privacy')} aria-current={path === '/privacy' ? 'page' : undefined}>
			{$_('bar.privacy')}
		</a>
		<a href={aboutUrl(lang)} target="_blank" rel="noreferrer">{$_('general.aboutMe')}</a>
	</nav>
</div>

<style lang="scss">
	@use '../../scss/variables' as *;

	// Fixed colours: the bar looks the same above every design
	.site-bar {
		position: fixed;
		bottom: calc(1rem + env(safe-area-inset-bottom));
		left: 50%;
		z-index: $level-3;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.25rem 1.25rem;
		box-sizing: border-box;
		width: max-content;
		max-width: calc(100vw - 1.5rem);
		padding: 0.4rem 1.1rem;
		font-family: system-ui, sans-serif;
		font-size: 0.85rem;
		border: 1px solid rgba(255, 255, 255, 0.16);
		border-radius: 1.6rem;
		background-color: rgba(24, 24, 27, 0.82);
		box-shadow: 0 0.5rem 2rem rgba(0, 0, 0, 0.3);
		backdrop-filter: blur(14px) saturate(1.4);
		transform: translateX(-50%);
	}

	nav {
		display: flex;
		align-items: center;
	}

	a {
		border-radius: 1rem;
		color: #c9c9ce;
		transition: $transition;

		&:hover,
		&[aria-current] {
			color: #fff;
		}

		&:focus-visible {
			outline: 2px solid #fff;
		}
	}

	.designs {
		margin-inline: -0.3rem;

		a {
			padding: 0.4rem;
		}

		span {
			display: block;
			width: 1.15rem;
			height: 1.15rem;
			border-radius: 50%;
			box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.35);
			transition: $transition;
		}

		a:hover span {
			transform: scale(1.15);
		}

		[aria-current] span {
			box-shadow:
				0 0 0 2px #18181b,
				0 0 0 4px #fff;
		}
	}

	.languages {
		padding: 2px;
		border-radius: 1rem;
		background-color: rgba(255, 255, 255, 0.1);

		a {
			padding: 0.25rem 0.6rem;
			font-size: 0.75rem;
			font-weight: 600;
		}

		[aria-current] {
			color: #18181b;
			background-color: #fff;
		}
	}

	.more {
		gap: 1rem;

		a {
			padding-block: 0.35rem;
		}
	}
</style>
