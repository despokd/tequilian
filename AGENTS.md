# AGENTS.md

Personal static site (tequilian.de): SvelteKit 3, Svelte 5 runes, SCSS. Every page is prerendered by `adapter-static` into `build/`; pushing to `main` deploys it (`.github/workflows/deploy.yml` rsyncs `build/`).

## Done means

`npm run build` and `npm run lint` both pass. A route that cannot prerender fails the build, so a green build also proves every page renders. Format touched files with `npx prettier --write <files>`. Formatting the whole repo rewrites files you did not touch.

## Config

All SvelteKit config lives in `vite.config.js`. SvelteKit 3 ignores `svelte.config.js`, so a new option goes into `sveltekit({...})` there.

## Snippets

The snippets moved to https://kdomaratius.de/snippets (Directus `post` collection, `despokd/portfolio` repository). New ones are published there.

- `/snippets` and every old `/snippets/<slug>` are prerendered redirect pages (`src/routes/snippets/`). Keep them: old links depend on them.
- `src/lib/snippets.json` is the frozen metadata of the moved snippets. It feeds the redirects and `/api/snippets.json`. No page or menu links to the snippets.
- Slugs that differ on kdomaratius.de are mapped in `src/lib/snippets.js`.

## Legal texts

`/imprint` and `/privacy` come from the Directus singleton `global` (public, no token), shared with kdomaratius.de. Edit them there, not here. `src/lib/legal.js` reads them at build time; a missing text or an unreachable Directus fails the build on purpose. Content changes need a rebuild: the deploy workflow listens for the `content-changed` repository dispatch.

## Components

- Write runes: `$props`, `$state`, `$derived`, `onclick`, `{@render children()}`, `class={{ active: ... }}` and `page` from `$app/state`. SvelteKit 3 removed `$app/stores`.
- Import from `src/lib` as `#lib/<file>` with the extension (Node subpath import in `package.json`). SvelteKit 3 removed `$lib`.
- Translations come from `$_` in `#lib/i18n.js` (svelte-i18n store).
- Build-time values reach the client only through `define` in `vite.config.js` (for example `import.meta.env.GOOGLE_SITE_VERIFICATION`).

## Link previews

`svelte-link-preview` is an unmaintained Svelte 3 component. Its built-in proxy is dead, so it always gets a `fetcher` prop. `src/lib/link-preview.js` reads each link's Open Graph tags at build time (in `+page.server.js` loads) and falls back to the hostname. The page must not load anything from the linked sites either: `src/lib/link-images.js` downloads each preview image at build time, re-encodes it to WebP with `sharp` (the source is untrusted, so never publish its original bytes, least of all SVG) and writes it to the gitignored `static/link-previews/`. Prerendering runs after Vite has copied `static/`, so the adapter wrapper in `vite.config.js` copies that folder into the build. When a download fails, the preview gets `static/link-placeholder.svg`; `image` is never empty, because the component would then load its own placeholder from imgur.com.

Previews must never be fetched in the browser: Svelte 5 turns a rejected `{#await}` with no catch block into a 500 error page.

## Styles

SCSS modules use `@use` (with `as *` for `abstract` and `variables`) and the `sass:color` functions. `color('name')` in `abstract.scss` reads the CSS colour variables that `define-color` sets up in `base.scss`.
