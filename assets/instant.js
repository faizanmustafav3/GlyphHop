// Local Lucide search and fixed motion templates. Text only selects known shapes and rules.
window.instantMaker = (() => {
  const motions = {
    bounce: [/^bounc(e|es|ing)$|^jump(s|ing)?$/, 760, '28%{transform:translateY(-3px)} 48%{transform:translateY(1px) scaleY(.92)} 68%{transform:translateY(-1.6px)}'],
    shake: [/^shak(e|es|ing)$|^ring(s|ing)?$|^rattl(e|ing)$/, 660, '15%,45%{transform:rotate(-16deg)} 30%,60%{transform:rotate(16deg)} 75%{transform:rotate(-6deg)}'],
    spin: [/^spin(s|ning)?$|^rotat(e|es|ing|ion)$|^turn(s|ing)?$/, 950, 'to{transform:rotate(360deg)}'],
    fly: [/^fl(y|ies|ying)$|^launch(es|ing)?$|^soar(s|ing)?$/, 840, '18%{transform:translate(-1px,1px)} 60%{transform:translate(2.6px,-2.6px)}'],
    lift: [/^lift(s|ing)?$|^ris(e|es|ing)$|^upwards?$/, 700, '46%,62%{transform:translateY(-3px)}'],
    drop: [/^drop(s|ping)?$|^fall(s|ing)?$|^downwards?$/, 690, '20%{transform:translateY(-2px)} 60%{transform:translateY(2.6px)}'],
    pulse: [/^puls(e|es|ing)$|^pulsat(e|es|ing)$/, 850, '50%{transform:scale(1.16)}'],
    beat: [/^beat(s|ing)?$|^heartbeat$/, 900, '20%,57%{transform:scale(1.18)} 40%,75%{transform:scale(.96)}'],
    swing: [/^swing(s|ing)?$|^sway(s|ing)?$|^wav(e|es|ing)$/, 1000, '25%{transform:rotate(24deg)} 70%{transform:rotate(-20deg)}'],
    pop: [/^pop(s|ping)?$/, 610, '22%{transform:scale(.78)} 54%{transform:scale(1.18)} 76%{transform:scale(.95)}'],
    float: [/^float(s|ing)?$|^drift(s|ing)?$/, 1400, '45%{transform:translateY(-2.6px) rotate(5deg)} 80%{transform:translateY(1px) rotate(-3deg)}'],
    blink: [/^blink(s|ing)?$|^flash(es|ing)?$/, 820, '25%,65%{opacity:.2} 45%,85%{opacity:1}'],
    wiggle: [/^wiggl(e|es|ing)$|^wobbl(e|es|ing)$/, 650, '20%{transform:translateX(-2px) rotate(-9deg)} 45%{transform:translateX(2px) rotate(9deg)} 70%{transform:translateX(-1px) rotate(-5deg)}'],
    zoom: [/^zoom(s|ing)?$|^grow(s|ing)?$|^expand(s|ing)?$/, 700, '60%{transform:scale(1.2)}'],
    flip: [/^flip(s|ping)?$/, 820, '50%{transform:scaleX(-1)}'],
    nod: [/^nod(s|ding)?$/, 660, '30%,72%{transform:scaleY(.82) translateY(2px)} 52%{transform:none}'],
    tilt: [/^tilt(s|ing)?$/, 720, '45%{transform:rotate(18deg)} 75%{transform:rotate(-5deg)}'],
    stretch: [/^stretch(es|ing)?$/, 600, '50%{transform:scale(1.18,.84)}'],
    squeeze: [/^squeez(e|es|ing)$|^squish(es|ing)?$/, 600, '50%{transform:scale(.79,1.14)}'],
    right: [/^(rightwards?|forward|slid(e|es|ing))$/, 700, '55%{transform:translateX(3px)}'],
    left: [/^(leftwards?|backwards?)$/, 700, '55%{transform:translateX(-3px)}'],
    orbit: [/^orbit(s|ing)?$/, 1100, '25%{transform:translate(2px,-2px)} 50%{transform:translate(0,-3px)} 75%{transform:translate(-2px,-2px)}'],
    breathe: [/^breath(e|es|ing)$|^fad(e|es|ing)$/, 1460, '50%{transform:scale(.89);opacity:.52}'],
    roll: [/^roll(s|ing)?$/, 840, '50%{transform:translateX(2px) rotate(180deg)} to{transform:rotate(360deg)}']
  };
  const defaults = {
    bell: 'shake', rocket: 'fly', plane: 'fly', send: 'fly', heart: 'beat', settings: 'spin',
    loader: 'spin', 'loader-circle': 'spin', sun: 'spin', 'refresh-cw': 'spin', upload: 'lift', download: 'drop',
    cloud: 'float', 'shopping-cart': 'bounce', 'arrow-left': 'left', 'arrow-right': 'right',
    coffee: 'wiggle', zap: 'blink', lightbulb: 'pulse', search: 'zoom', star: 'pop'
  };
  const synonyms = {
    'notification-bell': 'bell', notification: 'bell', notifications: 'bell', alerts: 'bell',
    'settings-gear': 'settings', gear: 'settings', gears: 'settings', cogwheel: 'settings',
    basket: 'shopping-basket', cart: 'shopping-cart', trolley: 'shopping-cart', bag: 'shopping-bag',
    'coffee-mug': 'coffee', 'coffee-cup': 'coffee', mug: 'coffee', cup: 'coffee',
    'light-bulb': 'lightbulb', idea: 'lightbulb', 'lightning-bolt': 'zap', lightning: 'zap',
    spaceship: 'rocket', 'rocket-ship': 'rocket', 'paper-plane': 'send', airplane: 'plane',
    heartbeat: 'heart', love: 'heart', favorite: 'star', favourite: 'star',
    'magnifying-glass': 'search', find: 'search', location: 'map-pin', pin: 'map-pin',
    'location-pin': 'map-pin', 'map-marker': 'map-pin', world: 'globe', earth: 'globe',
    email: 'mail', envelope: 'mail', chat: 'message-circle', 'chat-bubble': 'message-circle',
    profile: 'user', account: 'user', avatar: 'circle-user', people: 'users',
    smile: 'face-slightly-smiling', 'smiley-face': 'face-slightly-smiling', 'smiling-face': 'face-slightly-smiling',
    music: 'eighth-notes', 'music-note': 'eighth-note', arrow: 'arrow-right',
    robot: 'bot', photo: 'image', delete: 'trash', filter: 'funnel', password: 'key',
    spinner: 'loader-circle', loading: 'loader-circle', refresh: 'refresh-cw', reload: 'refresh-cw',
    'check-mark': 'check', checkmark: 'check', 'check-mark-circle': 'circle-check', 'checkmark-circle': 'circle-check',
    success: 'circle-check', close: 'x',
    'hamburger-menu': 'menu', 'menu-button': 'menu', tree: 'tree-pine', mountains: 'mountain-snow',
    'pine-tree': 'tree-pine', 'palm-tree': 'tree-palm', 'cat-face': 'cat', 'dog-face': 'dog'
  };
  const filler = new Set(('a an the i my me we you please can could want need would like show give with for to of ' +
    'and that which this it create build draw design make generate add animated animation animate motion icon ' +
    'svg icons vector on hover when mouse over effect simple slowly fast quickly gently small big into in').split(' '));

  const byId = id => document.getElementById(id);
  const title = slug => slug.split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
  const label = slug => slug === 'coffee' ? 'Coffee Mug' : title(slug);
  let pendingCatalog;
  function catalog() {
    if (window.glyphHopCatalog) return Promise.resolve(window.glyphHopCatalog);
    if (!pendingCatalog) {
      pendingCatalog = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'assets/lucide.js';
        script.onload = () => resolve(window.glyphHopCatalog);
        script.onerror = () => {
          pendingCatalog = null;
          reject(new Error('Could not load the icon catalog. Retry or switch to Presets.'));
        };
        document.head.append(script);
      });
    }
    return pendingCatalog;
  }

  function parse(text, data) {
    text = text.slice(0, 500).toLowerCase();
    const words = text.match(/[a-z0-9]+/g) || [];
    const literal = words.join('-');
    if (Object.hasOwn(data.icons, literal)) return { subject: literal, motion: '' };
    const query = words.filter(word => !filler.has(word));
    let motion = '';
    const subject = query.filter(word => {
      if (word === 'ring' && !query.includes('bell')) return true;
      if (word === 'heartbeat') { motion ||= 'beat'; return true; }
      const key = Object.keys(motions).find(key => motions[key][0].test(word));
      if (!key) return true;
      motion ||= key;
      return false;
    });
    const direction = text.match(/\b(?:slid|mov|driv)(?:e|es|ing)\s+(?:to (?:the )?)?(left|right)\b/);
    if (direction) {
      motion = direction[1];
      const index = subject.indexOf(direction[1]);
      if (index !== -1) subject.splice(index, 1);
    }
    return { subject: (subject.length ? subject : query).join('-'), motion };
  }

  function matches(data, subject, partial = false) {
    if (!subject) return [];
    const results = new Set();
    function add(name) {
      const slug = Object.hasOwn(synonyms, name) ? synonyms[name] : name;
      const key = Object.hasOwn(data.aliases, slug) ? data.aliases[slug] : slug;
      if (Object.hasOwn(data.icons, key)) results.add(key);
    }
    add(subject);
    const words = subject.split('-').slice(0, 24);
    // Prefer a compound name like shopping-cart over a single word such as cart.
    for (let length = Math.min(words.length, 4); length > 0; length--) {
      for (let i = 0; i + length <= words.length; i++) {
        const chunk = words.slice(i, i + length).join('-');
        if (chunk.length > 1) add(chunk);
      }
    }
    const prefix = results.values().next().value || (partial && subject.length >= 2 ? subject : '');
    if (prefix) {
      for (const name of Object.keys(data.icons)) {
        if (name.startsWith(prefix)) results.add(name);
        if (results.size >= 6) break;
      }
    }
    return [...results].slice(0, 6);
  }

  function artwork(data, name) {
    return `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${data.icons[name]}</svg>`;
  }

  function motionRules(motion, id) {
    const [, duration, frames] = motions[motion];
    const key = 'gh-instant-' + motion;
    return `.${id} { transform-box: fill-box; transform-origin: center; }
.group:hover .${id} { animation: ${key} ${duration}ms ease-in-out; }
@keyframes ${key} { ${frames} }`;
  }

  function design(data, name, motion, id, usedAI) {
    // Reserve space for a full turn or jump even when the SVG is clipped by an image viewer.
    const svg = `<svg viewBox="-4 -4 32 32" width="20" height="20"><g class="${id}">${data.icons[name]}</g></svg>`;
    return {
      is_icon_query: true, name: label(name), typeName: title(motion) + ' · Lucide',
      description: title(motion) + ' motion · ' + (usedAI ? 'Browser AI' : 'Local search'),
      svg, css: motionRules(motion, id), notice: 'Lucide • ' + name + ' via Iconify. Motion added by GlyphHop.\n' + data.notice
    };
  }

  const language = {
    expectedInputs: [{ type: 'text', languages: ['en'] }],
    expectedOutputs: [{ type: 'text', languages: ['en'] }]
  };

  async function setupBrowserAI() {
    if (!window.LanguageModel?.availability) return;
    const availability = await LanguageModel.availability(language).catch(() => 'unavailable');
    if (!['available', 'downloadable', 'downloading'].includes(availability)) return;
    const start = byId('ai-start');
    const status = byId('ai-status');
    function ready() {
      start.hidden = true;
      status.textContent = '';
      byId('ai-option').hidden = false;
      byId('use-local-ai').checked = true;
    }
    byId('ai-setup').hidden = false;
    if (availability === 'available') return ready();
    start.hidden = false;
    start.textContent = availability === 'downloading' ? 'Check download' : 'Download browser AI';
    status.textContent = 'Optional download may use several GB.';
    start.onclick = async () => {
      start.disabled = true;
      status.textContent = 'Setting up… Keyword search is ready.';
      try {
        const session = await LanguageModel.create({
          ...language,
          monitor(monitor) {
            monitor.addEventListener('downloadprogress', event => {
              status.textContent = `${Math.round(event.loaded * 100)}% downloaded. Keyword search is ready.`;
            });
          }
        });
        session.destroy();
        ready();
      } catch {
        status.textContent = 'Setup failed. Local search still works.';
      } finally {
        start.disabled = false;
      }
    };
  }

  async function askBrowser(prompt, instructions, responseConstraint, signal) {
    let session;
    try {
      const available = await LanguageModel.availability(language);
      if (available !== 'available') return null;
      session = await LanguageModel.create({
        ...language, signal,
        initialPrompts: [{ role: 'system', content: instructions }]
      });
      const text = await session.prompt(prompt.slice(0, 500), { signal, responseConstraint });
      return JSON.parse(text);
    } finally {
      session?.destroy();
    }
  }

  async function interpret(prompt) {
    if (!byId('use-local-ai').checked) return null;
    try {
      const instructions = 'Extract one icon subject in simple English (e.g. shopping cart, bell, rocket) and a motion. Use auto for unspecified motion. Return an empty subject for unrelated text.';
      const responseConstraint = {
        type: 'object',
        properties: {
          subject: { type: 'string' },
          motion: { type: 'string', enum: ['auto', ...Object.keys(motions)] }
        },
        required: ['subject', 'motion'], additionalProperties: false
      };
      const answer = await askBrowser(prompt, instructions, responseConstraint, AbortSignal.timeout(6000));
      if (typeof answer?.subject !== 'string' || !/^[a-z][a-z -]{0,60}$/i.test(answer.subject)) return null;
      return {
        subject: answer.subject.toLowerCase().trim().replace(/[ -]+/g, '-'),
        motion: typeof answer.motion === 'string' && Object.hasOwn(motions, answer.motion) ? answer.motion : ''
      };
    } catch {
      return null;
    }
  }

  // A composition must match both subjects exactly. Never fill an unknown
  // part of a drawing with an unrelated partial match.
  function localDrawing(prompt, id, data) {
    return window.glyphDraw?.localPlan(prompt, id, part => parse(part, data), subject => {
      const name = matches(data, subject)[0];
      if (!name || ![subject, synonyms[subject], data.aliases[subject]].includes(name)) return null;
      return { name: label(name), body: data.icons[name], notice: name };
    });
  }

  function renderDrawing(plan, id, motion, notice, source) {
    const svg = `<svg viewBox="-4 -4 32 32" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${plan.still || ''}<g class="${id}">${plan.moving}</g></svg>`;
    return {
      is_icon_query: true, drawn: true, name: plan.name, svg, typeName: title(motion) + ' · Draw',
      description: title(motion) + ' motion · ' + source,
      css: motionRules(motion, id) + (plan.css ? '\n' + plan.css : ''),
      notice: plan.notice ? 'Lucide • ' + plan.notice + ' via Iconify. Composed in GlyphHop.\n' + notice : ''
    };
  }

  async function generate(prompt, id, selection, options = {}) {
    const { draw, signal: drawSignal } = options;
    const override = byId('instant-motion').value;
    const data = await catalog().catch(error => {
      if (!draw) throw error;
      return { icons: {}, aliases: {} };
    });
    drawSignal?.throwIfAborted();
    const parsed = parse(prompt, data);
    const literal = Object.hasOwn(data.icons, parsed.subject);
    if (!selection && (draw || !literal)) {
      const plan = localDrawing(prompt, id, data);
      if (plan) {
        const motion = override || parsed.motion || plan.motion;
        return renderDrawing(plan, id, motion, data.notice, plan.notice ? 'Local composition' : 'Local drawing');
      }
    }
    if (draw) {
      if (!byId('use-local-ai').checked) {
        return { is_icon_query: false, message: 'This drawing needs browser AI. You can still combine two icons, like “cat wearing a crown”, or draw a shape like “a seven-point star”.' };
      }
      const timeout = AbortSignal.timeout(30000);
      const signal = drawSignal ? AbortSignal.any([drawSignal, timeout]) : timeout;
      try {
        const plan = await glyphDraw.fromModel(prompt, askBrowser, Object.keys(motions), signal);
        signal.throwIfAborted();
        return renderDrawing(plan, id, override || parsed.motion || plan.motion, '', 'Browser AI drawing');
      } catch {
        drawSignal?.throwIfAborted();
        const problem = signal.aborted ? 'The drawing timed out.' : 'Browser AI couldn’t produce a usable drawing.';
        return { is_icon_query: false, message: problem + ' Try one simple subject and a short motion.' };
      }
    }
    const ai = selection ? null : await interpret(prompt);
    const direct = matches(data, parsed.subject)[0];
    const suggested = ai && matches(data, ai.subject)[0];
    // Honor an explicit choice or a literal icon name even if the model guesses differently.
    const exact = direct && [parsed.subject, synonyms[parsed.subject], data.aliases[parsed.subject]].includes(direct);
    const name = selection || (exact ? direct : suggested || direct);
    if (!name || !Object.hasOwn(data.icons, name)) {
      return { is_icon_query: false, message: 'No matching shape. Try Draw for a new design or search for a shorter name.' };
    }
    const inferredMotion = suggested === name ? ai.motion : '';
    const motion = override || parsed.motion || inferredMotion || defaults[name] || 'pulse';
    return design(data, name, motion, id, suggested === name);
  }

  async function drawExamples() {
    const container = byId('drawing-list');
    if (container.children.length) return;
    const data = await catalog().catch(() => ({ icons: {}, aliases: {} }));
    if (container.children.length) return;
    const examples = [
      ['Cycling dragon', 'A dragon riding a bicycle'],
      ['8-petal flower', 'An eight-petal flower'],
      ['Diamond ring', 'A diamond ring'],
      ['Ringed planet', 'A ringed planet'],
      ['Royal cat', 'A cat wearing a crown'],
      ['7-point star', 'A seven-point star']
    ];
    for (const [index, [name, prompt]] of examples.entries()) {
      const plan = localDrawing(prompt, 'sample', data);
      if (!plan) continue;
      const button = document.createElement('button');
      button.className = 'quick-tag tone-' + tones[index];
      button.innerHTML = `<span class="preset-icon" aria-hidden="true">${renderDrawing(plan, 'sample', plan.motion, '', '').svg}</span>`;
      button.append(name);
      button.onclick = () => sendQuickPrompt(prompt);
      container.append(button);
    }
  }

  let searchVersion = 0;
  async function suggest() {
    const version = ++searchVersion;
    const input = byId('chat-input');
    const list = byId('instant-suggestions');
    const heading = byId('examples-heading');
    const instant = byId('model-select').value === 'instant';
    const draw = byId('model-select').value === 'draw';
    const text = input.value.trim();
    list.hidden = true;
    byId('preset-list').hidden = draw;
    byId('drawing-list').hidden = !draw;
    if (draw) drawExamples();
    if (!instant) return;
    heading.textContent = 'Try a prompt';
    if (!text) return;
    const data = await catalog().catch(() => null);
    if (!data || version !== searchVersion) return;
    if (localDrawing(text, 'preview', data)) {
      heading.textContent = 'Ready to draw · Press Generate';
      byId('preset-list').hidden = true;
      return;
    }
    const results = matches(data, parse(text, data).subject, true);
    if (!results.length) return;
    heading.textContent = 'Pick a match';
    byId('preset-list').hidden = true;
    list.replaceChildren();
    for (const [index, name] of results.entries()) {
      const button = document.createElement('button');
      button.className = 'quick-tag tone-' + tones[index];
      button.innerHTML = `<span class="preset-icon">${artwork(data, name)}</span>`;
      button.append(label(name));
      button.onclick = () => handleUserMessage(name);
      list.append(button);
    }
    list.hidden = false;
  }

  function init() {
    for (const key of Object.keys(motions)) {
      byId('instant-motion').add(new Option(title(key), key));
    }
    byId('chat-input').addEventListener('input', suggest);
    setupBrowserAI().catch(() => { byId('ai-setup').hidden = true; });
  }

  return { init, generate, suggest };
})();
