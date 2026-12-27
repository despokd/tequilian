<script>
	import '@fontsource/roboto/latin-100.css';
	import '@fontsource/roboto/latin-300.css';
	import { _ } from '#lib/i18n.js';
	import Meta from '#lib/components/Meta.svelte';
	import Logo from '#lib/design/logo-boxed.svelte';
</script>

<Meta title={$_('designs.lime')} canonical="/" />

<div class="lime">
	<header>
		<div class="logo"><Logo from="#a9d02f" to="#92c088" /></div>
	</header>

	<main>
		<p class="claim">{$_('general.description')}</p>
		<h1 lang="es">Arriba, abajo, centro y a dentro!</h1>
		<!-- The wallpapers and the Instagram profile are gone, so these are not links -->
		<p class="buttons" lang="en">
			<span>Desktop wallpaper</span>
			<span>Mobile wallpaper</span>
		</p>
		<svg class="instagram" viewBox="0 0 40 40" aria-hidden="true">
			<g fill="none" stroke="currentColor" stroke-width="3.6">
				<rect x="1.8" y="1.8" width="36.4" height="36.4" rx="9.5" />
				<circle cx="20" cy="20" r="8.4" />
			</g>
			<circle cx="30.6" cy="9.4" r="2.5" fill="currentColor" />
		</svg>
	</main>
</div>

<style lang="scss">
	.lime {
		color-scheme: light;
		box-sizing: border-box;
		flex: 1;
		padding: 2rem clamp(1rem, 6vw, 6rem) var(--bar-space);
		font-family: Roboto, sans-serif;
		font-weight: 300;
		color: #6f6f6f;
		background:
			radial-gradient(ellipse 45% 38% at 58% 42%, rgba(120, 125, 125, 0.22), transparent),
			radial-gradient(ellipse 60% 45% at 35% 60%, rgba(120, 125, 125, 0.12), transparent), #f5f5f5;

		:global(svg) {
			display: block;
			opacity: 1;
		}
	}

	.logo {
		width: 19rem;
		max-width: 80%;
	}

	.claim {
		margin: 4rem 0 0;
		font-family: inherit;
		font-size: clamp(1.1rem, 2.4vw, 1.75rem);
	}

	h1 {
		max-width: 11em;
		margin: 1.5rem 0 2.5rem;
		font-family: inherit;
		font-size: clamp(3.3rem, 10vw, 7rem);
		font-weight: 100;
		line-height: 1.33;
		text-transform: uppercase;
		color: #a9cf2f;
	}

	.buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		margin: 0 0 3.5rem;
		font-family: inherit;

		span {
			padding: 0.6rem 1.1rem;
			border: 1px solid #777;
		}
	}

	.instagram {
		width: 40px;
		color: #000;
	}
</style>
