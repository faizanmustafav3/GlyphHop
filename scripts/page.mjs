export function escape(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

export function iconPage({ icon, related, home, repo, mark, fonts, favicon }) {
  const url = home + icon.path;
  const image = home + icon.card;
  const name = escape(icon.name);
  const title = `Animated ${name} SVG Icon with CSS | GlyphHop`;
  const description = escape(`${icon.info.motion} Customize and download this free animated ${icon.name} SVG with embedded CSS.`);
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'GlyphHop', item: home },
      { '@type': 'ListItem', position: 2, name: icon.name, item: url }
    ]
  };
  const relatedLinks = related.map(other => `      <a href="../../${other.path}">
        <span aria-hidden="true">${other.svg}</span>${escape(other.name)}
      </a>`).join('\n');
  return `<!doctype html>
<!-- Generated from the GlyphHop studio and scripts/page.mjs. Run npm run build to update. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="author" content="Faizan Mustafa">
  <link rel="canonical" href="${url}">
  <link rel="icon" type="image/svg+xml" href="${favicon}">
  <meta name="theme-color" content="#322841">
  <meta property="og:site_name" content="GlyphHop">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${name} icon from the GlyphHop animated SVG library">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">
${JSON.stringify(breadcrumb, null, 2).replaceAll('<', '\\u003c')}
  </script>
  <link rel="stylesheet" href="../../assets/icon.css">
  <link rel="stylesheet" href="${escape(fonts)}">
  <script defer src="../../assets/icon.js"></script>
</head>
<body>
<header>
  <nav class="wrap" aria-label="Main">
    <a class="brand" href="../../"><svg viewBox="0 0 24 24" aria-hidden="true">${mark}</svg>GlyphHop</a>
    <a class="maker" href="../../#maker">Icon maker</a>
    <a class="github" href="${repo}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z"/></svg>Star on GitHub</a>
  </nav>
</header>
<main class="wrap">
  <nav class="crumb" aria-label="Breadcrumb">
    <a href="../../#library">Icon library</a> <span aria-hidden="true">/</span> <span aria-current="page">${name}</span>
  </nav>
  <section class="editor" aria-labelledby="title">
    <div class="stage">
      <div class="tile">${icon.code}</div>
      <button class="play" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2 14 8 3 14Z"/></svg>Play motion</button>
      <span class="reduced">Reduced motion is on</span>
    </div>
    <div class="panel">
      <h1 id="title">Animated ${name} <span>SVG icon</span></h1>
      <p>${escape(icon.info.motion)}</p>
      <div class="controls" hidden>
        <label for="size">Size <output for="size" id="pixels">72 px</output></label>
        <input type="range" id="size" min="12" max="96" value="72">
        <div class="palette">
          <label for="color">Color</label>
          <input type="color" id="color" value="#6145bd">
          <output for="color" id="hex">currentColor</output>
          <button id="inherit" disabled>Inherit</button>
        </div>
        <div class="actions">
          <button id="copy">Copy SVG</button>
          <a id="download" download="glyphhop-${icon.slug}.svg">Download SVG</a>
        </div>
        <div role="status"></div>
      </div>
      <noscript>Copy the SVG code below, or enable JavaScript to change the size and color.</noscript>
    </div>
  </section>
  <div class="notes">
    <section>
      <h2>Using this icon</h2>
      <p>${escape(icon.info.usage)}</p>
    </section>
    <section>
      <h2>SVG and CSS</h2>
      <p>Paste the SVG directly into HTML to keep the hover effect. The embedded CSS respects reduced motion.</p>
      <details>
        <summary>View SVG code</summary>
        <pre tabindex="0"><code>${escape(icon.code)}</code></pre>
      </details>
    </section>
  </div>
  <section class="related">
    <h2>Related icons</h2>
    <div>
${relatedLinks}
    </div>
    <a href="../../#library">Explore all animated SVG icons →</a>
  </section>
</main>
<footer class="wrap">
  <span>Made by <a href="https://github.com/faizanmustafav3">Faizan Mustafa</a></span>
  <a href="${repo}/blob/main/LICENSE">MIT License</a>
</footer>
</body>
</html>
`;
}
