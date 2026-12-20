/*
 * Channel filters: country + subscriber milestones, opened from the funnel button next to the search box.
 * Rules: inside a group the checks are OR'd, the two groups are AND'd, and an empty group doesn't filter.
 * Options that can't combine with what is already checked are blocked (greyed out) and the counts
 * follow the other group's selection, so you only get combinations that actually have channels.
 * Like the Black List it only changes what's shown (CANALES_INDEX is never touched); search, pagination
 * and the exports all read the same visible list in app.js.
 */
(function () {
  'use strict';

  const t = (k, v) => window.I18N.t(k, v);

  // Each milestone covers up to the next one (20K = 20K to 49.9K). "<10K" is extra so no channel is unreachable.
  const MILESTONES = [
    { id: 'lt10', label: '<10K', min: 0, max: 1e4 },
    { id: '10k', label: '10K', min: 1e4, max: 2e4 },
    { id: '20k', label: '20K', min: 2e4, max: 5e4 },
    { id: '50k', label: '50K', min: 5e4, max: 1e5 },
    { id: '100k', label: '100K', min: 1e5, max: 2.5e5 },
    { id: '250k', label: '250K', min: 2.5e5, max: 5e5 },
    { id: '500k', label: '500K', min: 5e5, max: 7.5e5 },
    { id: '750k', label: '750K', min: 7.5e5, max: 1e6 },
    { id: '1m', label: '+1M', min: 1e6, max: Infinity }
  ];
  const BY_ID = Object.fromEntries(MILESTONES.map(m => [m.id, m]));

  const countries = new Set(); // raw `origen` values ('' = not specified)
  const buckets = new Set();   // milestone ids
  const listeners = [];

  const subs = ch => parseInt(ch.suscriptores, 10) || 0;

  function matches(ch) {
    if (countries.size && !countries.has(ch.origen || '')) return false;
    if (buckets.size) {
      const n = subs(ch);
      if (![...buckets].some(id => n >= BY_ID[id].min && n < BY_ID[id].max)) return false;
    }
    return true;
  }

  const activeCount = () => countries.size + buckets.size;

  // ---------- UI ----------
  const btn = document.getElementById('filterBtn');
  const badge = document.getElementById('filterBadge');
  const popup = document.getElementById('filterPopup');
  const closeBtn = document.getElementById('filterClose');
  const subsGrid = document.getElementById('filterSubsGrid');
  const countryGrid = document.getElementById('filterCountryGrid');
  const matchEl = document.getElementById('filterMatch');
  const resetBtn = document.getElementById('filterReset');
  if (!btn || !popup) { window.ChannelFilters = { matches, activeCount: () => 0, onChange() {}, updateCount() {} }; return; }

  const TOGGLE_SVG = '<svg class="f-tg" viewBox="0 0 52 28" aria-hidden="true">' +
    '<rect class="tg-pill" x="1" y="1" width="50" height="26" rx="13"/>' +
    '<g class="tg-knob"><circle cx="14" cy="14" r="10.5"/>' +
    '<path class="tg-x" d="M9.5 9.5 L18.5 18.5 M18.5 9.5 L9.5 18.5"/>' +
    '<path class="tg-check" d="M8.8 14.6 L12.6 18.2 L19.4 10.2"/></g></svg>';

  function option(kind, value, label, count, on) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'f-opt';
    b.setAttribute('role', 'checkbox');
    b.setAttribute('aria-checked', String(on));
    b.dataset.kind = kind;
    b.dataset.value = value;
    // Vanilla draws the check PNGs on .f-box, Light/Dark show the toggle SVG inside it.
    b.innerHTML = '<span class="f-box" aria-hidden="true">' + TOGGLE_SVG + '</span>' +
      '<span class="f-label"></span>' + (count != null ? '<span class="f-count"></span>' : '');
    b.querySelector('.f-label').textContent = label;
    if (count != null) b.querySelector('.f-count').textContent = count;
    return b;
  }

  function renderLists() {
    // counts come from the list without blacklisted channels, so the numbers match what can show up
    const base = window.BlackList ? window.BlackList.filter(window.CANALES_INDEX) : window.CANALES_INDEX;
    const byCountry = new Map();
    const byBucket = new Map(MILESTONES.map(m => [m.id, 0]));
    base.forEach(ch => {
      const key = ch.origen || '';
      byCountry.set(key, (byCountry.get(key) || 0) + 1);
      const n = subs(ch);
      const m = MILESTONES.find(x => n >= x.min && n < x.max);
      if (m) byBucket.set(m.id, byBucket.get(m.id) + 1);
    });

    subsGrid.innerHTML = '';
    MILESTONES.forEach(m => subsGrid.appendChild(option('subs', m.id, m.label, byBucket.get(m.id), buckets.has(m.id))));

    const collator = new Intl.Collator(window.I18N.locale());
    const list = [...byCountry.keys()]
      .map(raw => ({ raw, label: window.I18N.origin(raw) }))
      .sort((a, b) => (a.raw === '') - (b.raw === '') || collator.compare(a.label, b.label)); // "not specified" goes last
    countryGrid.innerHTML = '';
    list.forEach(c => countryGrid.appendChild(option('country', c.raw, c.label, byCountry.get(c.raw), countries.has(c.raw))));

    if (window.GDAnim) {
      window.GDAnim.stagger(subsGrid, '.f-opt', 24);
      window.GDAnim.stagger(countryGrid, '.f-opt', 24);
    }
    refreshStates();
  }

  const baseList = () => (window.BlackList ? window.BlackList.filter(window.CANALES_INDEX) : window.CANALES_INDEX);
  const bucketOf = ch => { const n = subs(ch); return MILESTONES.find(m => n >= m.min && n < m.max); };

  // Each group is counted against the OTHER group's selection (inside its own group the checks are OR'd, so they
  // don't restrict each other). An option with no channels left is blocked, unless it is checked (so it can be unchecked).
  function refreshStates() {
    const countryOk = ch => !countries.size || countries.has(ch.origen || '');
    const bucketOk = ch => !buckets.size || [...buckets].some(id => { const m = BY_ID[id]; const n = subs(ch); return n >= m.min && n < m.max; });
    const byCountry = new Map();
    const byBucket = new Map();
    baseList().forEach(ch => {
      if (bucketOk(ch)) { const k = ch.origen || ''; byCountry.set(k, (byCountry.get(k) || 0) + 1); }
      if (countryOk(ch)) { const m = bucketOf(ch); if (m) byBucket.set(m.id, (byBucket.get(m.id) || 0) + 1); }
    });
    popup.querySelectorAll('.f-opt').forEach(o => {
      const n = (o.dataset.kind === 'country' ? byCountry : byBucket).get(o.dataset.value) || 0;
      const blocked = n === 0 && o.getAttribute('aria-checked') !== 'true';
      o.querySelector('.f-count').textContent = n;
      o.disabled = blocked;
      o.classList.toggle('blocked', blocked);
    });
  }

  function syncBadge() {
    const n = activeCount();
    badge.hidden = n === 0;
    badge.textContent = n;
    btn.classList.toggle('active', n > 0);
  }

  function changed() {
    syncBadge();
    listeners.forEach(fn => fn());
  }

  function toggle(el) {
    const set = el.dataset.kind === 'country' ? countries : buckets;
    const v = el.dataset.value;
    if (set.has(v)) set.delete(v); else set.add(v);
    el.setAttribute('aria-checked', String(set.has(v)));
    refreshStates();
    changed();
  }

  function clear() {
    countries.clear();
    buckets.clear();
    popup.querySelectorAll('.f-opt').forEach(o => o.setAttribute('aria-checked', 'false'));
    refreshStates();
    changed();
  }

  function openPopup() {
    renderLists();
    window.GDAnim ? window.GDAnim.open(popup) : (popup.hidden = false);
    const body = popup.querySelector('.filter-body');
    if (body) body.scrollTop = 0;
    closeBtn.focus();
  }

  function closePopup() {
    const done = () => btn.focus();
    window.GDAnim ? window.GDAnim.close(popup, done) : (popup.hidden = true, done());
  }

  btn.addEventListener('click', openPopup);
  closeBtn.addEventListener('click', closePopup);
  resetBtn.addEventListener('click', clear);
  popup.addEventListener('click', e => {
    if (e.target === popup) return closePopup();
    const opt = e.target.closest('.f-opt');
    if (opt) toggle(opt);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !popup.hidden) closePopup(); });

  // language / Black List changes: relabel + recount (the checks keep their state)
  window.I18N.onChange(() => { renderLists(); updateCount(lastCount); });
  if (window.BlackList) window.BlackList.onChange(() => { if (!popup.hidden) renderLists(); });

  let lastCount = 0;
  function updateCount(n) {
    lastCount = n;
    matchEl.textContent = t('filter_matches', { n });
  }

  syncBadge();

  window.ChannelFilters = { matches, activeCount, onChange: fn => listeners.push(fn), updateCount, clear };
})();
