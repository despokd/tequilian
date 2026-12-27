<script>
	import '@fontsource/pacifico/latin-400.css';
	import '@fontsource/roboto/latin-400.css';
	import '@fontsource/roboto/latin-700.css';
	import { _ } from '#lib/i18n.js';
	import Meta from '#lib/components/Meta.svelte';
</script>

<Meta title={$_('designs.coming-soon')} canonical="/" />

<div class="coming-soon">
	<main>
		<h1>Tequilian</h1>
		<p lang="en">Coming soon...</p>
	</main>
	<footer>&copy; 2019 Kilian Domaratius</footer>
</div>

<style lang="scss">
	.coming-soon {
		color-scheme: dark;
		display: flex;
		flex: 1;
		flex-direction: column;
		box-sizing: border-box;
		padding: 3rem clamp(1.25rem, 3.4vw, 4rem) var(--bar-space);
		font-family: Roboto, sans-serif;
		color: #fff;
		background: linear-gradient(60deg, #6a4a9f, #d92f66);
	}

	main {
		display: flex;
		flex: 1;
		flex-direction: column;
		justify-content: center;
		text-shadow: 1.25rem 1.5rem 2rem rgba(60, 30, 70, 0.6);
	}

	h1 {
		margin: 0 0 0.2em;
		font-family: Pacifico, cursive;
		font-size: clamp(4.5rem, 13vw, 10rem);
		font-weight: 400;
		line-height: 1.5;
	}

	p {
		margin: 0;
		font-family: inherit;
		font-size: clamp(1.75rem, 4vw, 3rem);
		font-weight: 700;
	}
</style>
