import assert from 'node:assert/strict';

// Load only checked-in files. Exercise the same controls visitors use on Pages.
export async function checkPages({ page, root, icons, home }) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.setDefaultTimeout(3500);
  const expected = await page.evaluate(() =>
    iconRegistry.map(icon => iconSnippet(icon, 40, '#6145bd')));
  const links = await page.locator('.icon-card-name a').evaluateAll(items => items.map(a => a.href));
  assert.deepEqual(links, icons.map(icon => new URL(icon.path + 'index.html', root).href));

  const titles = new Set();
  const descriptions = new Set();
  const pages = [{ path: '', card: 'assets/social/glyphhop.png' }, ...icons];
  for (const [index, icon] of pages.entries()) {
    if (icon.path) await page.goto(links[index - 1]);
    const url = home + icon.path;
    const meta = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]').content,
      canonical: document.querySelector('link[rel="canonical"]').href,
      shared: document.querySelector('meta[property="og:url"]').content,
      image: document.querySelector('meta[property="og:image"]').content,
      schema: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)
    }));
    assert(meta.title && meta.description, url);
    assert.equal(meta.canonical, url);
    assert.equal(meta.shared, url);
    assert.equal(meta.image, home + icon.card);
    titles.add(meta.title);
    descriptions.add(meta.description);
    if (!icon.path) {
      assert.equal(meta.schema.url, home);
      continue;
    }
    assert.equal(meta.schema.itemListElement.at(-1).item, url);
    assert.equal(await page.locator('code').textContent(), icon.code);
    await page.locator('#size').fill('40');
    await page.locator('#color').fill('#6145bd');
    const svg = expected[index - 1];
    assert.equal(await page.locator('code').textContent(), svg, url);
    const download = await page.locator('#download').getAttribute('href');
    assert.equal(decodeURIComponent(download.slice(download.indexOf(',') + 1)), svg, url);
    await page.locator('#inherit').click();
    assert.equal(await page.locator('.tile svg').getAttribute('color'), null);
    await page.locator('summary').click();
    for (const width of [320, 1024]) {
      await page.setViewportSize({ width, height: 840 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${url} overflows at ${width}px`);
    }
  }
  assert.equal(titles.size, pages.length, 'Duplicate page title');
  assert.equal(descriptions.size, pages.length, 'Duplicate page description');
  assert.deepEqual(errors, []);
}
