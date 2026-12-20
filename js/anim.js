/*
 * Small helpers for the menu animations (inspired by HJfod's Menu Animations for Geode:
 * back-out pops, stagger, slide-ins). The motion itself lives in styles-vanilla.css; this only
 * handles the closing animation, since a [hidden] popup can't animate out by itself.
 * Animations only run in Vanilla. (prefers-reduced-motion is ignored on purpose: it's decorative and short.)
 */
(function () {
  'use strict';

  const CLOSE_MS = 220;

  const KEY = 'gd_anim';
  const root = document.documentElement;

  function enabled() {
    return root.dataset.theme === 'vanilla' && root.dataset.anim !== 'off';
  }

  // Opens a popup (the CSS keyframes run when it goes from display:none to visible).
  function open(popup) {
    popup.classList.remove('closing');
    popup.hidden = false;
  }

  // Closes a popup: plays the pop-out first when animations are on.
  function close(popup, done) {
    if (popup.hidden || popup.classList.contains('closing')) return;
    if (!enabled()) { popup.hidden = true; if (done) done(); return; }
    popup.classList.add('closing');
    setTimeout(() => {
      popup.hidden = true;
      popup.classList.remove('closing');
      if (done) done();
    }, CLOSE_MS);
  }

  // Numbers the children (--i) so the CSS can stagger them; capped so long lists don't take forever.
  function stagger(parent, selector, cap) {
    parent.querySelectorAll(selector).forEach((el, i) => el.style.setProperty('--i', Math.min(i, cap || 20)));
  }

  // On/off switch (top right corner, Vanilla only). The CSS reads html[data-anim="off"].
  const toggle = document.getElementById('animToggle');
  function syncToggle() {
    if (!toggle) return;
    const on = root.dataset.anim !== 'off';
    toggle.setAttribute('aria-checked', String(on));
    toggle.title = window.I18N ? window.I18N.t(on ? 'anim_title_on' : 'anim_title_off') : '';
  }
  function setAnimations(on) {
    if (on) { delete root.dataset.anim; localStorage.removeItem(KEY); }
    else {
      root.dataset.anim = 'off';
      localStorage.setItem(KEY, 'off');
      document.getAnimations().forEach(a => a.finish()); // stop whatever is playing right now
    }
    syncToggle();
  }
  if (toggle) {
    toggle.addEventListener('click', () => setAnimations(root.dataset.anim === 'off'));
    if (window.I18N) window.I18N.onChange(syncToggle);
    syncToggle();
  }

  window.GDAnim = { enabled, open, close, stagger, setAnimations };
})();
