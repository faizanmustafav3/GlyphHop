# Contributing to GlyphHop

You can design an icon, improve keyboard and screen reader support, or help someone use their first exported SVG. Pick an [open starter issue](https://github.com/faizanmustafav3/GlyphHop/contribute) that interests you. A comment about what you plan to try helps other contributors coordinate.

## Make a change

1. Fork the repository, clone your fork, and create a branch for your change.
2. Open `index.html` in a browser to try the gallery and built-in presets. For clipboard or API work, use the [local server instructions](README.md#try-it-locally).
3. Test the interaction or follow the documentation you changed. Open a pull request against `main`, link the issue if there is one, and tell the reviewer how to try it.

## Add an animated icon

Find `const iconRegistry` in `index.html`. **Upload** is a small example with one moving part. Choose a unique, stable `id` such as `paper-plane`. Shared links and saved icons use this ID. Add a display `name`, a short `typeName` for the card, and a few `keywords` that someone might search for. Use `core` for interface actions, `media` for playback and recording, or `vector` for illustrations.

Use `lineIcon(...)` for the collection’s 16 × 16 viewBox and rounded strokes. Give moving shapes distinctive class names and target them with a selector like `.group:hover .upload-arrow` in the entry’s `css`. Prefix any keyframe names with `gh-`. GlyphHop uses those rules for **Play motion** and embeds the animation in the exported SVG.

Find your icon by keyword and try **Play motion**. Change its size and color in **Customize**, then try **Copy link** in a new tab. Paste the SVG into a blank HTML page and check the resting shape, hover motion, and appearance with reduced motion enabled. A short recording can help reviewers see the timing you chose.

## Build the icon pages

The studio works by opening `index.html` directly. For changes to the library or icon pages, use Node.js 20 or newer and Chromium to generate the static files. The generator uses the studio’s own SVG exporter.

1. Add a motion description, a usage tip and three related icon IDs in [scripts/descriptions.mjs](scripts/descriptions.mjs). An icon’s public path uses its `id` unless the registry entry sets a `slug`. Keep published paths stable.
2. Edit the shared [page template](scripts/page.mjs), [styles](assets/icon.css) or [controls](assets/icon.js) as needed. The HTML under `icons/` is generated.
3. Run these commands from the repository root.

```sh
npm ci
npx playwright install chromium --only-shell
npm run build
npm run check
```

The build updates the homepage directory, individual pages and `sitemap.xml`. It creates any missing previews in `assets/social/`. Use `npm run cards` to refresh existing images after changing the artwork. Review the diff and include generated files with your changes.

The check compares those files with the current library and opens every page in Chromium to test titles, canonical links, sharing metadata, mobile layout and SVG exports. When adding an icon, update the library count in the homepage sharing description and README too.

## Work on the Instant maker

[assets/instant.js](assets/instant.js) handles local search, optional browser model sessions and the motion templates. Instant mode can ask for a subject and motion and match them against the catalog. Draw mode can also generate new geometry.

The build uses the pinned `@iconify-json/lucide` package. [scripts/catalog.mjs](scripts/catalog.mjs) checks each visible icon’s SVG elements and attributes before writing `assets/lucide.js`. When updating the package, review [Lucide’s license](https://lucide.dev/license), refresh `assets/lucide-LICENSE.txt` if needed and include the regenerated catalog. Check that the icon count in the README matches the new version.

Run `npm run check` to exercise search, motion selection, reduced motion, downloaded SVGs and attribution. Browser AI responses and the download flow are simulated so the check works without a model installed.

## Work on Draw mode

[assets/draw.js](assets/draw.js) uses a 24 × 24 canvas for both local layouts and model drawings. Keep static and moving layers separate. Pass through the source names for any Lucide layers so the export includes the license notices.

The browser model can return up to 16 strokes. The renderer validates numeric coordinates and reconstructs each line, curve, circle or rectangle. Keep user text and raw model output out of SVG markup and CSS. Add coverage in [scripts/check-draw.mjs](scripts/check-draw.mjs) for new primitives or layouts. Run `npm run build` to refresh the cycling dragon example and `npm run check` to run the browser tests.

## Suggest an idea

[Open an issue](https://github.com/faizanmustafav3/GlyphHop/issues/new) with the icon’s resting shape and what you’d like to move. For a bug, include the browser, the steps you took, and what you saw.
