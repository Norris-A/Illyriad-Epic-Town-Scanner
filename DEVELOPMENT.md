# Development

How to build, test and release the Illyriad Sovereignty Site Scanner. For what
the script does and how to use it, see the [README](README.md).

## Setup

```bash
npm install
```

Requires **Node 18+**; developed and verified on Node 24 LTS. npm 11+ blocks
install scripts by default, so `package.json` carries an `allowScripts` entry
for esbuild — without it the platform binary never unpacks and the build fails.

```bash
npm run build
```

Produces `dist/dev/illyriad-sov-scanner.user.js` at a `-dev` version stamped to
the minute. Install it in Tampermonkey by opening that file's URL in the browser,
or by pasting its contents into the Tampermonkey editor. `npm run watch` rebuilds
on save.

A dev build installs under its own `@name` and carries no update URLs, so it sits
beside the released copy in Tampermonkey instead of replacing it, and Tampermonkey
never pulls `main` down over the code being tested. Dev builds also write to
`dist/dev/`, which is untracked; only `npm run release` writes
`dist/illyriad-sov-scanner.user.js`, the file users are served.

```bash
npm test
```

Runs the scoring engine against the mechanics worked example, the optimiser, the
payload reader and capture, the grid, the map markers' geometry, the plan's
balance and notes, Site Search's results table, the settings validators, forms
and store, the terrain descriptor table, the changelog's entry for the package
version, and the themes: every colour and font a rule uses must come from a
theme token, and no script may carry a colour of its own. `test/panel.test.js`
runs the whole script in headless Chrome or Edge, for what the panel does with a
click; it is skipped without a browser or Node 22+.

```bash
npm run lint
```

Runs ESLint over the source, tests and scripts, with the rules in
`eslint.config.js`.

```bash
npm run mockups
```

Renders the README's pictures of the panel into `docs/images/`: the real panel,
in the default Ink theme, drawn over an invented map in headless Chrome or Edge. Run it after changing how
the panel looks, and commit the pictures with the change. It needs Node 22+, for
the built-in WebSocket. If neither browser is installed in its usual place, point
`CHROME_PATH` at a Chromium-based one.

## Releasing

`main` is what users run. Tampermonkey polls the built file on `main` by raw URL,
so pushing to `main` is the deploy.

1. Branch, work, `npm run build`, test against the live client.
2. Add what players will notice to the top entry in `src/changelog.js` as you
   go, named for the coming version with a `null` date, and leave out anything
   they will not.
3. Merge to `main`.
4. Bump `version` in `package.json`, and give the changelog's entry for that
   version today's date. `npm test` fails until the entry exists.
5. `npm run release` — the same bundle, versioned from `package.json` with no
   `-dev` suffix, written to `dist/illyriad-sov-scanner.user.js`.
6. Commit that file along with the bump, and push.

Two rules keep this from going wrong. **Only ever commit the bundle on `main`** —
a large generated file tracked on feature branches conflicts on every merge; the
`.gitignore` tracks exactly that one path and nothing else under `dist/`. And
**never change the released `@name` or `@namespace`** — Tampermonkey identifies an
installed script by that pair, so changing either makes every existing install a
different script that silently stops updating. The dev build's `(dev)` suffix is
that rule at work rather than an exception to it: it is deliberately a separate
identity.

Users do not update instantly. `raw.githubusercontent.com` caches for a few
minutes, and Tampermonkey's own update check runs roughly daily.

## Version scheme

`npm run build` produces `3.0.0-dev.202611131030` in `dist/dev/`; `npm run
release` produces `3.0.0` in `dist/`. A dev build is numbered for the coming
version: the top entry in `src/changelog.js` while its date is `null`, or
`package.json`'s version when there is no such entry. Tampermonkey compares
versions semver-style, so a `-dev` build sorts *above* the last release and
*below* its own — each rebuild is an upgrade over the previous dev copy, and
the minute stamp makes every rebuild look distinct enough that Tampermonkey
picks it up instead of silently running a stale copy.

## Layout

