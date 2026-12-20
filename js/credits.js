/*
 * Credits popup: pages for Dielth, Colon, HJfod, BoomyBoomer and Asterveila (Vanilla only) and RobTop, with prev/next arrows.
 * The two corner buttons show up at the bottom of the page; the popup adapts to the active theme (see styles-features.css / styles-vanilla.css).
 */
(function () {
  'use strict';

  const popup = document.getElementById('creditsPopup');
  const openBtn = document.getElementById('creditsBtn');
  const closeBtn = document.getElementById('creditsClose');
  const prevBtn = document.getElementById('creditsPrev');
  const nextBtn = document.getElementById('creditsNext');
  if (!popup || !openBtn) return;

  const allPages = [...popup.querySelectorAll('.credits-page')];
  let pages = allPages;
  let current = 0;

  // Vanilla-only credits (Colon's assets, HJfod and BoomyBoomer's animations, Asterveila's GD.css) are only shown while that theme is active
  function refreshPages() {
    const vanilla = document.documentElement.dataset.theme === 'vanilla';
    pages = allPages.filter(p => vanilla || !p.hasAttribute('data-vanilla-only'));
  }

  function show(i) {
    current = Math.max(0, Math.min(pages.length - 1, i));
    allPages.forEach(p => { p.hidden = p !== pages[current]; });
    // arrows hide at the ends (keep their space so nothing jumps)
    prevBtn.style.visibility = current === 0 ? 'hidden' : 'visible';
    nextBtn.style.visibility = current === pages.length - 1 ? 'hidden' : 'visible';
  }

  function open() {
    refreshPages();
    show(0);
    window.GDAnim ? window.GDAnim.open(popup) : (popup.hidden = false);
    closeBtn.focus();
  }

  function close() {
    const done = () => openBtn.focus();
    window.GDAnim ? window.GDAnim.close(popup, done) : (popup.hidden = true, done());
  }

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => show(current - 1));
  nextBtn.addEventListener('click', () => show(current + 1));
  // click on the dark backdrop closes it, clicks inside the box don't
  popup.addEventListener('click', e => { if (e.target === popup) close(); });
  document.addEventListener('keydown', e => {
    if (popup.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
  });

  // Corner buttons show up only at the bottom of the page (fade in + slide up) and fade out when we leave it,
  // e.g. after pressing the scroll-to-top button.
  const corner = document.getElementById('cornerButtons');
  if (corner) {
    const update = () => {
      const doc = document.documentElement;
      corner.classList.toggle('visible', window.scrollY + window.innerHeight >= doc.scrollHeight - 60);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    if (window.ResizeObserver) new ResizeObserver(update).observe(document.body); // page height changes (pagination, search)
    update();
  }
})();
