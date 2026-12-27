# AGENTS.md

Personal static site (tequilian.de): SvelteKit 3, Svelte 5 runes, SCSS. Every page is prerendered by `adapter-static` into `build/`; pushing to `main` deploys it (`.github/workflows/deploy.yml` rsyncs `build/`).

## Done means

`npm run build` and `npm run lint` both pass. A route that cannot prerender fails the build, so a green build also proves every page renders. Format touched files with `npx prettier --write <files>`. Formatting the whole repo rewrites files you did not touch.

## Config

All SvelteKit config lives in `vite.config.js`. SvelteKit 3 ignores `svelte.config.js`, so a new option goes into `sveltekit({...})` there.

## Languages

The address decides the language: German at `/`, English at `/en` (optional route parameter `[[lang=lang]]`, matcher in `src/params.js`). The browser language is not used. Pages belong in `src/routes/[[lang=lang]]/`. Build internal links with `localize(lang, path)` from `src/lib/lang.js`, and add every text to both languages in `src/lib/i18n.js`.

## Designs

- Every home page design is an old one, rebuilt from a screenshot and listed in `src/lib/designs.js`. The first (2020) is the home page `/`, the others live at `/design/<id>`. Shared parts are in `src/lib/design/`, images in `static/design/`.
- Designs keep their colours in dark and light mode. Only the legal pages (`(legal)` group) follow the visitor's mode.
- `src/lib/layout/SiteBar.svelte` floats above every page: design switch, language switch, imprint, privacy policy and about me. Designs have no menu of their own, and every page keeps `--bar-space` free at its end.
- Only `/` is in the sitemap. It is the canonical address of the other designs.
- Fonts come from `@fontsource` packages, never from Google's servers.

## Snippets

The snippets moved to https://kdomaratius.de/snippets (Directus `post` collection, `despokd/portfolio` repository). New ones are published there.

- `/snippets` and every old `/snippets/<slug>` are prerendered redirect pages (`src/routes/snippets/`). Keep them: old links depend on them.
- `src/lib/snippets.json` is the frozen metadata of the moved snippets. It feeds the redirects and `/api/snippets.json`. No page or menu links to the snippets.
- Slugs that differ on kdomaratius.de are mapped in `src/lib/snippets.js`.

## Links

The link collection moved to https://kdomaratius.de/links (Directus `bookmarks` collection, `despokd/portfolio` repository). `/links` is a prerendered redirect page. Keep it: old links depend on it. No page links to it.

## Legal texts

`/imprint` and `/privacy` come from the Directus singleton `global` (public, no token), shared with kdomaratius.de. Edit them there, not here. `src/lib/legal.js` reads them at build time; a missing text or an unreachable Directus fails the build on purpose. Content changes need a rebuild: the deploy workflow listens for the `content-changed` repository dispatch.

## Components

- Write runes: `$props`, `$state`, `$derived`, `onclick`, `{@render children()}`, `class={{ active: ... }}` and `page` from `$app/state`. SvelteKit 3 removed `$app/stores`.
- Import from `src/lib` as `#lib/<file>` with the extension (Node subpath import in `package.json`). SvelteKit 3 removed `$lib`.
- Translations come from `$_` in `#lib/i18n.js` (svelte-i18n store).
- Build-time values reach the client only through `define` in `vite.config.js` (for example `import.meta.env.GOOGLE_SITE_VERIFICATION`).

## Styles

SCSS modules use `@use` (with `as *` for `abstract` and `variables`) and the `sass:color` functions. `color('name')` in `abstract.scss` reads the CSS colour variables that `define-color` sets up in `base.scss`.
