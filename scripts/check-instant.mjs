import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { validateGeometry } from './catalog.mjs';

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 375, height: 810 } });
  const errors = [];
  const requests = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route(/^https?:/, route => {
    const host = new URL(route.request().url()).hostname;
    if (!['fonts.googleapis.com', 'fonts.gstatic.com'].includes(host)) requests.push(host);
    return route.abort();
  });
  const open = () => page.goto(new URL('../index.html', import.meta.url).href);
  const $ = selector => page.locator(selector);
  const input = $('#chat-input');
  const result = $('.chat-icon-card').last();
  await page.addInitScript(() => {
    if (!location.search) Object.defineProperty(window, 'LanguageModel', { value: undefined });
  });
  await open();
  assert.equal(await $('#model-select').inputValue(), 'instant');
  assert(await $('#ai-setup').isHidden());
  assert.equal(await page.evaluate(() => !!window.glyphHopCatalog), false);

  await input.fill('a shaking notification bell');
  await $('#instant-suggestions button').first().waitFor();
  assert.equal(await $('#instant-suggestions button').first().textContent(), 'Bell');
  await input.press('Enter');
  await result.waitFor();
  assert.match(await result.innerText(), /Shake motion/);
  await result.locator('.chat-preview-stage').click();
  assert(await result.locator('.chat-preview-stage').evaluate(el =>
    el.getAnimations({ subtree: true }).some(animation => animation.animationName === 'gh-instant-shake')));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await result.locator('.chat-preview-stage').hover();
  assert.equal(await result.locator('.chat-preview-stage').evaluate(el => el.getAnimations({ subtree: true }).length), 0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });

  await $('#instant-motion').selectOption('spin');
  await input.fill('bell');
  await page.getByRole('button', { name: 'Bell Dot', exact: true }).click();
  await page.waitForFunction(() => document.querySelectorAll('.chat-icon-card').length === 2);
  assert.match(await result.innerText(), /Bell Dot[\s\S]*Spin motion/);
  await result.getByRole('button', { name: 'Customize' }).click();
  await $('#export-size').fill('64');
  await $('#export-color').fill('#77aa88');
  const code = await $('#export-source').textContent();
  const [file] = await Promise.all([page.waitForEvent('download'), $('#export-download').click()]);
  assert.equal(await readFile(await file.path(), 'utf8'), code);
  assert.match(code, /width="64".*color="#77aa88"/);
  assert.match(code, /@keyframes gh-instant-spin/);
  assert.match(code, /Lucide Icons and Contributors/);
  assert.match(code, /Cole Bemis/);
  assert.equal(await page.evaluate(svg =>
    new DOMParser().parseFromString(svg, 'image/svg+xml').querySelectorAll('parsererror').length, code), 0);
  await page.evaluate(() => {
    document.querySelector('#export-dialog').close();
    location.hash = 'icon=sun&size=48';
  });
  await page.waitForFunction(() => document.querySelector('#export-title').textContent === 'Sun');
  await page.keyboard.press('Escape');
  await $('#instant-motion').selectOption('');
  const matches = await page.evaluate(async () => {
    const output = [];
    for (const text of ['a rocket flying upwards', 'a bouncing shopping cart', 'a gear that spins', 'waving hand', 'zzzzzz']) {
      const item = await instantMaker.generate(text, 'example');
      output.push(item.is_icon_query ? [item.name, item.typeName] : null);
    }
    return output;
  });
  assert.deepEqual(matches, [['Rocket', 'Fly · Lucide'], ['Shopping Cart', 'Bounce · Lucide'],
    ['Settings', 'Spin · Lucide'], ['Hand', 'Swing · Lucide'], null]);
  assert.equal(await $('#instant-motion option').count(), 25);
  const animations = await page.evaluate(async () => {
    const picker = document.getElementById('instant-motion');
    const preview = document.createElement('div');
    document.body.append(preview);
    const verified = [];
    for (const choice of [...picker.options].slice(1)) {
      picker.value = choice.value;
      const icon = await instantMaker.generate('bell', 'sample');
      // Exercise only the embedded CSS from the exported SVG in isolation.
      preview.innerHTML = iconSnippet(icon).replace('.glyphhop-icon:hover', '.glyphhop-icon');
      const name = preview.getAnimations({ subtree: true })[0]?.animationName;
      if (name === 'gh-instant-' + choice.value) verified.push(choice.value);
    }
    preview.remove();
    picker.value = '';
    return verified;
  });
  assert.equal(new Set(animations).size, 24);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  for (const body of ['<script/>', '<path onclick="bad()"/>', '<image href="external"/>', '<g style="fill:red"/>']) {
    await assert.rejects(page.evaluate(validateGeometry, { unsafe: { body } }), /Review Lucide/);
  }

  // Simulate the browser API so CI never needs to download a model.
  await page.addInitScript(() => {
    if (!location.search) return;
    let ready = false;
    window.created = 0;
    Object.defineProperty(window, 'LanguageModel', { value: {
      availability: async () => ready ? 'available' : 'downloadable',
      create: async () => {
        window.created++;
        ready = true;
        return {
          destroy() {},
          async prompt(text, { responseConstraint }) {
            if (!responseConstraint) throw new Error('Expected a schema');
            if (text === 'facetime') return '{"subject":"camera","motion":"blink"}';
            if (text === 'rocket') return '{"subject":"<script>","motion":"bad"}';
            throw new Error('Model unavailable');
          }
        };
      }
    } });
  });
  await page.goto(new URL('../index.html?simulate-ai', import.meta.url).href);
  await $('#ai-start').waitFor();
  assert.equal(await page.evaluate(() => window.created), 0);
  await $('#ai-start').click();
  await $('#ai-option').waitFor();
  const outcomes = await page.evaluate(async () => {
    const designs = [];
    for (const input of ['facetime', 'rocket', 'a bouncing shopping cart']) {
      const icon = await instantMaker.generate(input, 'example');
      designs.push([icon.name, icon.description]);
    }
    return designs;
  });
  assert.deepEqual(outcomes, [['Camera', 'Blink motion · Browser AI'],
    ['Rocket', 'Fly motion · Local search'], ['Shopping Cart', 'Bounce motion · Local search']]);
  assert.deepEqual(errors, []);
  assert.deepEqual(requests, []);
  console.log('Instant search, motion controls, exports, licenses, reduced motion and simulated browser AI passed.');
} finally {
  await browser.close();
}
