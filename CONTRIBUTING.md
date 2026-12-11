# Contributing to GlyphHop

You can design an icon, improve keyboard and screen reader support, or help someone use their first exported SVG. Pick an [open starter issue](https://github.com/faizanmustafav3/GlyphHop/contribute) that interests you. A comment about what you plan to try helps other contributors coordinate.

## Make a change

1. Fork the repository, clone your fork, and create a branch for your change.
2. Open `index.html` in a browser to try the gallery and built-in presets. For clipboard or API work, use the [local server instructions](README.md#try-it-locally).
3. Test the interaction or follow the documentation you changed. Open a pull request against `main`, link the issue if there is one, and tell the reviewer how to try it.

## Add an animated icon

Find `const iconRegistry` in `index.html`. **Folder** is a small example with one moving part. Each entry has a unique `id`, a display `name`, a filter `type` such as `core` or `vector`, a short `typeName` shown on the card, inline `svg`, and its animation `css`.

Draw the icon in the collection’s 16 × 16 viewBox. Give the moving parts distinctive class names and put their hover rules and any keyframes in the entry’s `css`. GlyphHop uses those rules for **Play motion** and includes them in the copied snippet.

Try the icon in the studio, then paste the export into an empty HTML page. Check the resting shape, hover motion, and appearance with reduced motion enabled. A short recording can help reviewers see the timing you chose.

## Suggest an idea

[Open an issue](https://github.com/faizanmustafav3/GlyphHop/issues/new) with the icon’s resting shape and what you’d like to move. For a bug, include the browser, the steps you took, and what you saw.
