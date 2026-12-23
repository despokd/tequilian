/**
 * Frontmatter of every snippet, newest first.
 * @returns {{ meta: Record<string, any>, path: string }[]}
 */
export function getSnippets() {
	const files = import.meta.glob('/src/routes/snippets/*/+page.md', {
		query: '?metadata',
		import: 'metadata',
		eager: true
	});

	return Object.entries(files)
		.map(([file, metadata]) => ({
			meta: /** @type {Record<string, any>} */ (metadata),
			// '/src/routes/snippets/<slug>/+page.md' -> '/snippets/<slug>'
			path: file.slice('/src/routes'.length, -'/+page.md'.length)
		}))
		.sort((a, b) => new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime());
}
