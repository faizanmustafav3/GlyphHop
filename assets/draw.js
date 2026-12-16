// Drawing plans use a 24 × 24 canvas. Only studio code constructs SVG or animation rules.
window.glyphDraw = (() => {
  const words = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
  const point = (turn, radius) => {
    const angle = 2 * Math.PI * turn;
    return [12 + Math.sin(angle) * radius, 12 - Math.cos(angle) * radius]
      .map(n => Number(n.toFixed(2))).join(' ');
  };

  function radial(kind, count) {
    const n = Number(count) || words.indexOf(count);
    if (!Number.isInteger(n) || n < 3 || n > 16) return null;
    const steps = Array.from({ length: n }, (_, i) => i / n);
    if (kind === 'petal') {
      const petals = steps.map(t =>
        `<ellipse cx="12" cy="5.6" rx="${Math.min(3, 17 / n)}" ry="4.1" transform="rotate(${t * 360} 12 12)"/>`
      ).join('');
      return { name: `${n}-petal flower`, body: `<g stroke-width="1.25">${petals}<circle cx="12" cy="12" r="2.3"/></g>`, motion: 'spin' };
    }
    const vertices = steps.map(t => {
      const outer = point(t, 10.5);
      return kind === 'point' ? outer + ' ' + point(t + .5 / n, n > 8 ? 7 : 5.2) : outer;
    });
    return {
      name: kind === 'point' ? `${n}-point star` : `${n}-sided polygon`,
      body: `<polygon points="${vertices.join(' ')}"/>`, motion: 'spin'
    };
  }

  // Original shapes and parameterized geometry work even when the device has no model.
  function geometry(subject) {
    const counted = subject.match(/^(\d+|[a-z]+)-(point|side|petal)(?:ed|d|s)?-(star|polygon|flower)$/);
    const reversed = subject.match(/^(star|polygon|flower)-(\d+|[a-z]+)-(point|side|petal)s?$/);
    const shapes = { point: 'star', petal: 'flower', side: 'polygon' };
    if (counted && shapes[counted[2]] === counted[3]) return radial(counted[2], counted[1]);
    if (reversed && shapes[reversed[3]] === reversed[1]) return radial(reversed[3], reversed[2]);
    switch (subject) {
      case 'diamond-ring': case 'engagement-ring': case 'wedding-ring': case 'ring':
        return { name: 'Diamond ring', motion: 'tilt', body: '<path d="M5.5 5.5 8.5 2h7l3 3.5L12 11zM5.5 5.5h13M10 5.5l2 5.5 2-5.5M8.1 9a7.1 7.1 0 1 0 7.8 0"/>' };
      case 'saturn': case 'ringed-planet': case 'planet':
        return { name: 'Ringed planet', motion: 'float', body: '<circle cx="12" cy="12" r="7.6"/><path d="M4.7 12C-4 19.5 3 21 14 15S26 3 17 6M9 9l2-1M15 17l.1-.1"/>' };
      case 'spiral': {
        const curve = Array.from({ length: 101 }, (_, i) => point(i / 40, 1 + i * .097));
        return { name: 'Spiral', motion: 'spin', body: `<polyline points="${curve.join(' ')}"/>` };
      }
      case 'dragon': case 'baby-dragon':
        return { name: 'Dragon', motion: 'nod', body: '<path d="M6 12 2 11l3-3-2-5 6 3Q12 4 15 6l4-4-1 6 2 3 2 1v4c0 3-3 4-7 4l-4-1-3 3M6 12c1 4-1 6-3 7M12 10l2 1M17 16h4M8 6 7 2l5 3"/><circle cx="18.5" cy="13" r=".9" fill="currentColor" stroke="none"/>' };
      default: return null;
    }
  }

  function place(shape, x, y, side) {
    return `<g transform="translate(${x} ${y}) scale(${side / 24})">${shape.body}</g>`;
  }

  function cycling(rider, id) {
    const wheel = x => `<circle cx="${x}" cy="18" r="4.25"/>
      <g transform="translate(${x} 18)"><path class="${id}-spokes" stroke-width=".85" d="M-4 0h8M0-4v8"/></g>`;
    return {
      name: rider.name + ' on a bicycle', motion: 'nod', notice: rider.notice,
      moving: place(rider, 3.3, -.8, 11.4),
      still: `<g stroke-width="1.3">${wheel(5.25)}${wheel(18.75)}
        <path d="m5.25 18 4-6 3 6h-7M9 12h7l-3.75 6M18.75 18 15.5 10h3M7.5 11.8h3.3M9 9l.5 3M10 9.7l3.5 1 2-1"/></g>`,
      css: `.${id}-spokes { transform-origin: center; transform-box: fill-box; }
.group:hover .${id}-spokes { animation: gh-wheel 950ms linear; }
@keyframes gh-wheel { to { transform: rotate(360deg); } }`
    };
  }

  function compose(first, second, relation) {
    const layout = {
      beside: [[0, 6, 12], [12, 6, 12]],
      above: [[5.5, -.8, 13], [5, 11, 14]],
      wearing: [[3, 7, 18], [6, -2, 12]],
      inside: [[7, 7, 10], [0, 0, 24]],
      with: [[0, 5, 19], [13, 0, 11]]
    }[relation];
    const [a, b] = [place(first, ...layout[0]), place(second, ...layout[1])];
    const topMoves = relation === 'above' || relation === 'inside';
    return {
      name: `${first.name} ${relation} ${second.name}`,
      moving: topMoves ? a : b, still: topMoves ? b : a,
      motion: relation === 'wearing' ? 'tilt' : 'pulse',
      notice: [first.notice, second.notice].filter(Boolean).join(', ')
    };
  }

  function localPlan(text, id, parse, lookup) {
    const phrase = text.toLowerCase().slice(0, 500).replace(/[^a-z0-9 -]/g, ' ').trim();
    const subject = part => parse(part).subject;
    const find = part => geometry(subject(part)) || lookup(subject(part));
    const rider = phrase.match(/^(.+?)\s+(?:riding|on)\s+(?:a |the )?(?:bike|bicycle)$/);
    if (rider) {
      const head = find(rider[1]);
      return head && cycling(head, id);
    }
    const key = subject(phrase);
    const single = geometry(key);
    if (single) return { name: single.name, moving: single.body, motion: single.motion };
    const pair = phrase.match(/^(.+?)\s+(beside|next to|above|below|wearing|inside|within|with|and)\s+(.+)$/);
    if (!pair) return null;
    const first = find(pair[1]), second = find(pair[3]);
    if (!first || !second) return null;
    if (pair[2] === 'below') return compose(second, first, 'above');
    const aliases = { 'next to': 'beside', and: 'beside', within: 'inside' };
    return compose(first, second, aliases[pair[2]] || pair[2]);
  }

  const instructions = `Draw a simple, recognizable line icon on a square from 0 to 24. Use the whole canvas with 2 units of padding. Return JSON. Each stroke has one drawing string. Use "circle cx cy radius", "rect x y width height" or an SVG path with absolute uppercase M, L, Q, C and Z commands. Repeat the command letter before each segment. Coordinates must be numbers from 0 to 24. No SVG markup. Use at most 16 strokes. Mark one or more parts moving, with other parts still. Fill only small solid details. Give the icon a short English name. Return an empty strokes list for non-icon requests.
Example for a blinking eye: {"name":"Eye","motion":"blink","strokes":[{"drawing":"M2 12 Q12 0 22 12 Q12 24 2 12 Z","moving":false,"filled":false},{"drawing":"circle 12 12 3","moving":true,"filled":true}]}`;

  // Accept only bounded numeric geometry. Rebuild every attribute from parsed values.
  function strokeMarkup(stroke) {
    const invalid = () => { throw new Error('Invalid drawing'); };
    if (typeof stroke?.drawing !== 'string' || stroke.drawing.length > 640 ||
        typeof stroke.moving !== 'boolean' || typeof stroke.filled !== 'boolean') invalid();
    const value = stroke.drawing.trim();
    const fill = stroke.filled ? ' fill="currentColor" stroke="none"' : '';
    const number = token => {
      if (!/^(?:\d{1,2}(?:\.\d{1,3})?|\.\d{1,3})$/.test(token) || Number(token) > 24) invalid();
      return Number(token);
    };
    if (/^(circle|rect)\s/.test(value)) {
      const [type, ...args] = value.split(/[\s,]+/);
      const [x, y, w, h] = args.map(number);
      if (type === 'circle' && args.length === 3 && w > 0 &&
          w <= Math.min(x, y, 24 - x, 24 - y)) {
        return `<circle cx="${x}" cy="${y}" r="${w}"${fill}/>`;
      }
      if (type === 'rect' && args.length === 4 && w > 0 && h > 0 && x + w <= 24 && y + h <= 24) {
        return `<rect x="${x}" y="${y}" width="${w}" height="${h}"${fill}/>`;
      }
      invalid();
    }
    const arity = { M: 2, L: 2, Q: 4, C: 6, Z: 0 };
    if (!/^M[MLQCZ0-9.,\s]+$/.test(value)) invalid();
    const commands = value.split(/(?=[MLQCZ])/);
    if (commands.length > 48 || !/[LQC]/.test(value)) invalid();
    const path = commands.map(chunk => {
      const command = chunk[0];
      const raw = chunk.slice(1).trim();
      const args = raw ? raw.split(/[\s,]+/).map(number) : [];
      if (args.length !== arity[command]) invalid();
      return command + args.join(' ');
    });
    return `<path d="${path.join(' ')}"${fill}/>`;
  }

  async function fromModel(prompt, ask, motions, signal) {
    const schema = {
      type: 'object', additionalProperties: false, required: ['name', 'motion', 'strokes'],
      properties: {
        name: { type: 'string' }, motion: { type: 'string', enum: motions },
        strokes: {
          type: 'array', maxItems: 16,
          items: {
            type: 'object', additionalProperties: false, required: ['drawing', 'moving', 'filled'],
            properties: { drawing: { type: 'string' }, moving: { type: 'boolean' }, filled: { type: 'boolean' } }
          }
        }
      }
    };
    const result = await ask(prompt, instructions, schema, signal);
    if (!Array.isArray(result?.strokes) || !result.strokes.length || result.strokes.length > 16 ||
        typeof result.name !== 'string' || !/^[\w][\w '-]{0,53}$/.test(result.name) ||
        !motions.includes(result.motion)) throw new Error('Invalid drawing');
    let still = '', moving = '';
    for (const stroke of result.strokes) {
      const markup = strokeMarkup(stroke);
      if (stroke.moving) moving += markup;
      else still += markup;
    }
    if (!moving) { moving = still; still = ''; }
    return { name: result.name, motion: result.motion, moving, still };
  }

  return { localPlan, fromModel };
})();
