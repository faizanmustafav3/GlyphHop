const stage = document.querySelector('.stage');
const preview = stage.querySelector('svg');
const file = preview.cloneNode(true);
const size = document.querySelector('#size');
const color = document.querySelector('#color');
const inherit = document.querySelector('#inherit');
const code = document.querySelector('code');
const copy = document.querySelector('#copy');
const download = document.querySelector('#download');
const statusLine = document.querySelector('[role="status"]');
const play = document.querySelector('.play');

// Extend the preview's hover target and support taps. Keep the export self-contained.
const style = preview.querySelector('style');
style.textContent = style.textContent.replaceAll('.glyphhop-icon:hover',
  ':is(.tile:hover, .stage.playing .tile) .glyphhop-icon');
let stop;
play.addEventListener('click', () => {
  clearTimeout(stop);
  stage.classList.remove('playing');
  stage.getBoundingClientRect();
  stage.classList.add('playing');
  stop = setTimeout(() => stage.classList.remove('playing'), 1650);
});

function update() {
  for (const svg of [file, preview]) {
    svg.setAttribute('width', size.value);
    svg.setAttribute('height', size.value);
    if (inherit.disabled) svg.removeAttribute('color');
    else svg.setAttribute('color', color.value);
  }
  const [r, g, b] = color.value.slice(1).match(/../g).map(value => parseInt(value, 16));
  stage.classList.toggle('dark', !inherit.disabled && r * .299 + g * .587 + b * .114 > 160);
  document.querySelector('#pixels').value = size.value + ' px';
  document.querySelector('#hex').value = inherit.disabled ? 'currentColor' : color.value;
  code.textContent = new XMLSerializer().serializeToString(file);
  download.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(code.textContent);
  statusLine.textContent = '';
}

size.addEventListener('input', update);
color.addEventListener('input', () => {
  inherit.disabled = false;
  update();
});
inherit.addEventListener('click', () => {
  inherit.disabled = true;
  update();
});
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(code.textContent);
    statusLine.textContent = 'SVG copied';
  } catch {
    document.querySelector('details').open = true;
    code.parentElement.focus();
    window.getSelection().selectAllChildren(code);
    statusLine.textContent = 'Code selected. Use your device’s Copy command.';
  }
});

// A local checkout needs explicit filenames for links to directories.
if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('a[href^="../../"]')) {
    link.pathname += 'index.html';
  }
}

update();
document.querySelector('.controls').hidden = false;
play.hidden = false;
