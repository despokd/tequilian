<script>
	import { _ } from '#lib/i18n.js';

	import { formatDate, tagPreview } from '#lib/snippet-meta.js';

	let { preview = null, title = 'TBA', url = 'coming-soon', tags = [], date = 'now' } = $props();

	let parsedDate = $derived(new Date(date));
	let dateFormatted = $derived(formatDate(parsedDate, $_('id')));
	let image = $derived(preview || tagPreview(tags) || '/social-preview.png');
</script>

<div class="card">
	<a href={url}>
		<header>
			<img src={image} alt="" />
		</header>
		<main>
			<h3>{title}</h3>
		</main>
		<footer>
			<ul>
				<li><time datetime={parsedDate.toISOString()}>{dateFormatted}</time></li>
				{#each tags as tag (tag)}
					<li>{tag}</li>
				{/each}
			</ul>
		</footer>
	</a>
</div>

<style lang="scss">
	@use '../../../scss/abstract' as *;

	a {
		text-decoration: none;
		color: inherit;
		&:hover > * {
			opacity: 0.5;
		}
	}

	footer,
	main {
		padding-inline: 0.5rem;
	}

	img {
		width: 100%;
		object-fit: cover;
		background-color: color('background-alt');
		aspect-ratio: 16/9;
	}

	footer {
		padding-bottom: 0.5rem;
		ul {
			list-style: none;
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;
			padding-left: 0;
			font-size: 0.85em;
		}

		li {
			padding: 0.25em;
			&:first-of-type {
				padding-left: 0;
			}
		}
	}
</style>
