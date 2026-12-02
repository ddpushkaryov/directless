/**
 * Shared PCB micro-circuit layer — same visual language as the splash screen.
 * Mounts a full-size SVG (traces, vias, IC chips, pads, data particles)
 * into any container. Used by the homepage and the About screen.
 */
const NS = 'http://www.w3.org/2000/svg';

function el(parent, tag, attrs) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  parent.appendChild(e);
  return e;
}

const toPath = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');

function via(layer, x, y, r, delay) {
  const g = el(layer, 'g', { opacity: 0 });
  el(g, 'circle', { cx: x, cy: y, r: r + 3.5, fill: 'none', stroke: '#2563EB', 'stroke-width': 1 });
  el(g, 'circle', { cx: x, cy: y, r, fill: '#0b1220', stroke: '#60a5fa', 'stroke-width': 1.6 });
  el(g, 'circle', { cx: x, cy: y, r: r * 0.42, fill: '#22d3ee' });
  el(g, 'animate', { attributeName: 'opacity', from: 0, to: 1, dur: '0.6s', begin: delay + 's', fill: 'freeze' });
}

function trace(layer, pts, delay, w) {
  const d = toPath(pts);
  const p = el(layer, 'path', { d, fill: 'none', stroke: 'url(#pcb-trace-grad)', 'stroke-width': w || 2.2,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1,
    'stroke-dasharray': 1, 'stroke-dashoffset': 1 });
  el(p, 'animate', { attributeName: 'stroke-dashoffset', from: 1, to: 0, dur: '1.4s', begin: delay + 's', fill: 'freeze', calcMode: 'spline', keySplines: '0.4 0 0.2 1' });
  via(layer, pts[0][0], pts[0][1], 4, delay);
  via(layer, pts[pts.length - 1][0], pts[pts.length - 1][1], 4.5, delay + 0.9);
  return d;
}

function chip(layer, x, y, w, h, delay) {
  const g = el(layer, 'g', { opacity: 0 });
  const pins = 5;
  for (let i = 0; i < pins; i++) {
    const px = x + (i + 0.5) * (w / pins);
    el(g, 'rect', { x: px - 2, y: y - 7, width: 4, height: 7, rx: 1, fill: '#3b5b8f' });
    el(g, 'rect', { x: px - 2, y: y + h, width: 4, height: 7, rx: 1, fill: '#3b5b8f' });
  }
  el(g, 'rect', { x, y, width: w, height: h, rx: 6, fill: 'url(#pcb-chip-grad)', stroke: '#2f4d80', 'stroke-width': 1.2 });
  el(g, 'circle', { cx: x + 12, cy: y + 12, r: 3, fill: '#22d3ee' });
  el(g, 'animate', { attributeName: 'opacity', from: 0, to: 1, dur: '0.7s', begin: delay + 's', fill: 'freeze' });
}

function pad(layer, x, y, delay) {
  const r = el(layer, 'rect', { x: x - 5, y: y - 5, width: 10, height: 10, rx: 2.5, fill: 'none', stroke: '#2563EB', 'stroke-width': 1.4, opacity: 0 });
  el(r, 'animate', { attributeName: 'opacity', from: 0, to: 0.7, dur: '0.6s', begin: delay + 's', fill: 'freeze' });
}

function particle(layer, d, delay, dur, color) {
  const c = el(layer, 'circle', { r: 3, fill: color || '#7dd3fc', opacity: 0 });
  el(c, 'animateMotion', { dur: dur + 's', begin: delay + 's', repeatCount: 'indefinite', path: d });
  el(c, 'animate', { attributeName: 'opacity', values: '0;1;1;0', dur: dur + 's', begin: delay + 's', repeatCount: 'indefinite' });
}

/**
 * Mount the PCB layer into `container` (must be position:relative/absolute).
 * `uid` disambiguates gradient ids when several layers coexist on a page.
 */
