import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const collection = require('@iconify-json/lucide/icons.json');

// Only allow Lucide's geometric primitives. Reject new markup for manual review
// instead of copying arbitrary SVG attributes from a future package update.
export function validateGeometry(icons) {
  const tags = new Set(['g', 'path', 'circle', 'ellipse', 'rect']);
  const rules = new Map([
    ['d', /^[Mm][MmLlHhVvCcSsQqTtAaZz0-9eE.,+\s-]+$/],
    ['stroke', /^currentColor$/], ['fill', /^(none|currentColor)$/],
    ['stroke-linecap', /^round$/], ['stroke-linejoin', /^round$/],
    ['clip-rule', /^evenodd$/], ['fill-rule', /^evenodd$/]
  ]);
  for (const key of ['x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry', 'stroke-width']) {
    rules.set(key, /^-?(?:\d+\.?\d*|\.\d+)$/);
  }
  const parser = new DOMParser();
  const output = {};
  for (const [name, data] of Object.entries(icons)) {
    if (data.hidden) continue;
    const invalid = () => { throw new Error('Review Lucide icon ' + name); };
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || /[<!][!?]/.test(data.body)) invalid();
    const svg = parser.parseFromString(`<svg>${data.body}</svg>`, 'application/xml').documentElement;
    if (svg.nodeName !== 'svg' || !svg.children.length) invalid();
    for (const node of svg.querySelectorAll('*')) {
      if (!tags.has(node.nodeName)) invalid();
      for (const { name, value } of node.attributes) {
        if (!rules.get(name)?.test(value)) invalid();
      }
    }
    if (svg.textContent.trim()) invalid();
    output[name] = svg.innerHTML;
  }
  return output;
}

export async function buildCatalog(page) {
  assert.equal(collection.width, 24);
  assert.equal(collection.height, 24);
  const icons = await page.evaluate(validateGeometry, collection.icons);
  const aliases = {};
  for (const [name, value] of Object.entries(collection.aliases)) {
    if (Object.hasOwn(icons, value.parent) && Object.keys(value).length === 1) {
      aliases[name] = value.parent;
    }
  }
  const notice = await readFile(new URL('../assets/lucide-LICENSE.txt', import.meta.url), 'utf8');
  // A classic script works from file:// as well as project subdirectories.
  return `// Generated from @iconify-json/lucide by npm run build. See lucide-LICENSE.txt.
window.glyphHopCatalog = {
  notice: ${JSON.stringify(notice)},
  aliases: ${JSON.stringify(aliases)},
  icons: ${JSON.stringify(icons, null, 2)}
};
`;
}