| Path | Role |
|---|---|
| `src/constants.js` | Game constants, each marked with how well it is known — verified, sourced, derived or assumed. Also the terrain name table read from the game client, and the descriptor bonuses read by hand |
| `src/scoring.js` | Pure engine — the three ceilings, the food knapsack and frontier walk, then the military plan fitted into what they leave. No DOM. Imported by both the worker and the tests |
| `src/payload.js` | Payload reading and the candidacy filters |
| `src/capture.js` | Reads the client's live `window.mapData`, cut to the tiles on screen. Reader only — no requests |
| `src/resource-claims.js` | Decides which tiles to claim for wood, clay, iron or stone, and plans a town with them on the shared engine. No DOM |
| `src/worker.js` | Web Worker entry, for a scan or for planning several towns together; bundled to a string and inlined |
| `src/focus.js` | The Optimal Sovereignty calculator — one named tile, planned on the shared engine. No DOM |
| `src/together.js` | Plans several towns at once so no tile is planned twice: contested tiles start with the nearest town, then move while the towns come out better as a group. Drives Optimal Sovereignty's Several Towns. No DOM |
| `src/profiles.js` | Town profiles: each town's own City Configuration, laid over the one Site Search scans with, and which settings every profile shares. Holds a town read from the game as a draft until it is edited, and resolves Nature's Bounty cast from another town's retreats. No DOM |
| `src/game-towns.js` | Reads your towns' buildings out of the game client's `dt[PlayerId].towns` into their profiles, with the population they come to at level 20, and the population now off the game's Taxation, Resources and Castle pages. No DOM |
| `src/settings.js` | The City Configuration's settings, one entry each in `SETTINGS_FIELDS`, and the validators that read them from the form or from storage. No DOM |
| `src/map-view.js` | Names the panel and the overlay share: World Map routes, a claim's cell in a plan, a sovereignty level's numeral |
| `src/ui/panel.js` | Side panel controller — builds the panel and wires the three tabs, the gear menu and the changelog to their renderers. All of it is drawn in a shadow root, so the game's CSS cannot reach it; reach it from the console through `document.querySelector('sov-scanner').shadowRoot` |
| `src/ui/focus-pane.js` | The Optimal Sovereignty tab's controller — its form, the town picker, Several Towns' list and the plans it draws |
| `src/ui/plan-block.js` | A live plan: the read-out under a tax slider, re-planned as the slider moves or a tile is chosen for something. Shared by a result row and the optimiser |
| `src/ui/layout.js` | The panel's drag, and the position, fold and open sections it keeps in this browser |
| `src/ui/tooltips.js` | The panel's own tooltip, in place of the browser's |
| `src/ui/css.js` | The panel's stylesheet. `THEMES` declares every colour and font as a token, Ink on `:host` and Parchment over it, so switching theme restyles everything; rules and scripts read only those tokens. The map overlay draws on a canvas, so it reads them through the panel's `themeColour` |
| `src/ui/fonts.js` | The themes' fonts, bundled from `src/ui/fonts/` as data URLs. Their `@font-face` rules go on the game's page, since inside a shadow root they have no effect. The fonts are under the SIL Open Font License, in `src/ui/fonts/OFL.txt` |
| `src/ui/forms.js` | The forms as markup — City Configuration, the gear menu, Site Search's filters, the optimiser — plus the folded sections' summaries and the changelog. No DOM |
| `src/ui/results.js` | Site Search's results table as markup. No DOM |
| `src/ui/plan.js` | A plan's read-out as markup — the balance, the military and upkeep notes, the optimiser's headline. No DOM |
| `src/ui/grid.js` | The claim grid as markup. No DOM |
| `src/ui/brushes.js` | The claim grid's brushes: what the user can put on a tile, and what it gives there. No DOM |
| `src/ui/format.js` | Small pieces of markup and text the renderers share, and the one number formatter |
| `src/changelog.js` | The player-facing changes in each version, shown under the panel's changelog button |
| `src/overlay.js` | What the panel draws on the game's World Map — Site Search's numbered top ten and selected row, and the optimiser's plans, each town in its colour — and the clicks on it that open a row or pick a tile to plan. The geometry is DOM-free and tested |
| `src/app-icons.js` | The tool's own art as inline SVG: the app mark and the panel's line glyphs. The mark carries Ink's colours for Tampermonkey's `@icon`; in the panel the theme's tokens repaint it |
| `src/game-icons.js` | The game's icons from the Illyriad fansite kit, as data URIs, and which icon each resource, building group and structure shows |
| `src/settings-store.js` | Saving and restoring the City Configuration; sanitizes anything it loads |
| `src/main.js` | Userscript entry; wires capture, the panel, the overlay, the settings store and the worker together |
| `build.mjs` | Two-pass esbuild: worker → string → main bundle, which gets JavaScript's built-ins passed in as locals, since Tampermonkey in Firefox makes looking them up as globals slow. The fonts are inlined, and their licence is appended to the bundle |
| `scripts/browser.mjs` | Runs a bundled page in a headless browser over the DevTools Protocol, for the pictures and the panel's tests |
| `scripts/mockups.mjs` | Renders the README's pictures: opens the mockup page and captures each one |
| `scripts/mockup-page.js` | The page it captures — the real panel over a seeded, invented map, set up once per picture |

The product spec and the game-mechanics notes are maintained outside this repo
and are not tracked here.

## Payload source

The client keeps its map data in `window.mapData`. It is cumulative: each pan
and zoom is merged in, so its tiles cover every view since the World Map was
entered, while its `x`, `y` and `zoom` describe the view on screen now — centred
on `x|y`, reaching `zoom` tiles out on every side. `getLatestPayload` reads that
global **live** on each Scan and Optimise press and keeps only the tiles within
that square, so a scan ranks exactly what is on screen and nothing panned past
earlier. The towns and claims the global carries are kept whole: they only ever
rule a site out, so one just past the edge still keeps its distance.

This is a plain memory read of data the client already fetched to draw the
tiles — no network, no side effects. It is the tool's only source: nothing
patches or wraps the network.

To confirm the global on a live map, open the console and run:

```js
window.__sovScanner.probeInPageData()
```

It reports which globals hold a payload. If a client update ever hides
`window.mapData`, or stops giving it an `x`, `y` and `zoom` to say where the
screen is, a Scan reports no payload rather than reading a stale one or guessing
at the view. `IN_PAGE_NAMES` in `src/capture.js` is where a renamed global would
be added.
