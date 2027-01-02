<script>
	import '@fontsource/pacifico/latin-400.css';
	import '@fontsource/raleway/latin-400.css';
	import '@fontsource/raleway/latin-700.css';
	import { page } from '$app/state';
	import { _ } from '#lib/i18n.js';
	import { langOf } from '#lib/lang.js';
	import { aboutUrl } from '#lib/links.js';
	import Meta from '#lib/components/Meta.svelte';
</script>

<Meta />

<main class="prism">
	<h1>Tequilian</h1>
	<p>{$_('general.claim')} <strong>Tequilian</strong></p>
	<ul>
		<li>
			<a href="mailto:contact@kdomaratius.de">
				<svg viewBox="0 0 16 16" aria-hidden="true">
					<path
						d="M1.5 2.5h13c.8 0 1.5.6 1.5 1.4L8 9 0 3.9c0-.8.7-1.4 1.5-1.4ZM0 5.6l8 5.1 8-5.1v6.5c0 .8-.7 1.4-1.5 1.4h-13c-.8 0-1.5-.6-1.5-1.4Z"
					/>
				</svg>
				{$_('general.email')}
			</a>
		</li>
		<li>
			<a href="https://github.com/despokd" target="_blank" rel="noreferrer">
				<svg viewBox="0 0 16 16" aria-hidden="true">
					<path
						d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
					/>
				</svg>
				GitHub
			</a>
		</li>
		<li>
			<a href={aboutUrl(langOf(page.params))} target="_blank" rel="noreferrer">
				<svg viewBox="0 0 16 16" aria-hidden="true">
					<circle cx="8" cy="4.5" r="3.5" />
					<path d="M1 16c0-4 3-6.500 7-6.500s7 2.500 7 6.500Z" />
				</svg>
				{$_('general.aboutMe')}
			</a>
		</li>
	</ul>
</main>

<style lang="scss">
	.prism {
		color-scheme: dark;
		display: flex;
		flex: 1;
		flex-direction: column;
		justify-content: center;
		box-sizing: border-box;
		padding: 3rem clamp(1.25rem, 8.7vw, 10rem) var(--bar-space);
		font-family: Raleway, sans-serif;
		color: #d0d0d0;
		// The picture ends in the same #1b1b1b
		background: #1b1b1b url('/design/prism.webp') right bottom / min(37.5vw, 70vh) auto no-repeat;

		@media (max-width: 50rem) {
			background-size: min(75vw, 45vh) auto;
		}
	}

	h1 {
		margin: 0 0 0.2em;
		font-family: Pacifico, cursive;
		font-size: clamp(4rem, 11.5vw, 9rem);
		font-weight: 400;
		line-height: 1.5;
		color: #fff;
	}

	p {
		width: fit-content;
		margin: 0 0 1.5rem;
		font-family: inherit;
		font-size: clamp(1.2rem, 2.5vw, 2rem);
		line-height: 1.4;
	}

	// Readable where the claim runs over the picture
	strong {
		padding: 0.15em 0.35em 0.25em 0;
		border-radius: 0.3em;
		background-color: rgba(27, 27, 27, 0.9);
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		color: inherit;
		text-decoration: none;
		transition: 0.3s ease-in-out;

		&:hover,
		&:focus-visible {
			color: #fff;
			text-decoration: underline;
		}
	}

	svg {
		width: 1.05rem;
		fill: currentColor;
	}
</style>
