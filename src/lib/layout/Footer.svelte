<script>
	import { _ } from '#lib/i18n.js';
</script>

<footer>
	&copy; {new Date().getFullYear()}
	<a href="//kdomaratius.de" rel="noreferrer" target="_blank" title={$_('footer.aboutMe')}>
		Kilian Domaratius
	</a>
	- This site on
	<a href="https://github.com/despokd/tequilian" rel="noreferrer" target="_blank">GitHub</a>
	<nav>
		<a href="/imprint">{$_('imprint.title')}</a>
		<a href="/privacy">{$_('privacy.title')}</a>
	</nav>
</footer>

<style lang="scss">
	footer {
		text-align: center;
		font-size: 0.85rem;
		padding: 1em;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.25em 1em;
		margin-top: 0.5em;
	}
</style>
