# GlyphHop — Free animated SVG icon maker and library

GlyphHop is an open-source animated icon maker by [Faizan Mustafa](https://github.com/faizanmustafav3). Describe an icon, pick from 2,184 Lucide shapes and 24 motions, and download an SVG with its CSS animation built in. The **Instant** maker, 27 original icons and six presets work without an account or API key.

**[Try GlyphHop](https://faizanmustafav3.github.io/GlyphHop/)** · [Draw an icon](https://faizanmustafav3.github.io/GlyphHop/#draw) · [Preview a purple equalizer](https://faizanmustafav3.github.io/GlyphHop/#icon=equalizer&size=64&color=6243bf)

![GlyphHop’s Draw mode with a dragon riding a bicycle](assets/glyphhop-studio.png)

## Try an animated icon

Open an icon to see its motion, change the color and size, and copy the SVG code. You can also click any built-in icon’s name in the library to get its page.

| Icon | Motion |
| --- | --- |
| [Download](https://faizanmustafav3.github.io/GlyphHop/icons/animated-download/) | The arrow drops into a tray. |
| [Menu](https://faizanmustafav3.github.io/GlyphHop/icons/animated-menu/) | Three lines turn into a close symbol. |
| [Clock](https://faizanmustafav3.github.io/GlyphHop/icons/animated-clock/) | Both hands advance around the dial. |
| [Equalizer](https://faizanmustafav3.github.io/GlyphHop/icons/animated-equalizer/) | Five bars pulse at different intervals. |
| [Clover the Cow](https://faizanmustafav3.github.io/GlyphHop/icons/animated-cow/) | Clover twitches her ears and chews. |

## Find and export an icon

Search by name or action. Try “delete” for **Trash**, “sound waves” for **Volume**, or “location” for **Map pin**. Bookmark a library icon to find it in **Saved** on the same browser. GlyphHop stores the icon IDs locally when browser storage is available.

Choose **Customize** in the playground or use the sliders button on an icon card. Set a size from 12 to 96 px and pick a color, or use `currentColor` to inherit the surrounding text color when you paste the SVG inline.

- **Copy SVG** gives you markup to paste directly into HTML. The hover animation travels with it and respects reduced motion.
- **Download SVG** saves the same code as a file. Open it directly in a browser to try the motion.
- **Copy link** opens the same library icon, size, and color for a teammate. Generated designs stay in the current session and can be copied or downloaded.

## Try it locally

Download the project and open `index.html` to explore the gallery. For API connections, serve the project from a local origin. With Python 3 installed, run this in the project folder, then open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Pick **Clover the Cow** in the playground and choose **Play motion** to see its ears twitch. Choose **Copy code** in the playground or the copy button on its gallery card and paste the snippet into an HTML page. The export includes its animation keyframes and follows the visitor’s reduced-motion preference.

## Make an icon

### Draw a new icon

Choose **Draw** in the icon maker. Type a description and press **Draw icon**, or click an example. These examples work without an API key or a browser model.

| Try typing | What changes |
| --- | --- |
| A dragon riding a bicycle | The rider nods while both wheels spin. [Open the exported SVG](assets/dragon-bike.svg). |
| A seven-point star | Change the number to redraw the star with a different number of points. |
| A 12-petal flower | The petals are arranged around a central disk. |
| A cat wearing a crown | The crown tilts above the cat. Try a dog instead. |
| A moon above a mountain | Swap “above” for “beside” to change the layout. |

Stars, flowers and polygons accept counts from 3 to 16. Combine two shapes with “above”, “below”, “beside”, “inside”, “wearing” or “with”. Draw can use the local Lucide catalog for individual parts. SVG exports include the relevant artwork notices.

For other subjects, enable **Use browser AI for original drawings** on a compatible device. Try “a space capsule with a floating porthole”. GlyphHop asks the on-device model for lines, curves and shapes. It validates the coordinates and animates the moving parts. Sketch quality varies, and a complex request may need simplifying. If the model is unavailable, local shapes and combinations still work. Draw never forwards a prompt to a paid provider.

### More ways to create

**Instant** searches a local copy of [Iconify’s Lucide collection](https://icon-sets.iconify.design/lucide/). Try “a shaking notification bell”, “a rocket flying upwards” or “a bouncing shopping cart”. Pick a match as you type or choose **Generate** for the top match. **Auto motion** uses the description and the shape to choose an animation. Pick a different motion before generating to override it.

The browser loads the catalog from the same site on first use. Search runs on the device. On supported browsers, the [Prompt API](https://developer.chrome.com/docs/ai/prompt-api) can suggest a subject and motion. When the model is ready, you can turn **Interpret with browser AI** off. If setup requires a download, GlyphHop offers a separate button. Local keyword matching works while the model downloads and when the API is unavailable.

Instant also recognizes local drawing prompts like “a dragon riding a bicycle”. All creations stay in the current tab until reload. Use **Customize** to resize, recolor or download them before closing the page.

**Presets** animate individual parts of a coffee cup, rocket, bell, heart, lightbulb or lightning bolt. Try the coffee cup to see the steam rise.

**My provider** turns a description into a custom icon. Try “A paper plane that tilts and lifts when I hover.”

1. Select **Connect API** and choose OpenAI, Anthropic, DeepSeek, Google Gemini, OpenRouter, or **Custom endpoint**.
2. Enter a model ID available to your account and your personal API key. For a custom endpoint, select its API format and enter the full request URL.
3. Optionally choose **Test connection** to send a short request. Choose **Use provider** to activate the connection, then submit your description in the icon maker.

Custom endpoints can use the OpenAI Chat Completions format with bearer authentication or the Anthropic Messages format with an API key header. For example, an OpenAI-compatible local server might use `http://localhost:1234/v1/chat/completions`. Use the model ID your server exposes. The key field is optional for custom servers that accept unauthenticated requests.

The browser sends prompts and credentials directly to the displayed endpoint. Use an endpoint you trust and a personal key with a spending limit where available. Connections stay in tab memory and clear on reload or **Clear all**. Both testing and generating can use provider credits. If the browser cannot reach your provider, check the full URL and whether the endpoint allows requests from your studio’s origin (CORS).

## Host the studio

Publish the project root to a static host. The icon pages, sharing previews and [sitemap](https://faizanmustafav3.github.io/GlyphHop/sitemap.xml) are checked in, so a [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) deployment from the root of `main` needs no build command.

For a different public site, update the absolute site URLs in the head of `index.html` and [regenerate the pages](CONTRIBUTING.md#build-the-icon-pages). Keep the trailing slash on the home canonical URL. The generator uses it for every icon URL and sitemap entry.

## Contribute

Want to make your first contribution? Pick an [open starter issue](https://github.com/faizanmustafav3/GlyphHop/contribute) and use the [contribution guide](CONTRIBUTING.md) to try your change and open a pull request.

Have an idea for an icon? Open a GitHub issue describing what it looks like at rest and what moves on hover, like the [envelope with a lifting flap](https://github.com/faizanmustafav3/GlyphHop/issues/1). If GlyphHop earns a place in your toolbox, star the repository or [follow Faizan on GitHub](https://github.com/faizanmustafav3).

## License

GlyphHop and its 27 original library icons are distributed under the [MIT License](LICENSE). Instant and Draw can use [Lucide](https://lucide.dev/license) artwork from the Iconify dataset. SVGs containing that artwork include the [Lucide ISC and Feather MIT notices](assets/lucide-LICENSE.txt) in `<metadata>`. Keep them with the artwork when distributing it.
