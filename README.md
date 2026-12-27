# RED website

Marketing site for [Red](https://github.com/codersauce/red) and its native desktop
app, Revide. Built on [vinext](https://github.com/cloudflare/vinext)
(Next-compatible app router on Vite) and deployed as a Cloudflare Worker.

## Prerequisites

- Node.js `>=22.13.0`

## Development

```bash
npm install
npm run dev     # local dev server
npm run build   # production build (dist/)
npm test        # installer drift check + build + SSR assertions
npm run lint
```

Before publication, run `npm audit --omit=dev` and review the full `npm audit`
for dependencies bundled into the Worker. `react-server-dom-webpack` is declared
as a development dependency but supplies the server renderer; keep its version
aligned with React and React DOM.

The `image-size` override selects the patched 2.0.4 release because Vinext 0.0.50
pins 2.0.2, which is affected by
[image parser denial of service advisories](https://github.com/advisories/GHSA-5p2g-fcmc-qvqq).
Remove the override when the selected Vinext version uses a patched dependency.
The [dependency audit](docs/DEPENDENCY_AUDIT.md) records the release update and
the applicability of remaining toolchain findings.

## Layout

- `worker/design-a.html` — the standalone homepage. The Worker fills in the current release and shared theme script.
- `public/home.css` and `public/home.js` — landing page layout, navigation, dialogs, and recording controls
- `public/cursor-preview.js` — an interactive browser approximation of Revide’s cursor effects with a copyable configuration
- `public/media/launch/` — Revide keycaps, editor screenshot, and the launch film's poster and English captions
- `public/_video/` — every film: the homepage recordings, the 42-second launch film, and the tutorial, one file per chapter. `worker/video.ts` serves them at `/video/` with byte ranges, which the host doesn't add, Safari needs to play a video, and every player needs for seeking
- `examples/margin-notes/` and `examples/margin-notes-steps/` — the plugin from the Margin Notes tutorial, finished and after each chapter. The guide cuts its snippets from these files. After a change, run `red plugin test examples/margin-notes`
- `app/` — documentation, release highlights, layout, global styles, and 404
- `public/` — static assets: editor captures, OG image, favicon, and the
  installers (`install.sh`, `install.ps1`, `installers.json`)
- `captures/` — editable VHS tapes and scripts for the homepage recordings and social card
- `worker/index.ts` — Cloudflare Worker entry (homepage, image optimization, and app router)
- `scripts/sync-installers.mjs` — syncs installers from `codersauce/red`
- `tests/rendered-html.test.mjs` — asserts on real SSR output of the built worker

## Installer sync

The install scripts served at `/install.sh` and `/install.ps1` are vendored
from the [`codersauce/red`](https://github.com/codersauce/red) repository and
pinned to a commit in `public/installers.json`:

```bash
npm run sync:installers -- --ref <published release commit>   # sync only an actually published release
npm run check:installers                        # CI drift guard (part of npm test)
```

The sync also regenerates `app/installers.generated.ts`, which feeds the
release version shown in documentation, release highlights, and structured
metadata. Always pin the latest **published** release; work from
Red main belongs under the explicitly labeled "Coming next" sections until the
release is public. Keep `app/release-content.ts` aligned with the reviewed
`release/campaign.toml` in the Red repository.

## Deployment

Hosting is driven by `.openai/hosting.json`; `npm run build` packages the site
metadata into `dist/.openai/` via `build/sites-vite-plugin.ts`. There is no
`wrangler.jsonc` — the deploy config is generated into `dist/server/`.
The Worker serves `worker/design-a.html` at `/`; the app router serves
`/docs`, its guide routes, and `/releases`. Media and installers are static
assets in `dist/client/`.
