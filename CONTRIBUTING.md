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

## Suggest an idea

[Open an issue](https://github.com/faizanmustafav3/GlyphHop/issues/new) with the icon’s resting shape and what you’d like to move. For a bug, include the browser, the steps you took, and what you saw.