export function mountPCB(container, uid = 'h') {
  const svg = el(container, 'svg', {
    class: 'pcb-layer',
    viewBox: '0 0 1440 900',
    preserveAspectRatio: 'xMidYMid slice',
    'aria-hidden': 'true'
  });

  const defs = el(svg, 'defs', {});
  const lg = el(defs, 'linearGradient', { id: 'pcb-trace-grad-' + uid, x1: 0, y1: 0, x2: 1, y2: 1 });
  el(lg, 'stop', { offset: 0, 'stop-color': '#22d3ee' });
  el(lg, 'stop', { offset: 1, 'stop-color': '#2563EB' });
  const rg = el(defs, 'radialGradient', { id: 'pcb-chip-grad-' + uid, cx: '50%', cy: '35%', r: '75%' });
  el(rg, 'stop', { offset: 0, 'stop-color': '#16233f' });
  el(rg, 'stop', { offset: 1, 'stop-color': '#0a1122' });
  // Patch url() refs to the uid-scoped gradients
  svg.querySelectorAll('[stroke^="url(#pcb-trace-grad)"], [fill^="url(#pcb-chip-grad)"]').forEach(() => {});

  const layer = el(svg, 'g', {});
  // Re-bind gradient ids (created before layer existed)
  const fix = (node, from, to) => {
    if (node.getAttribute('stroke') === from) node.setAttribute('stroke', to);
    if (node.getAttribute('fill') === from) node.setAttribute('fill', to);
  };
  const T_TRACE = 'url(#pcb-trace-grad)';
  const T_CHIP = 'url(#pcb-chip-grad)';
  const U_TRACE = 'url(#pcb-trace-grad-' + uid + ')';
  const U_CHIP = 'url(#pcb-chip-grad-' + uid + ')';

  function via2(x, y, r, delay) { via(layer, x, y, r, delay); }
  function trace2(pts, delay, w) {
    const d = trace(layer, pts, delay, w);
    layer.querySelectorAll('path').forEach(p => fix(p, T_TRACE, U_TRACE));
    return d;
  }
  function chip2(x, y, w, h, delay) {
    chip(layer, x, y, w, h, delay);
    layer.querySelectorAll('rect').forEach(p => fix(p, T_CHIP, U_CHIP));
  }

  // ── Left cluster (fills the empty left margin) ───────────
  const L = [
    [[0, 220], [120, 220], [168, 268], [268, 268]],
    [[0, 340], [90, 340], [138, 388], [268, 388]],
    [[0, 620], [140, 620], [188, 668], [300, 668]],
    [[60, 900], [60, 780], [108, 732], [220, 732]],
    [[0, 120], [80, 120], [128, 72], [240, 72]],
  ];
  L.forEach((t, i) => { const d = trace2(t, 0.2 + i * 0.18, i % 2 ? 2.6 : 2); if (i < 3) particle(layer, d, 1.6 + i * 0.4, 3.2 + i * 0.4, i % 2 ? '#22d3ee' : '#7dd3fc'); });
  chip2(150, 460, 84, 58, 0.6);
  chip2(40, 40, 70, 48, 0.75);
  [[300, 220], [300, 340], [340, 620], [260, 120], [120, 820]].forEach((p, i) => pad(layer, p[0], p[1], 1 + i * 0.1));

  // ── Right cluster (fills the empty right margin) ─────────
  const R = [
    [[1440, 260], [1320, 260], [1272, 308], [1172, 308]],
    [[1440, 380], [1350, 380], [1302, 428], [1172, 428]],
    [[1440, 640], [1300, 640], [1252, 688], [1140, 688]],
    [[1380, 0], [1380, 110], [1332, 158], [1220, 158]],
    [[1440, 140], [1360, 140], [1312, 92], [1200, 92]],
  ];
  R.forEach((t, i) => { const d = trace2(t, 0.3 + i * 0.18, i % 2 ? 2.6 : 2); if (i < 3) particle(layer, d, 1.8 + i * 0.4, 3.4 + i * 0.4, i % 2 ? '#7dd3fc' : '#22d3ee'); });
  chip2(1210, 500, 84, 58, 0.7);
  chip2(1330, 760, 70, 48, 0.85);
  [[1140, 260], [1140, 380], [1100, 640], [1180, 140], [1320, 860]].forEach((p, i) => pad(layer, p[0], p[1], 1.1 + i * 0.1));

  // ── Top & bottom accents ─────────────────────────────────
  const TB = [
    [[520, 0], [520, 60], [568, 108], [680, 108]],
    [[920, 0], [920, 50], [872, 98], [760, 98]],
    [[620, 900], [620, 840], [668, 792], [780, 792]],
    [[860, 900], [860, 850], [812, 802], [700, 802]],
  ];
  TB.forEach((t, i) => trace2(t, 0.5 + i * 0.15, 2));
  [[700, 60], [740, 140], [740, 840], [700, 860]].forEach((p, i) => pad(layer, p[0], p[1], 1.2 + i * 0.1));

  return svg;
}
