import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { escape } from './page.mjs';

// Capture the library's own SVGs. Only refresh existing PNGs on an explicit rebuild
// because the browser's system font and antialiasing can vary across platforms.
export async function captureCards({ page, root, icons, catalog, mark, checking, rebuildCards }) {
  if (!checking) await mkdir(new URL('assets/social/', root), { recursive: true });
  const featured = ['sun', 'equalizer', 'cow', 'download', 'play', 'moon', 'map-pin', 'camera', 'wait'];
  const cards = [
    { card: 'assets/social/glyphhop.png', name: 'Animated SVG', art: featured.map(id => catalog.get(id).svg) },
    ...icons.map(icon => ({ card: icon.card, name: icon.name, art: [icon.svg] }))
  ];
  for (const { card, name, art } of cards) {
    const file = new URL(card, root);
    const existing = await readFile(file).catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (checking || (!rebuildCards && existing)) {
      assert(existing && existing.readUInt32BE(16) === 1200 && existing.readUInt32BE(20) === 630,
        `Run npm run cards to create ${card}`);
      continue;
    }
    const single = art.length === 1;
    await page.setContent(`<!doctype html>
      <style>
        * { box-sizing: border-box; }
        body {
          margin: 0; width: 1200px; height: 630px; padding: 78px;
          display: flex; align-items: center; justify-content: space-between;
          font: bold 42px/1 system-ui, sans-serif; letter-spacing: -.035em; color: white;
          background: #322841;
        }
        header { display: flex; gap: 14px; align-items: center; }
        header svg { width: 58px; padding: 7px; color: #322841; background: #c2f6d8; border-radius: 16px; }
        h1 { font-size: ${name.length > 11 ? 76 : 87}px; margin: 52px 0; line-height: 1.06; letter-spacing: -.035em; }
        span { color: #c2f6d8; }
        p { margin: 0; font-size: 30px; color: #e3daef; font-weight: 500; letter-spacing: -.025em; }
        aside { display: grid; grid-template-columns: repeat(${single ? 1 : 3}, 1fr); gap: 19px; transform: rotate(-8deg); }
        aside svg {
          width: ${single ? 356 : 129}px; height: auto; padding: ${single ? 84 : 32}px;
          border-radius: 26%; background: #c2f6d8; color: #322841;
          box-shadow: 0 ${single ? 16 : 7}px #87c2a5, 0 20px 32px #1c132f44;
        }
        aside svg:nth-child(3n+2) { background: #e6dfff; box-shadow: 0 7px #afa1d4; }
        aside svg:nth-child(3n+3) { background: #ffe3cc; box-shadow: 0 7px #cfaa8d; }
      </style>
      <main>
        <header><svg viewBox="0 0 24 24">${mark}</svg>GlyphHop</header>
        <h1>${escape(name)}<br><span>${single ? 'Animated SVG' : 'Icon maker'}</span></h1>
        <p>Free and open source · SVG + CSS</p>
      </main>
      <aside>${art.join('')}</aside>`);
    await page.screenshot({ path: fileURLToPath(file), type: 'png' });
  }
}
