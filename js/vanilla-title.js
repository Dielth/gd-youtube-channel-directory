/*
 * Vanilla title: draws the text with the "fontlogo" bitmap font (GD-style Oxygene One) from
 * GDColon's font generator, with a white outline and shadow (same trick: 8 offsets + source-in).
 * It's a <canvas> next to the <h1>, only shown with html[data-theme="vanilla"] (see styles-vanilla.css).
 * If the text has letters the font doesn't have (e.g. Cyrillic), the normal <h1> stays as a fallback.
 */
(function () {
  'use strict';
  const font = window.GD_LOGO_FONT;
  const h1 = document.querySelector('header h1');
  const canvas = document.getElementById('vanillaTitle');
  if (!font || !h1 || !canvas) return;

  const SCALE = 0.26;       // text size vs the original font (198 px line height)
  const OUTLINE = 7;        // white outline width, in original font px
  const SHADOW = [14, 18];  // shadow offset, in original font px
  const SHADOW_ALPHA = 0.35;
  const MAX_WIDTH = 500;    // max title width in CSS px

  const pages = [1, 2, 3, 4].map(n => {
    const img = new Image();
    img.src = 'assets/vanilla/logo/fontlogo' + n + '.png';
    return img;
  });
  const ready = Promise.all(pages.map(img => new Promise(res => {
    if (img.complete && img.naturalWidth) res(true);
    else { img.onload = () => res(true); img.onerror = () => res(false); }
  })));

  function layout(text) {
    const glyphs = [];
    let x = 0;
    for (const ch of text) {
      const g = font.chars[ch.codePointAt(0)];
      if (!g) return null; // letter the font doesn't have
      glyphs.push({ g, x });
      x += g[6];
    }
    return { glyphs, width: x };
  }

  // Draws the title into a new canvas (backing size in device px). Returns null if the font can't draw the text.
  function build(text, scale, dpr) {
    const lay = layout(text.trim().toUpperCase());
    if (!lay) return null;
    const k = scale * dpr;
    const pad = Math.ceil((OUTLINE + 4) * k) + 2;
    const shX = Math.round(SHADOW[0] * k), shY = Math.round(SHADOW[1] * k);
    const w = Math.ceil((lay.width + 40) * k) + pad * 2 + shX;
    const h = Math.ceil(font.lineHeight * k) + pad * 2 + shY;

    // 1) text
    const base = document.createElement('canvas');
    base.width = w; base.height = h;
    const bx = base.getContext('2d');
    bx.imageSmoothingEnabled = true;
    lay.glyphs.forEach(({ g, x }) => {
      const [sx, sy, sw, sh, xo, yo, , page] = g;
      if (!sw) return;
      bx.drawImage(pages[page], sx, sy, sw, sh, pad + (x + xo) * k, pad + yo * k, sw * k, sh * k);
    });

    // 2) white outline
    const out = document.createElement('canvas');
    out.width = w; out.height = h;
    const ox = out.getContext('2d');
    const t = OUTLINE * k;
    const d = [-1, -1, 0, -1, 1, -1, -1, 0, 1, 0, -1, 1, 0, 1, 1, 1];
    for (let i = 0; i < d.length; i += 2) ox.drawImage(base, d[i] * t, d[i + 1] * t);
    ox.globalCompositeOperation = 'source-in';
    ox.fillStyle = '#fff';
    ox.fillRect(0, 0, w, h);
    ox.globalCompositeOperation = 'source-over';
    ox.drawImage(base, 0, 0);

    // 3) shadow
    const res = document.createElement('canvas');
    res.width = w; res.height = h;
    const cx = res.getContext('2d');
    cx.shadowColor = 'rgba(0,0,0,' + SHADOW_ALPHA + ')';
    cx.shadowOffsetX = shX; cx.shadowOffsetY = shY;
    cx.drawImage(out, 0, 0);
    return res;
  }

  // The plain <h1> stays hidden (CSS) until we know the bitmap can't be used, so the fallback never flashes while loading.
  function useFallback() {
    h1.removeAttribute('data-bitmap');
    h1.setAttribute('data-fallback', '1');
    canvas.hidden = true;
  }

  async function render() {
    const text = h1.textContent.trim();
    // The layout doesn't need the atlas images, so a text the font can't draw (Cyrillic) falls back right away.
    if (!text || !layout(text.toUpperCase())) return useFallback();
    const ok = await ready;
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 3));
    const res = ok ? build(text, SCALE, dpr) : null;
    if (!res) return useFallback();

    canvas.width = res.width; canvas.height = res.height;
    const cx = canvas.getContext('2d');
    cx.clearRect(0, 0, res.width, res.height);
    cx.drawImage(res, 0, 0);

    canvas.style.aspectRatio = res.width + ' / ' + res.height;
    // Long titles (Spanish) get shrunk so the header stays on one row, like in English
    const cssW = Math.min(res.width / dpr, MAX_WIDTH);
    canvas.style.width = cssW + 'px';
    canvas.style.height = (cssW * res.height / res.width) + 'px';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', text);
    canvas.hidden = false;
    h1.setAttribute('data-bitmap', '1');
    h1.removeAttribute('data-fallback');
  }

  // For the PDF: a ready-made canvas sized in CSS px (null if the text can't be drawn)
  window.VanillaTitle = {
    ready,
    make(text, scale, dpr) {
      const c = build(text, scale, dpr);
      if (!c) return null;
      c.style.width = (c.width / dpr) + 'px';
      c.style.height = (c.height / dpr) + 'px';
      return c;
    }
  };

  render();
  if (window.I18N && window.I18N.onChange) window.I18N.onChange(() => requestAnimationFrame(render));
  window.addEventListener('resize', () => { /* size is fixed in CSS px, CSS handles the rescale */ });
})();
