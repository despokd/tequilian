<script>
	import '@fontsource/roboto/latin-400.css';
	import '@fontsource/roboto/latin-700.css';
	import { _ } from '#lib/i18n.js';
	import Meta from '#lib/components/Meta.svelte';
	import Logo from '#lib/design/logo-boxed.svelte';
</script>

<Meta title={$_('designs.dark')} canonical="/" />

<main class="dark" lang="en">
	<h1><Logo /></h1>
	<p>
		Feel the excellence. Enjoy a new life. A new brand comes to you. It is simple, fresh and
		breathtaking.
	</p>
	<!-- The wallpapers are gone, so these are not links -->
	<div class="buttons">
		<span>Desktop wallpaper</span>
		<span>Mobile wallpaper</span>
	</div>
</main>

<style lang="scss">
	.dark {
		color-scheme: dark;
		box-sizing: border-box;
		flex: 1;
		padding: 4.25rem 2.3rem var(--bar-space);
		font-family: Roboto, sans-serif;
		color: #fff;
		// The original background photo repeated every 420px
		background: #060606 radial-gradient(ellipse 200px 190px at 400px 200px, #1b1b1b, #060606) 0 0 /
			720px 420px;

		:global(svg) {
			display: block;
			opacity: 1;
		}
	}

	h1 {
		width: 21rem;
		max-width: 100%;
		margin: 0 0 1.5rem;
	}

	p {
		max-width: 28rem;
		margin: 0 0 1.75rem;
		font-family: inherit;
		font-size: 1.56rem;
		line-height: 1.27;
	}

	.buttons {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.5rem;
		font-size: 1.25rem;
		font-weight: 700;

		span {
			padding: 0.3rem 0.75rem;
			border: 1px solid #aaa;
		}
	}
</style>
