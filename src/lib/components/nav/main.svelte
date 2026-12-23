<script>
	import { _ } from '#lib/i18n.js';
	import { page } from '$app/state';
	import { showMainNav } from '#lib/components/nav/store.js';
	import Hamburger from '#lib/components/nav/hamburger.svelte';
</script>

<div class="main-nav">
	<Hamburger />
	<nav class={{ show: $showMainNav }}>
		<ul>
			<li
				class={{ active: page.url.pathname == '/links' || page.url.pathname.includes('/links/') }}
			>
				<a href="/links" title={$_('header.links')}>{$_('header.links')}</a>
			</li>
			<li
				class={{
					active: page.url.pathname == '/snippets' || page.url.pathname.includes('/snippets/')
				}}
			>
				<a href="/snippets" title={$_('header.snippets')}>{$_('header.snippets')}</a>
			</li>
			<li class={{ active: page.url.pathname === '/imprint' }}>
				<a href="/imprint" title={$_('header.imprint')}>{$_('header.imprint')}</a>
			</li>
			<li>
				<a
					href="https://kdomaratius.de"
					target="_blank"
					rel="noreferrer"
					title={$_('header.aboutMe')}
				>
					{$_('header.aboutMe')}
				</a>
			</li>
		</ul>
	</nav>
</div>

<style lang="scss">
	@use '../../../scss/abstract' as *;

	nav {
		ul {
			list-style: none;
			display: flex;
			flex-direction: row;
			padding: 0;
			margin: 0;
			padding: 0.25em;

			@media (max-width: 50rem) {
				flex-direction: column;
			}
		}

		li {
			padding: 0.25em;
		}

		@media (max-width: 50rem) {
			position: absolute;
			top: 100%;
			right: 0;
			width: 80vw;
			max-width: 17rem;
			min-height: 100vh;
			padding: 1rem;
			transform: translateX(100%);
			transition: 0.3s ease;
			background-color: color('background');
			box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);

			&.show {
				transform: translateX(0%);
			}
		}
	}
</style>
