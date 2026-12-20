/*
 * Export of the current page: PDF (visual), CSV and JSON (real data).
 * Always starts from GDApp.getPageChannels(): the visible channels of this page,
 * with search and BLACK LIST already applied.
 */
(function () {
  'use strict';

  const t = (k, v) => window.I18N.t(k, v);
  const dropdown = document.getElementById('exportDropdown');
  const toggle = document.getElementById('exportToggle');
  const menu = document.getElementById('exportMenu');
  const pdfPanel = document.getElementById('pdfPanel');
  const slider = document.getElementById('pdfCount');
  const sliderOut = document.getElementById('pdfCountOut');
  const availableNote = document.getElementById('pdfAvailable');
  const generateBtn = document.getElementById('pdfGenerate');
  const statusEl = document.getElementById('exportStatus');

  function setStatus(msg, isError) {
    statusEl.textContent = msg || '';
    statusEl.classList.toggle('error', !!isError);
  }

  function openMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) updateAvailability();
    else pdfPanel.hidden = true;
  }

  function updateAvailability() {
    const n = window.GDApp.getPageChannels().length;
    sliderOut.textContent = slider.value;
    const requested = parseInt(slider.value, 10);
    availableNote.textContent = t('pdf_available', { n }) + (requested > n ? ' ' + t('pdf_fewer', { n }) : '');
  }

  function download(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  const pageTag = () => `page-${window.GDApp.getCurrentPage()}`;

  /* ---------- CSV ---------- */
  function csvCell(v) {
    let s = v == null ? '' : String(v);
    if (/[",\r\n;]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportCSV() {
    const rows = window.GDApp.getPageChannels();
    if (!rows.length) return setStatus(t('export_empty'), true);
    const header = t('csv_headers');
    const lines = [header.map(csvCell).join(',')];
    rows.forEach(c => {
      lines.push([c.nombreCanal, c.canalBuscado, c.suscriptores, c.origen, c.link].map(csvCell).join(','));
    });
    // UTF-8 BOM so Excel keeps accents and special characters.
    const blob = new Blob(['﻿' + lines.join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8' });
    download(blob, `gd-channels-${pageTag()}.csv`);
    setStatus(t('export_done'));
  }

  /* ---------- JSON ---------- */
  function exportJSON() {
    const rows = window.GDApp.getPageChannels();
    if (!rows.length) return setStatus(t('export_empty'), true);
    const payload = {
      exportedAt: new Date().toISOString(),
      page: window.GDApp.getCurrentPage(),
      totalPages: window.GDApp.getTotalPages(),
      blackListActive: window.BlackList.isEnabled(),
      count: rows.length,
      channels: rows.map(c => ({ ...c })) // original fields and values, untouched
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    download(blob, `gd-channels-${pageTag()}.json`);
    setStatus(t('export_done'));
  }

  /* ---------- PDF ---------- */
  const PAGE_W = 1000, PAGE_H = 1414; // A4 ratio

  function buildPdfPage(index, total, pageNum, totalPages, exported) {
    const el = document.createElement('div');
    el.className = 'pdf-page';
    const date = new Date().toLocaleDateString(window.I18N.locale());
    el.innerHTML = `
      <div class="pdf-head">
        <h1></h1>
        <div class="pdf-meta"></div>
      </div>
      <div class="pdf-grid"></div>
      <div class="pdf-foot"></div>`;
    el.querySelector('h1').textContent = t('pdf_title');
    // Vanilla: bitmap logo title (not from file://, the atlas would taint the canvas)
    if (document.documentElement.dataset.theme === 'vanilla' && location.protocol !== 'file:' && window.GD_FORCE_PLACEHOLDER !== true && window.VanillaTitle) {
      const logo = window.VanillaTitle.make(t('pdf_title'), 0.24, 2);
      if (logo) { logo.className = 'pdf-logo'; el.querySelector('h1').replaceWith(logo); }
    }
    el.querySelector('.pdf-meta').textContent = t('pdf_meta', { p: pageNum, t: totalPages, n: exported, d: date });
    el.querySelector('.pdf-foot').textContent = t('pdf_page', { i: index, n: total });
    return el;
  }

  // From file:// the browser won't let us read images into a canvas: drop the <img>
  // and draw an avatar with the channel's initial instead.
  function usePlaceholderAvatar(card) {
    const wrap = card.querySelector('.channel-avatar');
    const img = wrap.querySelector('img');
    if (img) img.remove();
    wrap.dataset.initial = (card.querySelector('.channel-name').textContent.trim()[0] || '?').toUpperCase();
  }

  // html2canvas can't clip round images or keep the avatar stacked over the card,
  // so avatars (the <img> is hidden in the capture) get drawn on the canvas afterwards.
  function drawAvatars(ctx, pageEl, scale) {
    const base = pageEl.getBoundingClientRect();
    const textColor = getComputedStyle(pageEl).color;
    pageEl.querySelectorAll('.channel-avatar').forEach(wrap => {
      const img = wrap.querySelector('img');
      const r = wrap.getBoundingClientRect();
      const ring = 3 * scale;
      const cx = (r.left - base.left + r.width / 2) * scale;
      const cy = (r.top - base.top + r.height / 2) * scale;
      const size = r.width * scale - 2 * ring;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0); // html2canvas leaves its own scale applied
      // Ring: the avatar's border color (black in Vanilla, same as the card in the other themes).
      ctx.fillStyle = getComputedStyle(wrap).borderTopColor;
      ctx.beginPath(); ctx.arc(cx, cy, r.width * scale / 2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, size / 2, 0, Math.PI * 2); ctx.clip();
      if (img && img.naturalWidth) {
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, cx - size / 2, cy - size / 2, size, size);
      } else if (wrap.dataset.initial) {
        ctx.fillStyle = textColor; ctx.globalAlpha = 0.15;
        ctx.fillRect(cx - size / 2, cy - size / 2, size, size);
        ctx.globalAlpha = 0.85; ctx.fillStyle = textColor;
        ctx.font = `${Math.round(size * 0.5)}px Neon, sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(wrap.dataset.initial, cx, cy + size * 0.03);
      }
      ctx.restore();
    });
  }

  // Splits cards into pages without cutting any: if a card overflows, it goes to the next page.
  function paginate(stage, cards, pageNum, totalPages, exported) {
    const pages = [];
    let pageEl = null, grid = null;
    const newPage = () => {
      pageEl = buildPdfPage(pages.length + 1, 0, pageNum, totalPages, exported);
      grid = pageEl.querySelector('.pdf-grid');
      stage.appendChild(pageEl);
      pages.push(pageEl);
    };
    newPage();
    cards.forEach(card => {
      grid.appendChild(card);
      const limit = PAGE_H - 60; // bottom margin kept for the footer
      if (pageEl.querySelector('.pdf-grid').getBoundingClientRect().bottom - pageEl.getBoundingClientRect().top > limit && grid.children.length > 1) {
        grid.removeChild(card);
        newPage();
        grid.appendChild(card);
      }
    });
    pages.forEach((p, i) => { p.querySelector('.pdf-foot').textContent = t('pdf_page', { i: i + 1, n: pages.length }); });
    return pages;
  }

  async function exportPDF() {
    const available = window.GDApp.getPageChannels();
    if (!available.length) return setStatus(t('export_empty'), true);
    if (!window.jspdf || !window.html2canvas) return setStatus(t('pdf_error', { e: 'libraries not loaded' }), true);

    const requested = parseInt(slider.value, 10);
    const list = available.slice(0, requested); // exactly the first N visible ones (Black List already applied)
    const isFile = location.protocol === 'file:' || window.GD_FORCE_PLACEHOLDER === true;

    generateBtn.disabled = true;
    const stage = document.createElement('div');
    stage.className = 'pdf-stage';
    document.body.appendChild(stage);

    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;

      const cards = list.map(ch => {
        const card = window.GDApp.buildCard(ch);
        if (isFile) usePlaceholderAvatar(card); // file:// blocks reading images into a canvas
        return card;
      });
      const pages = paginate(stage, cards, window.GDApp.getCurrentPage(), window.GDApp.getTotalPages(), list.length);

      // Wait for the images (avatars) before capturing.
      await Promise.all([...stage.querySelectorAll('img')].map(img =>
        img.complete ? null : new Promise(res => { img.onload = img.onerror = res; })));

      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait', compress: true });
      const PW = pdf.internal.pageSize.getWidth();
      const PH = pdf.internal.pageSize.getHeight();
      const k = PW / PAGE_W;
      pdf.setProperties({ title: t('pdf_title') });

      for (let i = 0; i < pages.length; i++) {
        setStatus(t('pdf_progress', { i: i + 1, n: pages.length }));
        await new Promise(r => setTimeout(r, 20)); // lets the status repaint
        const pageEl = pages[i];
        const canvas = await window.html2canvas(pageEl, { scale: 2, useCORS: true, backgroundColor: null, logging: false, width: PAGE_W, height: PAGE_H });
        drawAvatars(canvas.getContext('2d'), pageEl, 2);
        if (i > 0) pdf.addPage();
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, PW, PH, undefined, 'FAST');

        // Clickable "View channel" links inside the PDF.
        const base = pageEl.getBoundingClientRect();
        pageEl.querySelectorAll('a.channel-link').forEach(a => {
          const r = a.getBoundingClientRect();
          pdf.link((r.left - base.left) * k, (r.top - base.top) * k, r.width * k, r.height * k, { url: a.href });
        });
      }

      pdf.save(`gd-channels-${pageTag()}-${list.length}.pdf`);
      let msg = t('pdf_done', { n: list.length, p: pages.length });
      if (requested > available.length) msg += ' ' + t('pdf_fewer', { n: available.length });
      if (isFile) msg += ' ' + t('pdf_no_avatars');
      setStatus(msg);
    } catch (e) {
      console.error(e);
      setStatus(t('pdf_error', { e: e && e.message ? e.message : e }), true);
    } finally {
      stage.remove();
      generateBtn.disabled = false;
    }
  }

  /* ---------- Eventos ---------- */
  toggle.addEventListener('click', e => { e.stopPropagation(); openMenu(menu.hidden); });
  document.addEventListener('click', e => { if (!dropdown.contains(e.target)) openMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') openMenu(false); });

  menu.addEventListener('click', e => {
    const item = e.target.closest('[data-export]');
    if (!item) return;
    setStatus('');
    const kind = item.dataset.export;
    if (kind === 'pdf') { pdfPanel.hidden = !pdfPanel.hidden; updateAvailability(); }
    else { pdfPanel.hidden = true; openMenu(false); kind === 'csv' ? exportCSV() : exportJSON(); }
  });
  slider.addEventListener('input', updateAvailability);
  generateBtn.addEventListener('click', exportPDF);
  window.I18N.onChange(() => { if (!menu.hidden) updateAvailability(); setStatus(''); });

  window.GDExport = { exportCSV, exportJSON, exportPDF };
})();
