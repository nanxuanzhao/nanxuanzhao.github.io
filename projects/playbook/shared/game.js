/* Shared game core: keyboard input, walking along paths, close-up panel, hints, touch pad. No mouse. */
(function () {
  const P = window.PAPERS, byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const ZONES = { see: 'See', design: 'Design', vectors: 'Vectors', pixels: 'Pixels', motion: 'Motion', space: 'Space' };
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- input ---------- */
  const keys = new Set(); const handlers = { action: [], back: [] }; let actionHeld = false;
  const DIRS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  const keyOf = (e) => (e.key.length === 1 ? e.key.toLowerCase() : e.key);
  addEventListener('keydown', (e) => {
    const k = keyOf(e); if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (DIRS[k]) { keys.add(k); e.preventDefault(); }
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (!e.repeat) { actionHeld = true; handlers.action.forEach((f) => f()); } }
    else if (k === 'Escape' || k === 'Backspace') { e.preventDefault(); handlers.back.forEach((f) => f()); }
  });
  addEventListener('keyup', (e) => { const k = keyOf(e); keys.delete(k); if (k === 'Enter' || k === ' ') actionHeld = false; });
  addEventListener('blur', () => { keys.clear(); actionHeld = false; });
  const pad = { x: 0, y: 0 };
  function dir() { let x = pad.x, y = pad.y; keys.forEach((k) => { x += DIRS[k][0]; y += DIRS[k][1]; }); const l = Math.hypot(x, y); return l ? [x / l, y / l] : [0, 0]; }
  const Input = { dir, on: (ev, f) => handlers[ev].push(f), held: () => actionHeld };

  // on touch screens only: a small on-screen pad that feeds the same input
  function touchPad() {
    if (!matchMedia('(pointer: coarse)').matches) return;
    const p = el('div', 'pad', '<i data-d="0,-1" class="u"></i><i data-d="-1,0" class="l"></i><i data-d="1,0" class="r"></i><i data-d="0,1" class="d"></i>');
    const a = el('button', 'pad-a', 'A'), b = el('button', 'pad-b', 'B'); document.body.append(p, a, b);
    const set = (e) => { const t = e.touches[0], r = p.getBoundingClientRect(); if (!t) { pad.x = pad.y = 0; return; } const x = t.clientX - r.left - r.width / 2, y = t.clientY - r.top - r.height / 2; if (Math.hypot(x, y) < 10) { pad.x = pad.y = 0; return; } if (Math.abs(x) > Math.abs(y)) { pad.x = Math.sign(x); pad.y = 0; } else { pad.y = Math.sign(y); pad.x = 0; } };
    ['touchstart', 'touchmove'].forEach((t) => p.addEventListener(t, (e) => { e.preventDefault(); set(e); }, { passive: false }));
    ['touchend', 'touchcancel'].forEach((t) => p.addEventListener(t, (e) => { e.preventDefault(); pad.x = pad.y = 0; }, { passive: false }));
    a.addEventListener('touchstart', (e) => { e.preventDefault(); actionHeld = true; handlers.action.forEach((f) => f()); }, { passive: false });
    a.addEventListener('touchend', (e) => { e.preventDefault(); actionHeld = false; }, { passive: false });
    b.addEventListener('touchstart', (e) => { e.preventDefault(); handlers.back.forEach((f) => f()); }, { passive: false });
  }

  /* ---------- walking along a graph of paths ---------- */
  class Walker {
    constructor(nodes, edges, start) { this.nodes = nodes; this.edges = edges.map((e) => ({ a: e[0], b: e[1], lock: e[2] || null })); this.locks = new Set(); this.node = start; this.edge = null; this.t = 0; this.heading = 0; this.pos = [...nodes[start]]; this.face = 1; this.onNode = null; this.follow = true; }
    unlock(k) { this.locks.add(k); }
    open(e) { return !e.lock || this.locks.has(e.lock); }
    place(node) { this.node = node; this.edge = null; this.pos = [...this.nodes[node]]; }
    vec(e) { const A = this.nodes[e.a], B = this.nodes[e.b], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l, l]; }
    step(d, dist) {
      if (!d[0] && !d[1]) return false; let moved = false, guard = 0, from = null;
      while (dist > 0.01 && guard++ < 6) {
        if (this.edge == null) {
          const inc = this.edges.filter((e) => this.open(e) && (e.a === this.node || e.b === this.node));
          let best = null, bs = -2;
          for (const e of inc) { const [ux, uy] = this.vec(e), sg = e.a === this.node ? 1 : -1, s = (d[0] * ux + d[1] * uy) * sg; if (e === from) continue; if (s > bs) { bs = s; best = [e, sg]; } }
          const corridor = this.follow && from && inc.length === 2;
          if (!best || bs < (corridor ? -0.45 : 0.35)) break;
          this.edge = best[0]; this.t = best[1] === 1 ? 0 : 1; this.heading = best[1]; this.node = null;
        }
        const e = this.edge, [ux, uy, len] = this.vec(e), s = d[0] * ux + d[1] * uy;
        if (s > 0.3) this.heading = 1; else if (s < -0.3) this.heading = -1;
        else {
          // sideways input: if a junction is right here and a path leaves it that way, step onto it
          let snapped = false;
          for (const nd of [e.a, e.b]) { const Q = this.nodes[nd]; if (Math.hypot(Q[0] - this.pos[0], Q[1] - this.pos[1]) > 40) continue;
            if (this.edges.some((x) => x !== e && this.open(x) && (x.a === nd || x.b === nd) && (d[0] * this.vec(x)[0] + d[1] * this.vec(x)[1]) * (x.a === nd ? 1 : -1) > 0.6)) { this.place(nd); snapped = true; break; } }
          if (snapped) { from = null; continue; }
          if (!this.follow) break;
        }
        const rem = (this.heading === 1 ? 1 - this.t : this.t) * len;
        if (Math.abs(ux * this.heading) > 0.2) this.face = Math.sign(ux * this.heading);
        if (dist >= rem) { dist -= rem; this.node = this.heading === 1 ? e.b : e.a; this.edge = null; from = e; this.pos = [...this.nodes[this.node]]; moved = true; if (this.onNode && this.onNode(this.node) === false) break; }
        else { this.t += (this.heading * dist) / len; dist = 0; const A = this.nodes[e.a]; this.pos = [A[0] + ux * len * this.t, A[1] + uy * len * this.t]; moved = true; }
      }
      return moved;
    }
  }

  const touch = matchMedia('(pointer: coarse)').matches;
  /* ---------- close-up panel (Enter on an exhibit) ---------- */
  let panel = null, panelOpen = false, onPanelClose = null;
  function ensurePanel() { if (panel) return; panel = el('div', 'closeup'); panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-live', 'polite'); document.body.appendChild(panel);
    /* touch screens: a real Close button at the bottom of every card, and a tap on the dimmed surround closes it too (both go through the same "back" as Esc / B) */
    panel.addEventListener('click', (e) => { if (!panelOpen) return; const t = e.target; if (t === panel || (t.closest && t.closest('.cu-close'))) { e.preventDefault(); handlers.back.forEach((f) => f()); return; }
      if (!matchMedia('(pointer: coarse)').matches || (t.closest && t.closest('a'))) return;
      /* the A / B buttons are hidden while a card is open, so its key hints are tappable instead: a tap on a hint does what its key does */
      let n = t, k = null; for (let i = 0; i < 4 && n && n !== panel && !k; i++, n = n.parentElement) k = n.tagName === 'KBD' ? n : n.querySelector(':scope > kbd'); if (!k) return;
      const key = k.textContent.trim(); e.preventDefault();
      if (key === 'A') handlers.action.forEach((f) => f()); else if (key === 'B') handlers.back.forEach((f) => f()); else if (ARROW[key]) press(ARROW[key]); else if (key.length === 1) dispatchEvent(new KeyboardEvent('keydown', { key: key.toLowerCase(), bubbles: true })); });
    /* cards with pages (the album): a sideways swipe turns the page, the same as the left / right keys */
    let sw = null; panel.addEventListener('touchstart', (e) => { const t = e.touches[0]; sw = t ? [t.clientX, t.clientY] : null; }, { passive: true });
    panel.addEventListener('touchend', (e) => { const t = e.changedTouches[0]; if (!sw || !t || !panelOpen) return; const dx = t.clientX - sw[0], dy = t.clientY - sw[1]; sw = null; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.8) press(dx < 0 ? 'ArrowRight' : 'ArrowLeft'); }, { passive: true }); }
  const ARROW = { '\u2190': 'ArrowLeft', '\u2192': 'ArrowRight', '\u2191': 'ArrowUp', '\u2193': 'ArrowDown' }, press = (key) => { dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true })); };
  const closeBtn = () => (matchMedia('(pointer: coarse)').matches ? '<button type="button" class="cu-close" aria-label="Close">\u2715</button>' : '');
  function showPaper(id, extraHTML = '', onClose) {
    const p = byId[id]; ensurePanel(); const link = p.links[0];
    panel.innerHTML = `<div class="cu-card"><div class="cu-img"><img src="shared/${p.anim ? 'anim' : 'teasers'}/${p.id}.webp" alt=""></div><div class="cu-text"><span class="cu-zone z-${p.zone}">${ZONES[p.zone]}${p.sub ? ' · ' + esc(p.sub) : ''}</span>` +
      `<h1>${esc(p.title)}</h1><p class="cu-au">${p.authors}</p><p class="cu-vn">${esc(p.venue)}</p>${extraHTML}` +
      (touch ? `<p class="cu-keys cu-links">${p.links.length ? p.links.map((l) => `<a class="bd-link" href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])} \u2197</a>`).join('') : 'No project page yet'}</p>` : `<p class="cu-keys">${link ? `<kbd>Enter</kbd> open ${esc(link[0].toLowerCase())} page` : 'No project page yet'}<span><kbd>Esc</kbd> step back</span></p>`) + `</div></div>${closeBtn()}`;
    panel.innerHTML = keys4(panel.innerHTML); panel.dataset.link = link ? link[1] : ''; open(onClose);
  }
  function showBoard(html, onClose) { ensurePanel(); panel.innerHTML = `<div class="cu-card board">${html}${touch ? '' : '<p class="cu-keys"><span><kbd>Esc</kbd> step back</span></p>'}</div>${closeBtn()}`; panel.innerHTML = keys4(panel.innerHTML); panel.dataset.link = ''; open(onClose); }
  function open(onClose) { panel.hidden = false; panelOpen = true; document.body.classList.add('panel-open'); onPanelClose = onClose || null; requestAnimationFrame(() => panel.classList.add('on')); }
  function closePanel() { if (!panelOpen) return; panelOpen = false; document.body.classList.remove('panel-open'); panel.classList.remove('on'); setTimeout(() => { if (!panelOpen) panel.hidden = true; }, 220); onPanelClose && onPanelClose(); }
  Input.on('back', closePanel);
  addEventListener('keydown', (e) => { if (!panelOpen || !panel || e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return; const a = panel.querySelector('a[data-key="' + e.key.toLowerCase() + '"]'); if (a) { e.preventDefault(); window.open(a.href, '_blank', 'noopener'); } });
  const Panel = { showPaper, showBoard, close: closePanel, isOpen: () => panelOpen, activate() { if (panel.dataset.link) window.open(panel.dataset.link, '_blank', 'noopener'); } };

  /* ---------- hints ---------- */
  const keys4 = (h) => (touch ? h.replace(/Hold Enter/g, 'Hold A').replace(/>Enter</g, '>A<').replace(/>Esc</g, '>B<').replace(/← ↑ ↓ →/g, 'pad') : h);
  const keyName = (k) => (touch ? k.replace('Enter', 'A') : k);
  let hud;
  function hint(html) { html = keys4(html); if (!hud) { hud = el('div', 'hud'); document.body.appendChild(hud); } if (hud.dataset.h === html) return; hud.dataset.h = html; hud.innerHTML = html; }

  const CHERRY = `<div class="bd-head"><img src="shared/cherry.webp" alt="Portrait"><div><h1>Cherry Zhao</h1><p>Member of Technical Staff at Runway</p></div></div>` +
    `<p>Before Runway I was a Senior/Staff Research Scientist at Adobe Research, and before that an Assistant Professor in Computer Science at the University of Bath.</p>` +
    `<p>At Runway, we are building foundational world models and creative AI tools that make expressive media creation accessible to everyone. At Adobe, I initiated and led the instruction-based image editing research, which has been adopted in Adobe products such as Photoshop and Firefly.</p>` +
    `<p>My research lies in computer graphics, computer vision and machine learning, and human-computer interaction. I am interested in using data wisely for content creation, with multi-modal control for customizing pixels, vectors and 3D shapes in a unified system.</p>` +
    `<p class="bd-small">Selected service: SIGGRAPH Asia 2026 and 2023 Paper Committee · CVPR 2026 (Lead) Area Chair · PG 2026 Poster Chair · 3DV 2026 Area Chair · SIGGRAPH 2025 and 2024 Paper Committee · CG&amp;A Associate Editor</p>` +
    `<p class="bd-small">Open for research discussion and remote collaboration: cherryzhao2026 [at] gmail [dot] com</p>` +
    `<p class="bd-small"><a class="bd-link" data-key="x" href="https://x.com/whimsy_cz" target="_blank" rel="noopener"><kbd>X</kbd> X / Twitter: @whimsy_cz</a></p>`;

  window.Game = { keyName, P, byId, ZONES, $, el, esc, Input, Walker, Panel, hint, touchPad, CHERRY, reduce: matchMedia('(prefers-reduced-motion: reduce)').matches };
})();
