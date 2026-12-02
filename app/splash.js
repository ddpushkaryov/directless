/**
 * Directless — Splash Screen v9
 * Brand "D" logo + detailed PCB micro-circuit board (traces, vias, IC chips, pads, data particles)
 */
export function playSplash(onComplete) {
  return new Promise((resolve) => {
    const old = document.getElementById('splash-screen-v9');
    if (old) old.remove();

    const splash = document.createElement('div');
    splash.id = 'splash-screen-v9';
    splash.innerHTML = `
      <button class="splash-skip-btn" aria-label="Skip intro">SKIP</button>
      <div class="splash-bg"></div>
      <div class="splash-grid"></div>
      <div class="ambient-glow"></div>

      <svg class="pcb" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <filter id="pcb-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="1.6" result="b1"/>
            <feGaussianBlur stdDeviation="6" result="b2"/>
            <feGaussianBlur stdDeviation="13" result="b3"/>
            <feMerge><feMergeNode in="b3"/><feMergeNode in="b2"/><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="trace-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#22d3ee"/>
            <stop offset="1" stop-color="#2563EB"/>
          </linearGradient>
          <radialGradient id="chip-grad" cx="50%" cy="35%" r="75%">
            <stop offset="0" stop-color="#16233f"/>
            <stop offset="1" stop-color="#0a1122"/>
          </radialGradient>
        </defs>
        <g id="pcb-layer"></g>
      </svg>

      <div class="logo-wrap">
        <img class="brand-logo" src="../assets/logo-d.jpg" alt="Directless"/>
        <div class="wordmark">
          <span class="wm-name">Directless</span>
          <span class="wm-tag">BUSINESS&nbsp;OS</span>
        </div>
      </div>

      <div class="progress-bar"><div class="progress-fill"></div></div>
    `;
    document.body.appendChild(splash);

    // ── Build the detailed PCB ─────────────────────────────
    const NS = 'http://www.w3.org/2000/svg';
    const layer = splash.querySelector('#pcb-layer');
    const el = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
    const toPath = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');

    // Via: ring + hole + core
    function via(x, y, r, delay) {
      const g = el('g', { opacity: 0 });
      g.appendChild(el('circle', { cx: x, cy: y, r: r + 3.5, fill: 'none', stroke: '#2563EB', 'stroke-width': 1 }));
      g.appendChild(el('circle', { cx: x, cy: y, r, fill: '#0b1220', stroke: '#60a5fa', 'stroke-width': 1.6 }));
      g.appendChild(el('circle', { cx: x, cy: y, r: r * 0.42, fill: '#22d3ee' }));
      g.appendChild(el('animate', { attributeName: 'opacity', from: 0, to: 1, dur: '0.45s', begin: delay + 's', fill: 'freeze' }));
      layer.appendChild(g);
    }

    // Trace: glowing line that "draws" itself, with a via at each end
    function trace(pts, delay, w) {
      const d = toPath(pts);
      const p = el('path', { d, fill: 'none', stroke: 'url(#trace-grad)', 'stroke-width': w || 2.4,
        'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1,
        'stroke-dasharray': 1, 'stroke-dashoffset': 1, filter: 'url(#pcb-glow)' });
      p.appendChild(el('animate', { attributeName: 'stroke-dashoffset', from: 1, to: 0, dur: '0.9s', begin: delay + 's', fill: 'freeze', calcMode: 'spline', keySplines: '0.4 0 0.2 1' }));
      layer.appendChild(p);
      via(pts[0][0], pts[0][1], 4, delay);
      via(pts[pts.length - 1][0], pts[pts.length - 1][1], 4.5, delay + 0.7);
      return d;
    }

    // IC chip: body + pins on two sides + corner dot
    function chip(x, y, w, h, delay) {
      const g = el('g', { opacity: 0 });
      const pins = 5;
      for (let i = 0; i < pins; i++) {
        const px = x + (i + 0.5) * (w / pins);
        g.appendChild(el('rect', { x: px - 2, y: y - 7, width: 4, height: 7, rx: 1, fill: '#3b5b8f' }));
        g.appendChild(el('rect', { x: px - 2, y: y + h, width: 4, height: 7, rx: 1, fill: '#3b5b8f' }));
      }
      g.appendChild(el('rect', { x, y, width: w, height: h, rx: 6, fill: 'url(#chip-grad)', stroke: '#2f4d80', 'stroke-width': 1.2 }));
      g.appendChild(el('circle', { cx: x + 12, cy: y + 12, r: 3, fill: '#22d3ee' }));
      g.appendChild(el('animate', { attributeName: 'opacity', from: 0, to: 1, dur: '0.5s', begin: delay + 's', fill: 'freeze' }));
      layer.appendChild(g);
    }

    // Solder pad: small rounded rect
    function pad(x, y, delay) {
      const r = el('rect', { x: x - 5, y: y - 5, width: 10, height: 10, rx: 2.5, fill: 'none', stroke: '#2563EB', 'stroke-width': 1.4, opacity: 0 });
      r.appendChild(el('animate', { attributeName: 'opacity', from: 0, to: 0.7, dur: '0.4s', begin: delay + 's', fill: 'freeze' }));
      layer.appendChild(r);
    }

    // Data particle travelling along a path
    function particle(d, delay, dur, color) {
      const c = el('circle', { r: 3, fill: color || '#7dd3fc', opacity: 0, filter: 'url(#pcb-glow)' });
      c.appendChild(el('animateMotion', { dur: dur + 's', begin: delay + 's', repeatCount: 'indefinite', path: d }));
      c.appendChild(el('animate', { attributeName: 'opacity', values: '0;1;1;0', dur: dur + 's', begin: delay + 's', repeatCount: 'indefinite' }));
      layer.appendChild(c);
    }

    // Radial traces around the logo (45° bends, PCB style)
    const T = [
      [[500, 165], [500, 120], [548, 72], [628, 72]],
      [[635, 300], [690, 300], [738, 252], [818, 252]],
      [[500, 435], [500, 480], [548, 528], [628, 528]],
      [[365, 300], [310, 300], [262, 348], [182, 348]],
      [[597, 203], [642, 158], [642, 108], [706, 44]],
      [[403, 203], [358, 158], [358, 108], [294, 44]],
      [[597, 397], [642, 442], [642, 492], [706, 556]],
      [[403, 397], [358, 442], [358, 492], [294, 556]],
      [[500, 165], [452, 117], [452, 74], [392, 30]],
      [[635, 300], [700, 300], [748, 348], [838, 348]],
    ];
    T.forEach((t, i) => { const d = trace(t, 0.15 + i * 0.09, i % 3 === 0 ? 2.8 : 2.2); if (i < 4) particle(d, 1.1 + i * 0.25, 2.6 + i * 0.3, i % 2 ? '#22d3ee' : '#7dd3fc'); });

    // Corner IC chips
    chip(120, 120, 74, 52, 0.5);
    chip(806, 120, 74, 52, 0.62);
    chip(120, 428, 74, 52, 0.74);
    chip(806, 428, 74, 52, 0.86);

    // Scattered solder pads
    [[250, 120], [750, 120], [250, 480], [750, 480], [500, 60], [500, 540], [150, 300], [850, 300]]
      .forEach((p, i) => pad(p[0], p[1], 0.9 + i * 0.08));

    // ── Styles ─────────────────────────────────────────────
    const style = document.createElement('style');
    style.textContent = `
      #splash-screen-v9{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;background:#050816;}
      .splash-bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%, #0b1428 0%, #050816 60%, #03050d 100%);}
      .splash-grid{position:absolute;inset:0;background-image:radial-gradient(circle at 1px 1px, rgba(37,99,235,0.12) 1px, transparent 0);background-size:44px 44px;opacity:.55;}
      .ambient-glow{position:absolute;top:20%;left:22%;right:22%;bottom:14%;background:radial-gradient(ellipse, rgba(37,99,235,0.22), transparent 70%);filter:blur(70px);opacity:0;animation:glowIn 1.4s ease-out .4s forwards;}
      @keyframes glowIn{to{opacity:1}}
      .pcb{position:absolute;width:1000px;height:600px;max-width:98vw;max-height:82vh;}
      .logo-wrap{position:relative;z-index:20;display:flex;flex-direction:column;align-items:center;gap:22px;opacity:0;transform:scale(.86) translateY(14px);filter:blur(8px);transition:all .85s cubic-bezier(.34,1.56,.64,1);}
      .logo-wrap::before{content:'';position:absolute;left:50%;top:50%;width:600px;height:600px;transform:translate(-50%,-50%);background:radial-gradient(circle, rgba(5,8,22,0.94) 0%, rgba(5,8,22,0.66) 42%, transparent 70%);z-index:-1;filter:blur(8px);pointer-events:none;}
      .logo-wrap.visible{opacity:1;transform:scale(1) translateY(0);filter:blur(0);}
      .brand-logo{width:210px;height:210px;border-radius:50%;box-shadow:0 0 0 1px rgba(96,165,250,.25),0 0 40px rgba(37,99,235,.55),0 0 90px rgba(37,99,235,.35);animation:logoFloat 4s ease-in-out 1.2s infinite;}
      @keyframes logoFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
      .wordmark{display:flex;flex-direction:column;align-items:center;gap:8px;position:relative;z-index:2;}
      .wm-name{font-family:'Outfit',system-ui,sans-serif;font-size:44px;font-weight:700;letter-spacing:-.01em;background:linear-gradient(90deg,#93c5fd,#60a5fa 45%,#2563EB);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 22px rgba(37,99,235,.7)) drop-shadow(0 2px 6px rgba(0,0,0,.9));}
      .wm-tag{font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-size:14px;font-weight:600;letter-spacing:.42em;color:#60a5fa;padding-left:.42em;text-shadow:0 0 14px rgba(37,99,235,.6),0 1px 4px rgba(0,0,0,.9);}
      .splash-skip-btn{position:absolute;top:24px;right:32px;z-index:100;padding:8px 20px;background:transparent;color:rgba(160,170,180,.7);border:1px solid rgba(160,170,180,.2);border-radius:999px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-size:13px;letter-spacing:.04em;cursor:pointer;transition:all .2s ease;}
      .splash-skip-btn:hover{color:#e4e7eb;border-color:rgba(37,99,235,.6);background:rgba(37,99,235,.1);}
      .progress-bar{position:absolute;bottom:48px;left:50%;transform:translateX(-50%);width:240px;height:3px;background:rgba(37,99,235,.15);border-radius:2px;overflow:hidden;}
      .progress-fill{height:100%;width:0;background:linear-gradient(90deg,#60a5fa,#2563EB,#22d3ee);border-radius:2px;box-shadow:0 0 12px rgba(37,99,235,.6);animation:prog 3s ease-out forwards;}
      @keyframes prog{0%{width:0}15%{width:20%}50%{width:65%}80%{width:90%}100%{width:100%}}
      #splash-screen-v9.fade-out{opacity:0;transition:opacity .5s ease-in;pointer-events:none;}
    `;
    splash.appendChild(style);

    // ── Timeline ───────────────────────────────────────────
    const logoWrap = splash.querySelector('.logo-wrap');
    const skipBtn = splash.querySelector('.splash-skip-btn');
    let cancelled = false;
    const timers = [];
    const finishSplash = () => {
      if (cancelled) return;
      cancelled = true;
      timers.forEach(clearTimeout);
      splash.classList.add('fade-out');
      setTimeout(() => { splash.remove(); if (onComplete) onComplete(); resolve(); }, 500);
    };
    const at = (ms, fn) => timers.push(setTimeout(() => { if (!cancelled) fn(); }, ms));
    at(950, () => logoWrap.classList.add('visible'));
    at(3300, finishSplash);
    skipBtn.addEventListener('click', finishSplash);
  });
}
