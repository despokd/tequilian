# [Tequilian](https://tequilian.de)

Personal website for fun and sharing. It is a small museum of its own old home pages: pick one with the coloured squares in the bar at the bottom.

![The 2020 design: white Tequilian lettering on black with a colourful glass shape](static/social-preview.png)

## Designs

Each design is rebuilt from an old screenshot or image.

| Design                                                    | From |
| --------------------------------------------------------- | ---- |
| [Prism](https://tequilian.de/en) (home page)              | 2020 |
| [Coming soon](https://tequilian.de/en/design/coming-soon) | 2019 |
| [Fiesta](https://tequilian.de/en/design/fiesta)           | 2017 |
| [Lime](https://tequilian.de/en/design/lime)               | 2017 |
| [Dark](https://tequilian.de/en/design/dark)               | 2017 |

The site is in German at [tequilian.de](https://tequilian.de) and in English at [tequilian.de/en](https://tequilian.de/en).

Looking for the snippets or the link collection? They moved to [kdomaratius.de/snippets](https://kdomaratius.de/snippets) and [kdomaratius.de/links](https://kdomaratius.de/links). Old addresses redirect there.

## Development

Built with [SvelteKit](https://svelte.dev/docs/kit) as a static site, with the [KD design system](https://components.kdomaratius.de) for the bar, imprint and privacy policy. You need Node.js 22.17 or newer.

```bash
npm install
npm run dev
```

| Command           | What it does                                      |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Starts the development server                     |
| `npm run build`   | Builds the site into `build/`                     |
| `npm run preview` | Serves the built site, to check it before release |
| `npm run lint`    | Checks the code with ESLint                       |

The build needs an internet connection, because it loads the imprint and privacy policy from the CMS of kdomaratius.de.

## Release

Every push to `main` builds the site and puts it online.

## More

- [AGENTS.md](AGENTS.md) explains the code in detail. It is written for coding agents, but helps people too.
- The code is under the [MIT License](LICENSE).
