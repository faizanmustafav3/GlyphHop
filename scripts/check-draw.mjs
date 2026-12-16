import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 320, height: 780 } });
  const errors = [];
  const outbound = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route(/^https?:/, route => {
    if (!/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(route.request().url())) {
      outbound.push(route.request().url());
    }
    return route.abort();
  });
  // Run offline first, then simulate Chrome without installing or invoking a real model.
  await page.addInitScript(() => {
    window.prompts = [];
    window.destroyed = 0;
    Object.defineProperty(window, 'LanguageModel', { value: location.search ? {
      availability: async () => 'available',
      async create() {
        return {
          destroy() { window.destroyed++; },
          async prompt(text, { responseConstraint, signal }) {
            if (!responseConstraint.properties.strokes) throw new Error('Missing drawing schema');
            window.prompts.push(text);
            if (text === 'wait') {
              return new Promise((_, reject) => signal.addEventListener('abort', () => reject(signal.reason)));
            }
            return JSON.stringify(window.reply);
          }
        };
      }
    } : undefined });
  });
  const $ = selector => page.locator(selector);
  const input = $('#chat-input');
  const cards = $('.chat-icon-card');
  const latest = cards.last();
  const generate = async prompt => {
    await input.fill(prompt);
    await $('#btn-send').click();
    await page.waitForFunction(() => !document.querySelector('#btn-send').disabled);
  };
  await page.goto(new URL('../index.html', import.meta.url).href);
  await generate('a dragon riding a bicycle');
  assert.equal(await latest.locator('h4').textContent(), 'Dragon on a bicycle');
  assert.equal(await latest.locator('circle').count(), 3);
  await latest.getByRole('button', { name: 'Customize' }).click();
  await $('#export-size').fill('72');
  await $('#export-color').fill('#45bb98');
  const [download] = await Promise.all([page.waitForEvent('download'), $('#export-download').click()]);
  const exported = await readFile(await download.path(), 'utf8');
  assert.equal(exported, await $('#export-source').textContent());
  assert.match(exported, /width="72".*color="#45bb98"/);
  assert.doesNotMatch(exported, /Lucide/);
  await page.keyboard.press('Escape');
  const host = await browser.newPage();
  await host.setContent(exported);
  await host.locator('svg').hover();
  const animated = () => host.evaluate(() => document.getAnimations().map(a => a.animationName).sort());
  assert.deepEqual(await animated(), ['gh-instant-nod', 'gh-wheel', 'gh-wheel']);
  await host.emulateMedia({ reducedMotion: 'reduce' });
  assert.deepEqual(await animated(), []);
  await host.close();

  await $('#try-draw').click();
  assert.equal(await $('#model-select').inputValue(), 'draw');
  assert.equal(await $('#drawing-list button').count(), 6);
  assert(await $('#preset-list').isHidden());
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await generate('an eight-petal flower');
  assert.equal(await latest.locator('ellipse').count(), 8);
  await generate('a star with 7 points');
  assert.equal((await latest.locator('polygon').getAttribute('points')).split(' ').length, 28);
  await generate('a nine-sided polygon');
  assert.equal(await latest.locator('h4').textContent(), '9-sided polygon');
  await generate('tree beside a house');
  const mixed = await latest.locator('pre').textContent();
  assert.match(mixed, /tree-pine, house/);
  assert.match(mixed, /Lucide Icons and Contributors/);
  await generate('a cat wearing a crown');
  assert.match(await latest.locator('pre').textContent(), /cat, crown/);
  await generate('a diamond ring');
  assert.equal(await latest.locator('h4').textContent(), 'Diamond ring');
  const count = await cards.count();
  await generate('a zzzzz inside a house');
  assert.equal(await cards.count(), count);
  assert.equal(await input.inputValue(), 'a zzzzz inside a house');
  assert.match(await $('.msg-row.assistant').last().textContent(), /browser AI/);

  await page.goto(new URL('../index.html?model#draw', import.meta.url).href);
  assert.equal(await $('#model-select').inputValue(), 'draw');
  await $('#use-local-ai').waitFor();
  const reply = {
    name: 'Space capsule', motion: 'float',
    strokes: [
      { drawing: 'M4 20 L4 10 C4 1 20 1 20 10 L20 20 Z', moving: false, filled: false },
      { drawing: 'rect 6 15 12 3', moving: false, filled: false },
      { drawing: 'circle 12 9 3', moving: true, filled: true }
    ]
  };
  const answer = obj => page.evaluate(data => { window.reply = data; }, obj);
  await answer(reply);
  await generate('a space capsule with a floating porthole');
  assert.equal(await latest.locator('h4').textContent(), 'Space capsule');
  const snippet = await latest.locator('pre').textContent();
  assert.match(snippet, /<rect x="6"/);
  assert.match(snippet, /<circle cx="12".*fill="currentColor"/);
  assert.match(snippet, /@keyframes gh-instant-float/);
  assert.doesNotMatch(snippet, /Lucide/);
  await $('#instant-motion').selectOption('shake');
  await generate('a space capsule');
  assert.match(await latest.locator('pre').textContent(), /@keyframes gh-instant-shake/);
  for (const drawing of ['<script/>', 'circle 12 12 99', 'rect 1 3 4 -5', 'M1 1C2', 'M1 1L100 99', 'M0 0L1 1" onload="bad()']) {
    await answer({ ...reply, strokes: [{ drawing, moving: true, filled: false }] });
    await generate('a custom sketch');
    assert.equal(await cards.count(), 2);
    assert.match(await $('.msg-row.assistant').last().textContent(), /usable drawing/);
  }
  await input.fill('wait');
  await $('#btn-send').click();
  await page.waitForFunction(() => window.prompts.at(-1) === 'wait');
  await $('#cancel-drawing').click();
  await $('#cancel-drawing').waitFor({ state: 'hidden' });
  assert.equal(await input.inputValue(), 'wait');
  assert(await $('#model-select').isEnabled());
  assert.equal(await page.evaluate(() => window.prompts.length === window.destroyed), true);
  await $('#use-local-ai').uncheck();
  await generate('a fresh concept');
  assert.equal(await page.evaluate(() => window.prompts.at(-1)), 'wait');
  await $('#model-select').selectOption('instant');
  assert(await $('#drawing-list').isHidden());
  assert.deepEqual(outbound, []);
  assert.deepEqual(errors, []);
  console.log('Draw mode passed local geometry, composition, export, motion, cancellation and simulated AI checks.');
} finally {
  await browser.close();
}
