/* Scene engine: top-down road scenes drawn in SVG, with cars that drive along paths. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function html(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  const C = {
    grass: '#9cc46a', grass2: '#86b257', asphalt: '#55575c', asphalt2: '#4a4c51', dirt: '#b99b6b',
    walk: '#c9c4b8', curb: '#e9e5dc', line: '#f4f2ea', yellow: '#f3c623', water: '#6fa8dc',
    red: '#d63b32', blue: '#2b6cc4', house: ['#d9774b', '#e8a87c', '#c9604a', '#f0c27b', '#b9835a'], roof: '#8a3b25'
  };
  const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  class Scene {
    constructor(host, opt) {
      opt = opt || {};
      this.w = opt.w || 680; this.h = opt.h || 380;
      this.wrap = html('div', 'scene');
      this.svg = el('svg', { viewBox: `0 0 ${this.w} ${this.h}`, role: 'img', 'aria-label': opt.label || 'Интерактивная схема' }, this.wrap);
      this.defs = el('defs', null, this.svg);
      el('rect', { x: 0, y: 0, width: this.w, height: this.h, fill: opt.bg || C.grass }, this.svg);
      this.L = {};
      ['ground', 'road', 'mark', 'obj', 'car', 'top', 'ui'].forEach(n => this.L[n] = el('g', null, this.svg));
      this.ctrl = html('div', 'scene-ctrl');
      this.cap = html('p', 'scene-cap');
      this.wrap.appendChild(this.ctrl); this.wrap.appendChild(this.cap);
      host.appendChild(this.wrap);
      this.anims = [];
      this.uid = 's' + Math.random().toString(36).slice(2, 8);
    }
    clear(layer) { const g = this.L[layer]; while (g.firstChild) g.removeChild(g.firstChild); }
    rect(x, y, w, h, fill, layer, extra) { return el('rect', Object.assign({ x, y, width: w, height: h, fill }, extra || {}), this.L[layer || 'ground']); }
    path(d, attrs, layer) { return el('path', Object.assign({ d, fill: 'none' }, attrs || {}), this.L[layer || 'mark']); }
    line(x1, y1, x2, y2, attrs, layer) { return el('line', Object.assign({ x1, y1, x2, y2, stroke: C.line, 'stroke-width': 2 }, attrs || {}), this.L[layer || 'mark']); }
    circle(cx, cy, r, fill, layer, extra) { return el('circle', Object.assign({ cx, cy, r, fill }, extra || {}), this.L[layer || 'obj']); }
    text(x, y, t, attrs, layer) { const e = el('text', Object.assign({ x, y, 'font-size': 13, fill: '#222', 'font-family': 'inherit' }, attrs || {}), this.L[layer || 'top']); e.textContent = t; return e; }
    /* lane line styles: 'dash' 'solid' 'double' 'none' 'dashsolid' (dash on top side) */
    laneLine(x1, y1, x2, y2, style, color) {
      color = color || C.line;
      const g = el('g', null, this.L.mark);
      const vert = x1 === x2;
      const off = (d) => vert ? [x1 + d, y1, x2 + d, y2] : [x1, y1 + d, x2, y2 + d];
      const mk = (c, dash) => { const [a, b, cc, d] = c; el('line', { x1: a, y1: b, x2: cc, y2: d, stroke: color, 'stroke-width': 2.2, 'stroke-dasharray': dash || null }, g); };
      if (style === 'dash') mk(off(0), '14 10');
      else if (style === 'solid') mk(off(0));
      else if (style === 'double') { mk(off(-3)); mk(off(3)); }
      else if (style === 'dashsolid') { mk(off(-3), '14 10'); mk(off(3)); }
      else if (style === 'soliddash') { mk(off(-3)); mk(off(3), '14 10'); }
      else if (style === 'short') mk(off(0), '6 14');
      return g;
    }
    /* horizontal road: y top, total lanes, lane width */
    roadH(y, lanes, opt) {
      opt = opt || {}; const lw = opt.lw || 30, x1 = opt.x1 || 0, x2 = opt.x2 === undefined ? this.w : opt.x2;
      const h = lanes * lw;
      this.rect(x1, y, x2 - x1, h, opt.fill || C.asphalt, 'road');
      if (opt.walk) { this.rect(x1, y - 22, x2 - x1, 20, C.walk, 'road'); this.rect(x1, y + h + 2, x2 - x1, 20, C.walk, 'road'); }
      if (opt.edges !== false && !opt.walk) { this.laneLine(x1, y + 3, x2, y + 3, 'solid'); this.laneLine(x1, y + h - 3, x2, y + h - 3, 'solid'); }
      const half = opt.center !== undefined ? opt.center : Math.floor(lanes / 2);
      for (let i = 1; i < lanes; i++) {
        const style = i === half ? (opt.mid || 'dash') : (opt.lane || 'dash');
        if (style !== 'none') this.laneLine(x1, y + i * lw, x2, y + i * lw, style);
      }
      return { y, h, lw, lane: i => y + lw * i + lw / 2 };
    }
    roadV(x, lanes, opt) {
      opt = opt || {}; const lw = opt.lw || 30, y1 = opt.y1 || 0, y2 = opt.y2 === undefined ? this.h : opt.y2;
      const w = lanes * lw;
      this.rect(x, y1, w, y2 - y1, opt.fill || C.asphalt, 'road');
      if (opt.walk) { this.rect(x - 22, y1, 20, y2 - y1, C.walk, 'road'); this.rect(x + w + 2, y1, 20, y2 - y1, C.walk, 'road'); }
      const half = opt.center !== undefined ? opt.center : Math.floor(lanes / 2);
      for (let i = 1; i < lanes; i++) {
        const style = i === half ? (opt.mid || 'dash') : (opt.lane || 'dash');
        if (style !== 'none') this.laneLine(x + i * lw, y1, x + i * lw, y2, style);
      }
      return { x, w, lw, lane: i => x + lw * i + lw / 2 };
    }
    /* Intersection of a horizontal and a vertical two-way road centred at cx, cy.
       Right-hand traffic: eastbound = lower half, westbound = upper half, northbound = right half, southbound = left half.
       opt.arms 'nesw' (which arms exist), opt.zebra 'ns' etc. (crosswalk next to the intersection on that arm),
       opt.stop 'nesw' (stop line for the approach on that arm, placed before the crosswalk), opt.mid line style. */
    cross(cx, cy, opt) {
      opt = opt || {};
      const lw = opt.lw || 36, n = opt.lanes || 2, half = n * lw / 2;
      const arms = opt.arms || 'nesw', has = a => arms.includes(a);
      const W = this.w, Ht = this.h, sw = 20, gap = 2, walk = opt.walk !== false;
      const R = (x, y, w, h, f, l) => this.rect(x, y, w, h, f, l || 'ground');
      if (walk) {
        const top = cy - half - gap - sw, bot = cy + half + gap, lef = cx - half - gap - sw, rig = cx + half + gap;
        if (has('w')) { R(0, top, cx - half, sw, C.walk); R(0, bot, cx - half, sw, C.walk); }
        if (has('e')) { R(cx + half, top, W - cx - half, sw, C.walk); R(cx + half, bot, W - cx - half, sw, C.walk); }
        if (has('n')) { R(lef, 0, sw, cy - half, C.walk); R(rig, 0, sw, cy - half, C.walk); }
        if (has('s')) { R(lef, cy + half, sw, Ht - cy - half, C.walk); R(rig, cy + half, sw, Ht - cy - half, C.walk); }
        /* corners, and sidewalk continuing past a missing arm */
        [[lef, top], [rig, top], [lef, bot], [rig, bot]].forEach(([x, y]) => R(x, y, sw, sw, C.walk));
        if (!has('n')) R(cx - half, top, 2 * half, sw, C.walk);
        if (!has('s')) R(cx - half, bot, 2 * half, sw, C.walk);
        if (!has('w')) R(lef, cy - half, sw, 2 * half, C.walk);
        if (!has('e')) R(rig, cy - half, sw, 2 * half, C.walk);
      }
      const hF = opt.hFill || C.asphalt, vF = opt.vFill || C.asphalt;
      if (has('w') || has('e')) R(has('w') ? 0 : cx - half, cy - half, (has('e') ? W : cx + half) - (has('w') ? 0 : cx - half), 2 * half, hF, 'road');
      if (has('n') || has('s')) R(cx - half, has('n') ? 0 : cy - half, 2 * half, (has('s') ? Ht : cy + half) - (has('n') ? 0 : cy - half), vF, 'road');
      R(cx - half, cy - half, 2 * half, 2 * half, opt.boxFill || hF, 'road');
      const m = opt.mid || 'dash', zw = 16, zg = 4, zb = opt.zebra === true ? arms : (opt.zebra || ''), st = opt.stop === true ? arms : (opt.stop || '');
      const off = a => 4 + (zb.includes(a) ? zw + zg + 6 : 0);
      if (m !== 'none') {
        if (has('w')) this.laneLine(0, cy, cx - half - off('w'), cy, m);
        if (has('e')) this.laneLine(cx + half + off('e'), cy, W, cy, m);
        if (has('n')) this.laneLine(cx, 0, cx, cy - half - off('n'), m);
        if (has('s')) this.laneLine(cx, cy + half + off('s'), cx, Ht, m);
      }
      if (zb.includes('n') && has('n')) this.zebra(cx - half, cy - half - zg - zw, 2 * half, zw, false);
      if (zb.includes('s') && has('s')) this.zebra(cx - half, cy + half + zg, 2 * half, zw, false);
      if (zb.includes('w') && has('w')) this.zebra(cx - half - zg - zw, cy - half, zw, 2 * half, true);
      if (zb.includes('e') && has('e')) this.zebra(cx + half + zg, cy - half, zw, 2 * half, true);
      const stopAt = {};
      if (st.includes('w') && has('w')) { const x = cx - half - off('w'); this.line(x, cy + 2, x, cy + half - 2, { 'stroke-width': 4 }); stopAt.w = x; }
      if (st.includes('e') && has('e')) { const x = cx + half + off('e'); this.line(x, cy - half + 2, x, cy - 2, { 'stroke-width': 4 }); stopAt.e = x; }
      if (st.includes('n') && has('n')) { const y = cy - half - off('n'); this.line(cx - half + 2, y, cx - 2, y, { 'stroke-width': 4 }); stopAt.n = y; }
      if (st.includes('s') && has('s')) { const y = cy + half + off('s'); this.line(cx + 2, y, cx + half - 2, y, { 'stroke-width': 4 }); stopAt.s = y; }
      this.X = { cx, cy, half, lw, arms, walk, stopAt, off,
        lane: { e: cy + half / 2, w: cy - half / 2, n: cx + half / 2, s: cx - half / 2 } };
      return this.X;
    }
    /* road sign on the right-hand side of the approach that comes from arm a ('s' = cars driving north, etc.) */
    signAt(a, code, opt) {
      opt = opt || {}; const X = this.X; const d = opt.d || 60, side = (X.walk ? 24 : 4) + (opt.side || 16), size = opt.size || 30;
      const p = { s: [X.cx + X.half + side, X.cy + X.half + d], n: [X.cx - X.half - side, X.cy - X.half - d], w: [X.cx - X.half - d, X.cy + X.half + side], e: [X.cx + X.half + d, X.cy - X.half - side] }[a];
      return this.sign(code, p[0], p[1], size, opt.layer);
    }
    /* crosswalk: forHorizontalRoad=true draws bars along a horizontal road (stacked top to bottom) */
    zebra(x, y, w, h, forHorizontalRoad) {
      const g = el('g', null, this.L.mark);
      if (forHorizontalRoad) for (let i = 0; i < h; i += 10) el('rect', { x, y: y + i, width: w, height: 6, fill: C.line }, g);
      else for (let i = 0; i < w; i += 10) el('rect', { x: x + i, y, width: 6, height: h, fill: C.line }, g);
      return g;
    }
    house(x, y, s, color) {
      s = s || 1; const g = el('g', { transform: `translate(${x},${y}) scale(${s})` }, this.L.obj);
      el('rect', { x: -22, y: -18, width: 44, height: 36, rx: 3, fill: color || C.house[(Math.abs(x + y) | 0) % 5] }, g);
      el('path', { d: 'M-26 -16 L0 -32 L26 -16 Z', fill: C.roof }, g);
      el('rect', { x: -6, y: 2, width: 12, height: 16, fill: '#6b4a32' }, g);
      el('rect', { x: -17, y: -8, width: 8, height: 8, fill: '#cfe6f5' }, g); el('rect', { x: 9, y: -8, width: 8, height: 8, fill: '#cfe6f5' }, g);
      return g;
    }
    shop(x, y, name) {
      const g = el('g', { transform: `translate(${x},${y})` }, this.L.obj);
      el('rect', { x: -30, y: -20, width: 60, height: 40, rx: 3, fill: '#7a9cc6' }, g);
      el('rect', { x: -30, y: -20, width: 60, height: 10, fill: '#e4574d' }, g);
      const t = el('text', { x: 0, y: 8, 'text-anchor': 'middle', 'font-size': 11, fill: '#fff' }, g); t.textContent = name || 'Магазин';
      return g;
    }
    tree(x, y, r) { r = r || 12; const g = el('g', null, this.L.obj); el('circle', { cx: x + 2, cy: y + 3, r, fill: '#000', opacity: .12 }, g); el('circle', { cx: x, cy: y, r, fill: '#4f8a2b' }, g); el('circle', { cx: x - r / 3, cy: y - r / 3, r: r / 2.4, fill: '#6aa63c' }, g); return g; }
    fence(x1, y1, x2, y2) { return this.line(x1, y1, x2, y2, { stroke: '#7d7d78', 'stroke-width': 3, 'stroke-dasharray': '2 5' }, 'obj'); }
    /* car top-down, pointing right at angle 0 */
    car(opt) {
      opt = opt || {};
      const kind = opt.kind || 'car';
      const g = el('g', null, this.L.car);
      const body = el('g', null, g);
      const col = opt.color || ({ truck: '#2b7bb9', bus: '#f2b632', tractor: '#3a8f3a', bike: '#2a6', moto: '#2a6' })[kind] || '#e2463c';
      if (kind === 'car' || kind === 'police' || kind === 'ambulance' || kind === 'taxi') {
        el('rect', { x: -15, y: -8, width: 30, height: 16, rx: 4, fill: '#000', opacity: .18, transform: 'translate(2,2)' }, body);
        el('rect', { x: -15, y: -8, width: 30, height: 16, rx: 4, fill: col, stroke: '#fff', 'stroke-width': 1 }, body);
        el('rect', { x: 2, y: -6, width: 7, height: 12, rx: 2, fill: '#bfe0f3' }, body);
        el('rect', { x: -11, y: -6, width: 5, height: 12, rx: 2, fill: '#9cc5de' }, body);
        el('rect', { x: 13, y: -7, width: 2, height: 3, fill: '#fff6b0' }, body); el('rect', { x: 13, y: 4, width: 2, height: 3, fill: '#fff6b0' }, body);
        if (kind === 'police' || kind === 'ambulance') { this._beacon = true; const b = el('g', { class: 'beacon' }, body); el('rect', { x: -4, y: -6, width: 4, height: 5, fill: '#2f6fe0' }, b); el('rect', { x: -4, y: 1, width: 4, height: 5, fill: kind === 'police' ? '#e33' : '#2f6fe0' }, b); }
        if (kind === 'taxi') el('rect', { x: -5, y: -3, width: 5, height: 6, fill: '#ffd400' }, body);
      } else if (kind === 'truck') {
        el('rect', { x: -26, y: -10, width: 40, height: 20, rx: 2, fill: col || '#2b7bb9', stroke: '#fff', 'stroke-width': 1 }, body);
        el('rect', { x: 15, y: -9, width: 12, height: 18, rx: 3, fill: '#e9e3d0', stroke: '#fff', 'stroke-width': 1 }, body);
        el('rect', { x: 22, y: -7, width: 4, height: 14, rx: 1, fill: '#bfe0f3' }, body);
      } else if (kind === 'bus' || kind === 'tram' || kind === 'trolley') {
        const bc = kind === 'tram' ? '#d6453b' : (col || '#f2b632');
        el('rect', { x: -32, y: -10, width: 64, height: 20, rx: 4, fill: bc, stroke: '#fff', 'stroke-width': 1 }, body);
        el('rect', { x: 26, y: -8, width: 4, height: 16, rx: 1, fill: '#bfe0f3' }, body);
        for (let i = -26; i < 22; i += 12) el('rect', { x: i, y: -6, width: 8, height: 12, rx: 1, fill: 'rgba(255,255,255,.35)' }, body);
      } else if (kind === 'bike' || kind === 'moto') {
        el('rect', { x: -10, y: -2, width: 20, height: 4, rx: 2, fill: '#333' }, body);
        el('circle', { cx: 0, cy: 0, r: 4, fill: col || '#2a6' }, body);
      } else if (kind === 'tractor') {
        el('rect', { x: -14, y: -11, width: 28, height: 22, rx: 3, fill: col || '#3a8f3a' }, body);
        el('rect', { x: -14, y: -13, width: 12, height: 26, rx: 2, fill: '#222' }, body);
      }
      const obj = {
        g, x: 0, y: 0, a: 0,
        set(x, y, a) { this.x = x; this.y = y; if (a !== undefined) this.a = a; g.setAttribute('transform', `translate(${x},${y}) rotate(${this.a})`); return this; },
        hide(v) { g.style.display = v === false ? '' : 'none'; return this; },
        blink(side, on) {
          if (this._bl) { this._bl.remove(); this._bl = null; }
          if (!on) return this;
          const yy = side === 'left' ? -9 : 9; this._bl = el('g', { class: 'blinker' }, body);
          el('circle', { cx: 14, cy: yy, r: 3, fill: '#ffae00' }, this._bl); el('circle', { cx: -14, cy: yy, r: 3, fill: '#ffae00' }, this._bl);
          return this;
        },
        hazard(on) { if (this._hz) { this._hz.remove(); this._hz = null; } if (on) { this._hz = el('g', { class: 'blinker' }, body); [[14, -9], [14, 9], [-14, -9], [-14, 9]].forEach(p => el('circle', { cx: p[0], cy: p[1], r: 3, fill: '#ffae00' }, this._hz)); } return this; },
        lights(type) { if (this._lt) { this._lt.remove(); this._lt = null; } if (!type) return this; this._lt = el('g', null, g); g.insertBefore(this._lt, g.firstChild); const len = type === 'far' ? 150 : type === 'fog' ? 45 : type === 'drl' ? 14 : 70; const spread = type === 'far' ? 30 : type === 'fog' ? 22 : 16; const col2 = type === 'fog' ? '#fff3a0' : '#fffbe0'; el('path', { d: `M15 -6 L${15 + len} ${-6 - spread} L${15 + len} ${6 + spread} L15 6 Z`, fill: col2, opacity: type === 'drl' ? .9 : .45 }, this._lt); return this; }
      };
      obj.set(opt.x || 0, opt.y || 0, opt.a || 0);
      return obj;
    }
    person(x, y, color, layer) {
      const g = el('g', null, this.L[layer || 'car']);
      el('circle', { cx: 0, cy: 0, r: 7, fill: color || '#3d5a99', stroke: '#fff', 'stroke-width': 1.5 }, g);
      el('circle', { cx: 0, cy: 0, r: 3.5, fill: '#f0c9a0' }, g);
      const o = { g, x, y, set(x, y) { this.x = x; this.y = y; g.setAttribute('transform', `translate(${x},${y})`); return this; }, hide(v) { g.style.display = v === false ? '' : 'none'; return this; } };
      return o.set(x, y);
    }
    sign(code, x, y, size, layer) {
      const s = (size || 34) / 44;
      const g = el('g', { transform: `translate(${x},${y})` }, this.L[layer || 'top']);
      el('line', { x1: 0, y1: 0, x2: 0, y2: 26 * s + 6, stroke: '#666', 'stroke-width': 2 }, g);
      const inner = el('g', { transform: `scale(${s})` }, g);
      inner.innerHTML = window.SIGNS ? SIGNS.svg(code) : '';
      return g;
    }
    /* speed limit sign 3.24 with any number; opt.temp draws it on a portable tripod stand */
    speed(n, x, y, size, opt) {
      opt = opt || {}; const k = (size || 30) / 44;
      const g = el('g', { transform: `translate(${x},${y})` }, this.L[opt.layer || 'top']);
      if (opt.temp) { el('path', { d: `M0 0 L${-12 * k} ${34 * k} M0 0 L${12 * k} ${34 * k} M0 0 V${36 * k}`, stroke: '#444', 'stroke-width': 2.2 }, g); }
      else el('line', { x1: 0, y1: 0, x2: 0, y2: 26 * k + 6, stroke: '#666', 'stroke-width': 2 }, g);
      const inner = el('g', { transform: `scale(${k})` }, g);
      el('circle', { r: 20, fill: '#fff', stroke: '#d6302a', 'stroke-width': 5 }, inner);
      const t = el('text', { x: 0, y: 6, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: '#111', 'font-family': 'Arial, sans-serif' }, inner); t.textContent = n;
      return g;
    }
    tlight(x, y, opt) {
      opt = opt || {}; const g = el('g', { transform: `translate(${x},${y}) rotate(${opt.rot || 0})` }, this.L[opt.layer || 'top']);
      el('rect', { x: -9, y: -27, width: 18, height: 54, rx: 4, fill: '#222', stroke: '#fff', 'stroke-width': 1 }, g);
      const lamps = { red: el('circle', { cx: 0, cy: -17, r: 6, fill: '#3a1a1a' }, g), yellow: el('circle', { cx: 0, cy: 0, r: 6, fill: '#3a321a' }, g), green: el('circle', { cx: 0, cy: 17, r: 6, fill: '#1a3a22' }, g) };
      let arrow = null;
      if (opt.arrow) { el('rect', { x: 9, y: 8, width: 16, height: 18, rx: 3, fill: '#222', stroke: '#fff', 'stroke-width': 1 }, g); arrow = el('path', { d: 'M12 17 h7 m-3 -4 l4 4 l-4 4', stroke: '#1a3a22', 'stroke-width': 2.5, fill: 'none' }, g); }
      const on = { red: '#ff3b30', yellow: '#ffcc00', green: '#2fd15a' }, off = { red: '#3a1a1a', yellow: '#3a321a', green: '#1a3a22' };
      const o = {
        g, state: null,
        set(st, arrowOn) {
          this.state = st;
          for (const k in lamps) { lamps[k].setAttribute('fill', st && st.split('+').includes(k) ? on[k] : off[k]); lamps[k].classList.toggle('flash', !!(st && st.includes('flash') && st.split('+').includes(k))); }
          if (st === 'yellowflash') { lamps.yellow.setAttribute('fill', on.yellow); lamps.yellow.classList.add('flash'); }
          if (st === 'greenflash') { lamps.green.setAttribute('fill', on.green); lamps.green.classList.add('flash'); }
          if (arrow) arrow.setAttribute('stroke', arrowOn ? on.green : off.green);
          return this;
        }
      };
      return o.set(opt.state || 'red');
    }
    label(x, y, t, opt) {
      opt = opt || {};
      const g = el('g', { transform: `translate(${x},${y})` }, this.L[opt.layer || 'top']);
      const tt = el('text', { x: 0, y: 4, 'text-anchor': opt.anchor || 'middle', 'font-size': opt.size || 12, fill: opt.color || '#1d1d1f', 'font-weight': opt.bold ? 600 : 400 }, g);
      tt.textContent = t;
      requestAnimationFrame(() => { try { const b = tt.getBBox(); const r = el('rect', { x: b.x - 6, y: b.y - 3, width: b.width + 12, height: b.height + 6, rx: 5, fill: opt.bg || 'rgba(255,255,255,.92)' }, g); g.insertBefore(r, tt); } catch (e) { } });
      return g;
    }
    arrow(d, color, layer) {
      const id = this.uid + 'ar' + (color || 'x').replace('#', '');
      if (!this.defs.querySelector('#' + id)) { const m = el('marker', { id, viewBox: '0 0 10 10', refX: 6, refY: 5, markerWidth: 4, markerHeight: 4, orient: 'auto-start-reverse' }, this.defs); el('path', { d: 'M0 0 L10 5 L0 10 z', fill: color || '#fff' }, m); }
      return el('path', { d, fill: 'none', stroke: color || '#fff', 'stroke-width': 4, 'stroke-linecap': 'round', 'marker-end': `url(#${id})`, opacity: .9 }, this.L[layer || 'mark']);
    }
    route(d) { return el('path', { d, fill: 'none', stroke: 'none' }, this.L.ui); }
    /* animate. tracks: [{o: carObj, d: pathString, t0:0, t1:1, e:'io'|'lin', turn:true}] duration ms */
    play(tracks, ms, done) {
      this.stop();
      const paths = tracks.map(t => { const p = t.p || this.route(t.d); return { t, p, L: p.getTotalLength() }; });
      const start = performance.now();
      const ease = (k, e) => e === 'lin' ? k : (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
      const place = (now) => {
        let k = Math.min(1, (now - start) / ms);
        if (reduce()) k = 1;
        paths.forEach(({ t, p, L }) => {
          const a = t.t0 || 0, b = t.t1 === undefined ? 1 : t.t1;
          let q = (k - a) / (b - a); q = Math.max(0, Math.min(1, q)); q = ease(q, t.e); if (t.from) q = t.from + (1 - t.from) * q;
          const pt = p.getPointAtLength(q * L), pt2 = p.getPointAtLength(Math.min(L, q * L + 1)), pt0 = p.getPointAtLength(Math.max(0, q * L - 1));
          let ang = Math.atan2(pt2.y - pt0.y, pt2.x - pt0.x) * 180 / Math.PI;
          if (t.back) ang += 180;
          if (t.o.set.length >= 3) t.o.set(pt.x, pt.y, t.fixed !== undefined ? t.fixed : ang); else t.o.set(pt.x, pt.y);
          if (t.onAt && q >= t.onAt[0] && !t._fired) { t._fired = true; t.onAt[1](); }
        });
        if (k < 1) this._raf = requestAnimationFrame(place); else if (done) done();
      };
      this._raf = requestAnimationFrame(place);
    }
    near(d, cx, cy, r) { const p = this.route(d); const L = p.getTotalLength(); let q = 0; for (let l = 0; l <= L; l += 4) { const pt = p.getPointAtLength(l); if (Math.hypot(pt.x - cx, pt.y - cy) <= r) { q = l / L; break; } } p.remove(); return q; }
    stop() { if (this._raf) cancelAnimationFrame(this._raf); this._raf = null; }
    put(o, d, q, back) { const p = this.route(d); const L = p.getTotalLength(); const pt = p.getPointAtLength(q * L), pt2 = p.getPointAtLength(Math.min(L, q * L + 1)), pt0 = p.getPointAtLength(Math.max(0, q * L - 1)); let a = Math.atan2(pt2.y - pt0.y, pt2.x - pt0.x) * 180 / Math.PI; if (back) a += 180; if (o.set.length >= 3) o.set(pt.x, pt.y, a); else o.set(pt.x, pt.y); p.remove(); }
    buttons(list, opt) {
      const row = html('div', 'btns');
      list.forEach(([label, fn, cls]) => { const b = html('button', 'btn ' + (cls || ''), label); b.type = 'button'; b.addEventListener('click', () => { if (opt && opt.toggle) row.querySelectorAll('.btn').forEach(x => x.classList.remove('on')); if (opt && opt.toggle) b.classList.add('on'); fn(b); }); row.appendChild(b); });
      this.ctrl.appendChild(row);
      return row;
    }
    say(t, tone) { this.cap.innerHTML = ''; const s = html('span', 'tone ' + (tone || ''), ''); s.innerHTML = t; this.cap.appendChild(s); }
    slider(label, min, max, val, step, fn, unit) {
      const row = html('label', 'slider'); const lab = html('span', null, label); const inp = document.createElement('input');
      Object.assign(inp, { type: 'range', min, max, value: val, step: step || 1 }); const out = html('b', null, val + (unit || ''));
      inp.addEventListener('input', () => { out.textContent = inp.value + (unit || ''); fn(+inp.value); });
      row.append(lab, inp, out); this.ctrl.appendChild(row); fn(+val); return inp;
    }
  }
  window.Scene = Scene; window.SVGel = el; window.COL = C; window.H = html;
})();
