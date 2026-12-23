# AGENTS.md

Personal static site (tequilian.de): SvelteKit 3, Svelte 5 runes, mdsvex 1, SCSS. Every page is prerendered by `adapter-static` into `build/`; pushing to `main` deploys it (`.github/workflows/deploy.yml` rsyncs `build/`).

## Done means

`npm run build` and `npm run lint` both pass. A route that cannot prerender fails the build, so a green build also proves every page renders. Format touched files with `npx prettier --write <files>`. Formatting the whole repo rewrites files you did not touch.

## Config

All SvelteKit and mdsvex config lives in `vite.config.js`. SvelteKit 3 ignores `svelte.config.js`, so a new option goes into `sveltekit({...})` or `mdsvex({...})` there.

## Snippets

- A snippet is `src/routes/snippets/<slug>/+page.md`. Its frontmatter (`title`, `date`, `tags`, optional `preview`) feeds the template `src/lib/layout/Snippet.svelte`, the lists (`src/lib/snippets.js`), `/api/snippets.json` and the sitemap. Adding the file is the whole job.
- Markdown is mdsvex 1 / Penguin-Flavoured Markdown: `*strong*`, `_emphasis_`. Smart punctuation is on: `--` renders as an en dash, `---` as an em dash.
- Images go in `static/thumbnails/` and are linked with absolute paths (`/thumbnails/...`). mdsvex tries to import relative image paths and fails the build.
- A renamed snippet keeps its old URL with a `+page.js` that calls `redirect(301, ...)`. See `snippets/css-for-ie/` for an example.
- Code fences are highlighted at build time by twinkleplop, which emits `.tok.<name>` classes (styled in `src/scss/code.scss`). It has no PHP or VB grammar, so those fences render plain. SCSS and LESS are aliased to CSS.

## Components

- Write runes: `$props`, `$state`, `$derived`, `onclick`, `{@render children()}`, `class={{ active: ... }}` and `page` from `$app/state`. SvelteKit 3 removed `$app/stores`.
- Import from `src/lib` as `#lib/<file>` with the extension (Node subpath import in `package.json`). SvelteKit 3 removed `$lib`.
- Translations come from `$_` in `#lib/i18n.js` (svelte-i18n store).
- Build-time values reach the client only through `define` in `vite.config.js` (for example `import.meta.env.GOOGLE_SITE_VERIFICATION`).

## Link previews

`svelte-link-preview` is an unmaintained Svelte 3 component. Its built-in proxy is dead, so it always gets a `fetcher` prop. `src/lib/link-preview.js` reads each link's Open Graph tags at build time (in `+page.server.js` loads) and falls back to the hostname. Previews must never be fetched in the browser: Svelte 5 turns a rejected `{#await}` with no catch block into a 500 error page.

## Styles

SCSS modules use `@use` (with `as *` for `abstract` and `variables`) and the `sass:color` functions. `color('name')` in `abstract.scss` reads the CSS colour variables that `define-color` sets up in `base.scss`.
