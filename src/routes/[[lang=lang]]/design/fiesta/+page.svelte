<script>
	import '@fontsource/mouse-memoirs/latin-400.css';
	import '@fontsource/roboto/latin-400.css';
	import '@fontsource/roboto/latin-700.css';
	import { _ } from '#lib/i18n.js';
	import Meta from '#lib/components/Meta.svelte';
	import Logo from '#lib/design/logo-script.svelte';
	import Sombrero from '#lib/design/sombrero.svelte';
</script>

<Meta title={$_('designs.fiesta')} canonical="/" />

<div class="fiesta">
	<header>
		<div class="logo"><Logo /></div>
	</header>

	<main>
		<h1 lang="es">
			<span class="line">
				<span class="paper">Arriba, abajo,</span>
				<span class="sombrero"><Sombrero /></span>
			</span>
			<span class="line"><span class="paper">al centro y a dentro</span></span>
		</h1>
	</main>

	<footer>
		<p>&copy; 2017 <strong>Tequilian</strong></p>
	</footer>
</div>

<style lang="scss">
	$red: #cf203c;
	$yellow: #ffba16;

	.fiesta {
		color-scheme: light;
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		flex: 1;
		padding: 1.5rem clamp(0.8rem, 4vw, 4rem) var(--bar-space);
		overflow: hidden;
		font-family: Roboto, sans-serif;
		color: #fff;
		background: $red url('/design/fiesta-pattern.svg');

		:global(svg) {
			display: block;
			opacity: 1;
		}
	}

	.logo {
		width: 9.5rem;
	}

	main {
		display: grid;
		flex: 1;
		place-items: center;
		padding-block: 5rem 3rem;
	}

	h1 {
		margin: 0;
		font-family: 'Mouse Memoirs', Impact, sans-serif;
		font-size: clamp(3.4rem, 17vw, 8rem);
		font-weight: 400;
		line-height: 1.22;
		letter-spacing: 0.03em;
		text-align: center;
		text-transform: uppercase;
		transform: rotate(-3.7deg);
	}

	.line {
		position: relative;
		display: block;
		width: fit-content;
		margin: 0 auto 0.4em;
	}

	.paper {
		padding: 0.02em 0.2em;
		color: #2e2e2e;
		background-color: #fff;
		box-decoration-break: clone;
		-webkit-box-decoration-break: clone;
	}

	.sombrero {
		position: absolute;
		right: -0.75em;
		bottom: 72%;
		width: 2.1em;
		transform: rotate(23deg);
	}

	footer p {
		margin: 0;
		font-family: inherit;
		text-align: right;
		color: $yellow;
	}
</style>
