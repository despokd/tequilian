# AGENTS.md

Personal static site (tequilian.de) that shows its own old home page designs: SvelteKit 3, Svelte 5 runes, the [KD design system](https://components.kdomaratius.de) for everything around the designs. Every page is prerendered by `adapter-static` into `build/`; pushing to `main` deploys it (`.github/workflows/deploy.yml` rsyncs `build/`).

## Done means

`npm run build` and `npm run lint` both pass. A route that cannot prerender fails the build, so a green build also proves every page renders. Format touched files with `npx prettier --write <files>`. Formatting the whole repo rewrites files you did not touch.

`npm run preview` lists the files of `build/` once at startup. Restart it after every build, or it answers 404 for the new scripts and styles.

`README.md` is for people: update it when a design, a command or the release process changes.

## Config

All SvelteKit config lives in `vite.config.js`. SvelteKit 3 ignores `svelte.config.js`, so a new option goes into `sveltekit({...})` there.

## Languages

The address decides the language: German at `/`, English at `/en` (optional route parameter `[[lang=lang]]`, matcher in `src/params.js`). The browser language is not used.

- Pages belong in `src/routes/[[lang=lang]]/`. Redirects and data routes stay outside, they have no language.
- Every text goes into both languages in `src/lib/i18n.js`. Original slogans of a design stay as they were, with a `lang` attribute.
- Build internal links with `localize(lang, path)` and read the language with `langOf(page.params)`, or `langOfPath(page.url.pathname)` where an unknown address is possible. All come from `src/lib/lang.js`.
- `src/routes/+layout.svelte` sets the locale, `src/hooks.server.js` fills `%lang%` in `src/app.html`.
- `Meta.svelte` writes the title, canonical and `hreflang` tags. Every page renders it once.
- A new page that search engines should find also goes into `pages` in `src/routes/sitemap.xml/+server.js`.

## Designs

Every home page design is an old one, rebuilt from a screenshot. `src/lib/designs.js` lists them, newest first. The first (`prism`, 2020) is the home page `src/routes/[[lang=lang]]/+page.svelte`, the others are `src/routes/[[lang=lang]]/design/<id>/+page.svelte`.

To add a design:

1. Create its page with `<Meta title={$_('designs.<id>')} canonical="/" />`. Only `/` is in the sitemap.
2. Add `id`, `path` and `swatch` (the dot in the site bar) to `src/lib/designs.js`, and its name to `designs` in both languages.
3. Put shared or traced artwork in `src/lib/design/`, images in `static/design/`.

Rules for designs:

- They keep their colours in dark and light mode: set a fixed `color-scheme`, and no KD components or `--kd-*` tokens. The theme switch changes only the floating bar and the legal pages (`(legal)` group) and the 404 page.
- The root element fills the window with `flex: 1` (`#svelte` is a flex column) and ends with `padding-bottom: var(--bar-space)`, so the floating bar covers nothing.
- They have no menu of their own. `src/lib/layout/SiteBar.svelte` is on every page and holds the design switch, language switch, theme switch, imprint, privacy policy and about me. The designs are plain links. Language and theme are two KD switches of the same kind, which need JavaScript and hide without it; links in a `noscript` then replace the language switch.
- Fonts come from `@fontsource` packages, imported in the page that uses them. Never load them from Google's servers.
- Buttons whose target no longer exists (wallpapers, Instagram) are plain elements, not links.

## Snippets

The snippets moved to https://kdomaratius.de/snippets (Directus `post` collection, `despokd/portfolio` repository). New ones are published there.

- `/snippets` and every old `/snippets/<slug>` are prerendered redirect pages (`src/routes/snippets/`). Keep them: old links depend on them.
- `src/lib/snippets.json` is the frozen metadata of the moved snippets. It feeds the redirects and `/api/snippets.json`. No page links to the snippets.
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

- The floating bar and the legal pages come from KD, through its Svelte package. Add layout only, in scoped `<style>` blocks with `--kd-space-*`. When a look is missing, extend the component in KD. The samples of the designs in the bar are the exception.
- `src/app.css` holds the page frame and `--bar-space`. When the bar gets a new entry, check its height on a phone and adjust `--bar-space`.
- `src/lib/layout/KdPage.svelte` is the frame of every page that is not a design: legal pages and the 404 page. It carries KD's class `kd` (font, background), which never goes on `body`, where the designs would inherit it.
- `src/lib/layout/reset.scss` limits KD's `reset.css` to that frame, because the designs rely on the browser's own margins and sizes. Never import `reset.css` globally.
- The note about the inspiration in that frame speaks of "this page" on purpose: it is not true for the designs.
- `src/routes/+error.svelte` is the page for unknown addresses. The build writes it as `404.html`; the web server has to send that file for them (`error_page 404 /404.html` in nginx, as for linky.kdomaratius.de).
- `src/hooks.server.js` inlines KD's `theme-init.js` at `%theme-init%` in `src/app.html`, so the stored theme (`localStorage`, key `kd-theme`) applies before the first paint.
- Keep `@despokd/kd-design-system` and `@despokd/kd-design-system-svelte` on the same version.
- The designs are written in SCSS and bring all their styles themselves. To prove that a change leaves them alone, compare screenshots with the bar hidden.
