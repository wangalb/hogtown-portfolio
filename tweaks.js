/* tweaks.js · the decision rail.
 *
 * Every control writes into one generated <style> block of literal values, and that
 * same block is what "Copy CSS" hands you. So what you tune is exactly what you
 * paste into warm.css — there is no translation step where a decision can be lost.
 *
 * Two ideas do most of the work:
 *
 * 1. Accents are tuned by HUE, never by lightness. Each accent's oklch L and C are
 *    pinned to the values that were measured against the cream, and the deepened
 *    twin is derived at its own pinned L. Turning the pear hue dial cannot quietly
 *    put you below the contrast floor, because the dial does not touch the axis
 *    that contrast lives on.
 * 2. Nothing is trusted anyway — the panel measures real WCAG ratios off rendered
 *    pixels and shows them, so a bad combination is visible rather than assumed.
 *
 * To ship without it, delete the tweaks.css and tweaks.js tags from the page.
 */
(function () {
  'use strict';

  var KEY = 'hogtown-tweaks-v1';

  /* ── Faces ──────────────────────────────────────────────────────────────── */
  /* `gf` is the Google Fonts css2 query; null means it is already on the page.
     `note` marks the faces the project's own design detector calls saturated —
     they stay on the list because they are good faces and this is your call, but
     the list should not pretend they are undiscovered. */
  var FACES = {
    display: {
      'Instrument Serif': { stack: '"Instrument Serif", ui-serif, Georgia, serif', gf: null },
      'Newsreader':       { stack: '"Newsreader", ui-serif, Georgia, serif', gf: 'Newsreader:opsz,wght@6..72,400' },
      'Fraunces':         { stack: '"Fraunces", ui-serif, Georgia, serif', gf: 'Fraunces:opsz,wght@9..144,400;9..144,600', note: 'common' },
      'Gloock':           { stack: '"Gloock", ui-serif, Georgia, serif', gf: 'Gloock' },
      'Bricolage Grotesque': { stack: '"Bricolage Grotesque", ui-sans-serif, sans-serif', gf: 'Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700' }
    },
    body: {
      'Geist':           { stack: '"Geist", ui-sans-serif, sans-serif', gf: null, note: 'common' },
      'Instrument Sans': { stack: '"Instrument Sans", ui-sans-serif, sans-serif', gf: 'Instrument+Sans:wght@400;500;600;700' },
      'Figtree':         { stack: '"Figtree", ui-sans-serif, sans-serif', gf: 'Figtree:wght@400;500;600;700' },
      'Public Sans':     { stack: '"Public Sans", ui-sans-serif, sans-serif', gf: 'Public+Sans:wght@400;500;600;700' },
      'Archivo':         { stack: '"Archivo", ui-sans-serif, sans-serif', gf: 'Archivo:wght@400;500;600;700' }
    },
    mono: {
      'Geist Mono':    { stack: '"Geist Mono", ui-monospace, monospace', gf: null },
      'JetBrains Mono':{ stack: '"JetBrains Mono", ui-monospace, monospace', gf: 'JetBrains+Mono:wght@400;500' },
      'IBM Plex Mono': { stack: '"IBM Plex Mono", ui-monospace, monospace', gf: 'IBM+Plex+Mono:wght@400;500' },
      'Space Mono':    { stack: '"Space Mono", ui-monospace, monospace', gf: 'Space+Mono:wght@400;700' }
    }
  };

  /* The shipped design, so Reset returns to what warm.css actually holds rather
     than to the abandoned first draft. Change these together with warm.css or the
     rail will quietly disagree with the page it is attached to. */
  var DEFAULTS = {
    faceDisplay: 'Gloock',
    faceBody: 'Figtree',
    faceMono: 'Geist Mono',
    textScale: 0.86,
    displayScale: 1.07,
    lineHeight: 1.4,
    measure: 71,
    spaceScale: 0.95,
    rhythm: 1.18,
    paperL: 99,
    paperC: 30,      /* thousandths of oklch chroma, so the slider can be integral */
    inkL: 28,
    pearH: 75,
    cyanH: 212,
    coralH: 20,
    chroma: 0.67,
    radius: 1.5,
    grain: 0.2,
    shadow: 0.8,
    motion: true
  };

  var S = load();

  /* ── Colour maths ───────────────────────────────────────────────────────── */

  function ok(l, c, h) {
    return 'oklch(' + r2(l) + '% ' + r3(c) + ' ' + r1(h) + ')';
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  function r2(n) { return Math.round(n * 100) / 100; }
  function r3(n) { return Math.round(n * 1000) / 1000; }

  /* Every accent's L and C are fixed; only the hue is yours to turn. */
  function palette() {
    var P = S.paperL, C = S.paperC / 1000, I = S.inkL, K = S.chroma;
    return {
      '--color-paper':       ok(P, C, 95),
      '--color-paper-2':     ok(P - 3, C + 0.004, 95),
      '--color-paper-3':     ok(P - 6.5, C + 0.010, 92),
      '--color-void':        ok(I, 0.020, 62),
      '--color-ink':         ok(I, 0.020, 62),
      '--color-ink-soft':    ok(I + 13, 0.020, 62),
      '--color-muted':       ok(I + 20, 0.020, 66),
      /* +23, not +24. At +24 this lands on 4.44:1 against paper-3 — which is where
         the small mono labels sit — and the derivation should not be able to hand
         you a failing value in the first place. */
      '--color-faint':       ok(I + 23, 0.022, 70),
      '--color-rule':        ok(P - 11.5, C + 0.008, 92),
      '--color-rule-strong': ok(P - 20, C + 0.012, 90),
      /* A hairline may be faint; a control's only visible boundary may not.
         Pinned at 63% so it clears WCAG 1.4.11's 3:1 whatever the paper does. */
      '--color-edge':        ok(63, 0.030, 80),
      '--color-pear':        ok(85.5, 0.165 * K, S.pearH),
      '--color-pear-soft':   ok(90, 0.130 * K, S.pearH + 3),
      '--color-pear-edge':   ok(72, 0.155 * K, S.pearH - 4),
      '--color-pear-deep':   ok(50, 0.120 * K, S.pearH - 14),
      '--color-cyan':        ok(66, 0.160 * K, S.cyanH),
      '--color-cyan-deep':   ok(48, 0.145 * K, S.cyanH + 2),
      '--color-coral':       ok(65.5, 0.215 * K, S.coralH),
      '--color-coral-deep':  ok(51, 0.195 * K, S.coralH),
      '--color-mint':        ok(78, 0.150 * K, 150),
      '--color-focus':       ok(48, 0.145 * K, S.cyanH + 2)
    };
  }

  var TEXT = { xs: 0.68, sm: 0.82, base: 1, md: 1.18, lg: 1.5, xl: 2, '2xl': 3, '3xl': 4.45 };
  var SPACE = { '2xs': 0.25, xs: 0.5, sm: 0.75, md: 1, lg: 1.5, xl: 2.5, '2xl': 4, '3xl': 6.5, '4xl': 10 };

  /* ── The generated block ────────────────────────────────────────────────── */

  function css() {
    var out = [], k;
    var pal = palette();

    out.push(':root {');
    out.push('  --font-display: ' + FACES.display[S.faceDisplay].stack + ';');
    out.push('  --font-body:    ' + FACES.body[S.faceBody].stack + ';');
    out.push('  --font-mono:    ' + FACES.mono[S.faceMono].stack + ';');
    out.push('');
    for (k in TEXT) out.push('  --text-' + k + ': ' + r3(TEXT[k] * S.textScale) + 'rem;');
    out.push('');
    for (k in SPACE) {
      /* The last two steps are the section rhythm — the gap between one part of the
         argument and the next. They get their own multiplier because tightening the
         page is usually about those, not about the space inside a paragraph. */
      var extra = (k === '3xl' || k === '4xl') ? S.rhythm : 1;
      out.push('  --space-' + k + ': ' + r3(SPACE[k] * S.spaceScale * extra) + 'rem;');
    }
    out.push('');
    out.push('  --radius-sm:   ' + r3(0.3 * S.radius) + 'rem;');
    out.push('  --radius-md:   ' + r3(0.85 * S.radius) + 'rem;');
    out.push('  --radius-card: ' + r3(1.15 * S.radius) + 'rem;');
    out.push('');
    for (k in pal) out.push('  ' + k + ': ' + pal[k] + ';');
    out.push('');
    out.push('  --shadow-lift:  0 0.15rem 0.4rem oklch(45% 0.030 70 / ' + r3(0.06 * S.shadow) + '),');
    out.push('                  0 0.9rem 2.2rem oklch(45% 0.040 70 / ' + r3(0.10 * S.shadow) + ');');
    out.push('  --shadow-plate: 0 0.2rem 0.5rem oklch(45% 0.030 70 / ' + r3(0.07 * S.shadow) + '),');
    out.push('                  0 1.6rem 3.4rem oklch(45% 0.045 70 / ' + r3(0.14 * S.shadow) + ');');
    out.push('}');
    out.push('');
    /* The headlines are clamp()s in the build, not tokens, so the text-size dial
       cannot reach them. They get their own dial and their own emitted rules —
       otherwise "font size" would silently mean "font size except the big ones". */
    var D = S.displayScale;
    function clamp(a, b, c) {
      return 'clamp(' + r3(a * D) + 'rem, ' + r3(b * D) + 'vw, ' + r3(c * D) + 'rem)';
    }
    out.push('h1 { font-size: ' + clamp(2.3, 4.4, 4) + '; }');
    out.push('h2 { font-size: ' + clamp(1.6, 2.9, 2.5) + '; }');
    out.push('.feature__h { font-size: ' + clamp(2.6, 6, 5) + '; }');
    out.push('.signoff__h { font-size: ' + clamp(2.8, 7, 5.2) + '; }');
    out.push('.line { font-size: ' + clamp(1.6, 3, 2.5) + '; }');
    out.push('');
    out.push('body { line-height: ' + r2(S.lineHeight) + '; }');
    out.push('p { max-width: ' + Math.round(S.measure) + 'ch; }');
    out.push('body::before { opacity: ' + r2(S.grain) + '; }');
    if (!S.motion) {
      out.push('');
      out.push('*, *::before, *::after {');
      out.push('  animation: none !important;');
      out.push('  transition: none !important;');
      out.push('}');
    }
    return out.join('\n');
  }

  /* ── Apply ──────────────────────────────────────────────────────────────── */

  var styleEl = document.createElement('style');
  styleEl.id = 'tweaks-output';
  document.head.appendChild(styleEl);

  var loadedFaces = {};
  function ensureFace(name, kind) {
    var f = FACES[kind][name];
    if (!f || !f.gf || loadedFaces[f.gf]) return;
    loadedFaces[f.gf] = true;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + f.gf + '&display=swap';
    document.head.appendChild(l);
  }

  function apply() {
    ensureFace(S.faceDisplay, 'display');
    ensureFace(S.faceBody, 'body');
    ensureFace(S.faceMono, 'mono');
    styleEl.textContent = css();
    save();
    paintContrast();
  }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function load() {
    var s = {}, k;
    for (k in DEFAULTS) s[k] = DEFAULTS[k];
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      for (k in DEFAULTS) if (raw[k] !== undefined) s[k] = raw[k];
    } catch (e) {}
    return s;
  }

  /* ── Measured contrast ──────────────────────────────────────────────────── */
  /* getComputedStyle hands back oklch() verbatim, so string parsing is useless.
     Rasterise each colour to one pixel and read it back instead. */

  var cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  var ctx = cv.getContext('2d', { willReadFrequently: true });

  function rgb(c) {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = c;
    ctx.fillRect(0, 0, 1, 1);
    var d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]];
  }
  function lum(c) {
    var v = c.map(function (x) {
      x /= 255;
      return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  function ratio(a, b) {
    var x = lum(rgb(a)), y = lum(rgb(b));
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  var CX = [
    ['Body on paper',   '--color-ink-soft', '--color-paper', 4.5],
    ['Muted on paper',  '--color-muted',    '--color-paper', 4.5],
    ['Labels on paper', '--color-faint',    '--color-paper', 4.5],
    ['Labels on well',  '--color-faint',    '--color-paper-3', 4.5],
    ['Links on paper',  '--color-cyan-deep','--color-paper', 4.5],
    ['Live on paper',   '--color-coral-deep','--color-paper', 4.5],
    ['Ink on pear',     '--color-ink',      '--color-pear', 4.5]
  ];

  function paintContrast() {
    var pal = palette();
    CX.forEach(function (row, i) {
      var el = document.getElementById('tw-cx-' + i);
      if (!el) return;
      var v = ratio(pal[row[1]], pal[row[2]]);
      var b = el.querySelector('b');
      b.textContent = (Math.round(v * 100) / 100).toFixed(2) + ':1';
      b.setAttribute('data-pass', v >= row[3] ? 'yes' : 'no');
      var sw = el.querySelector('i');
      sw.style.background = pal[row[2]];
      sw.style.boxShadow = 'inset 0 0 0 4px ' + pal[row[1]];
    });
  }

  /* ── UI ─────────────────────────────────────────────────────────────────── */

  var FIELDS = [
    ['Type', [
      { k: 'faceDisplay', t: 'select', label: 'Display', opts: Object.keys(FACES.display), kind: 'display' },
      { k: 'faceBody',    t: 'select', label: 'Body',    opts: Object.keys(FACES.body), kind: 'body' },
      { k: 'faceMono',    t: 'select', label: 'Labels',  opts: Object.keys(FACES.mono), kind: 'mono' },
      { k: 'textScale',  t: 'range', label: 'Text size',  min: 0.86, max: 1.20, step: 0.01, fmt: function (v) { return Math.round(v * 100) + '%'; } },
      /* Capped at 115%: the sign-off is the largest type on the page at 5.2rem, and
         1.15 puts it at 5.98rem — just inside DESIGN.md's 6rem display ceiling. The
         tool enforces the system's own rule rather than letting you walk past it. */
      { k: 'displayScale', t: 'range', label: 'Headline size', min: 0.75, max: 1.15, step: 0.01, fmt: function (v) { return Math.round(v * 100) + '%'; } },
      { k: 'lineHeight', t: 'range', label: 'Line height',min: 1.35, max: 1.85, step: 0.01, fmt: r2 },
      { k: 'measure',    t: 'range', label: 'Measure',    min: 48, max: 82, step: 1, fmt: function (v) { return v + 'ch'; } }
    ]],
    ['Space', [
      { k: 'spaceScale', t: 'range', label: 'Spacing',        min: 0.75, max: 1.35, step: 0.01, fmt: function (v) { return Math.round(v * 100) + '%'; } },
      { k: 'rhythm',     t: 'range', label: 'Section rhythm', min: 0.6,  max: 1.5,  step: 0.01, fmt: function (v) { return Math.round(v * 100) + '%'; } }
    ]],
    ['Colour', [
      { k: 'paperL', t: 'range', label: 'Paper light', min: 86, max: 99,  step: 0.5, fmt: function (v) { return v + '%'; } },
      { k: 'paperC', t: 'range', label: 'Paper warmth',min: 0,  max: 30,  step: 1,   fmt: function (v) { return '.' + String(v).padStart(3, '0'); } },
      { k: 'inkL',   t: 'range', label: 'Ink light',   min: 16, max: 36,  step: 0.5, fmt: function (v) { return v + '%'; } },
      { k: 'pearH',  t: 'range', label: 'Pear hue',    min: 55, max: 135, step: 1,   fmt: deg },
      { k: 'cyanH',  t: 'range', label: 'Cyan hue',    min: 195,max: 285, step: 1,   fmt: deg },
      { k: 'coralH', t: 'range', label: 'Coral hue',   min: 0,  max: 60,  step: 1,   fmt: deg },
      { k: 'chroma', t: 'range', label: 'Accent punch',min: 0.4, max: 1.25, step: 0.01, fmt: function (v) { return Math.round(v * 100) + '%'; } }
    ]],
    ['Material', [
      { k: 'radius', t: 'range', label: 'Corners', min: 0, max: 2.2, step: 0.05, fmt: function (v) { return Math.round(v * 100) + '%'; } },
      { k: 'grain',  t: 'range', label: 'Wall grain', min: 0, max: 1, step: 0.02, fmt: function (v) { return Math.round(v * 100) + '%'; } },
      { k: 'shadow', t: 'range', label: 'Shadow depth', min: 0, max: 2, step: 0.05, fmt: function (v) { return Math.round(v * 100) + '%'; } },
      { k: 'motion', t: 'check', label: 'Motion on' }
    ]]
  ];

  function deg(v) { return v + '°'; }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  var root = el('div', 'tw');
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', 'Design tweaks');

  var toggle = el('button', 'tw__toggle', 'Tweaks');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  root.appendChild(toggle);

  var panel = el('div', 'tw__panel');
  var head = el('div', 'tw__head');
  head.appendChild(el('h2', null, 'Tweaks'));
  head.appendChild(el('p', null, 'live · saved locally'));
  panel.appendChild(head);

  var body = el('div', 'tw__body');

  FIELDS.forEach(function (grp) {
    var g = el('div', 'tw__group');
    g.appendChild(el('h3', null, grp[0]));
    grp[1].forEach(function (f) {
      var row = el('div', 'tw__row');

      if (f.t === 'check') {
        var lab = el('label', 'tw__check');
        var box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = !!S[f.k];
        box.addEventListener('change', function () { S[f.k] = box.checked; apply(); });
        lab.appendChild(box);
        lab.appendChild(document.createTextNode(f.label));
        row.appendChild(lab);
        g.appendChild(row);
        return;
      }

      var id = 'tw-' + f.k;
      var label = el('label');
      label.htmlFor = id;
      label.appendChild(document.createTextNode(f.label));
      var out = document.createElement('output');
      label.appendChild(out);
      row.appendChild(label);

      var input;
      if (f.t === 'select') {
        input = document.createElement('select');
        f.opts.forEach(function (o) {
          var op = document.createElement('option');
          op.value = o;
          var note = FACES[f.kind][o].note;
          op.textContent = note ? o + ' · ' + note : o;
          input.appendChild(op);
        });
        input.value = S[f.k];
        out.textContent = '';
        input.addEventListener('change', function () { S[f.k] = input.value; apply(); });
      } else {
        input = document.createElement('input');
        input.type = 'range';
        input.min = f.min; input.max = f.max; input.step = f.step;
        input.value = S[f.k];
        out.textContent = f.fmt(+S[f.k]);
        input.addEventListener('input', function () {
          S[f.k] = +input.value;
          out.textContent = f.fmt(+input.value);
          apply();
        });
      }
      input.id = id;
      row.appendChild(input);
      g.appendChild(row);
    });
    body.appendChild(g);
  });

  /* Contrast readout */
  var cg = el('div', 'tw__group');
  cg.appendChild(el('h3', null, 'Measured contrast'));
  var cx = el('div', 'tw__cx');
  CX.forEach(function (row, i) {
    var d = el('div');
    d.id = 'tw-cx-' + i;
    d.appendChild(el('i'));
    d.appendChild(document.createTextNode(row[0]));
    d.appendChild(el('b', null, '—'));
    cx.appendChild(d);
  });
  cg.appendChild(cx);
  body.appendChild(cg);

  panel.appendChild(body);

  var foot = el('div', 'tw__foot');
  var reset = el('button', null, 'Reset');
  reset.type = 'button';
  var copy = el('button', 'is-primary', 'Copy CSS');
  copy.type = 'button';
  foot.appendChild(reset);
  foot.appendChild(copy);
  panel.appendChild(foot);
  root.appendChild(panel);

  reset.addEventListener('click', function () {
    for (var k in DEFAULTS) S[k] = DEFAULTS[k];
    /* Rebuild control values in place rather than re-rendering the panel. */
    FIELDS.forEach(function (grp) {
      grp[1].forEach(function (f) {
        var input = document.getElementById('tw-' + f.k);
        if (f.t === 'check') return;
        if (!input) return;
        input.value = S[f.k];
        var o = input.parentNode.querySelector('output');
        if (o && f.fmt) o.textContent = f.fmt(+S[f.k]);
      });
    });
    var m = panel.querySelector('.tw__check input');
    if (m) m.checked = S.motion;
    apply();
  });

  copy.addEventListener('click', function () {
    var text = '/* Generated by tweaks.js — paste over the matching block in warm.css */\n' + css();
    var done = function () {
      copy.textContent = 'Copied';
      setTimeout(function () { copy.textContent = 'Copy CSS'; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;top:-1000px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { copy.textContent = 'Press ⌘C'; }
      setTimeout(function () { ta.remove(); }, 0);
    }
  });

  function setOpen(open) {
    root.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Tweaks';
  }
  toggle.addEventListener('click', function () { setOpen(!root.classList.contains('is-open')); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('is-open')) setOpen(false);
  });

  /* The review console lives one frame up and cannot reach in to click the handle,
     so it asks. Only same-origin messages are honoured. */
  addEventListener('message', function (e) {
    if (e.origin !== location.origin && e.origin !== 'null') return;
    if (e.data && e.data.type === 'tweaks:toggle') setOpen(!root.classList.contains('is-open'));
  });

  document.body.appendChild(root);
  apply();
})();
