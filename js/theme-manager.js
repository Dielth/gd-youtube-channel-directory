/*
 * Theme manager.
 *   - "Light theme"  = data-theme="light"   (styles.css, untouched)
 *   - "Dark theme"   = data-theme="dark"    (styles.css, untouched)
 *   - "Vanilla"      = data-theme="vanilla" (styles-vanilla.css) - the default
 *
 * The choice is saved in localStorage ('gd_theme'). If nothing is saved (or the value no longer exists,
 * e.g. the old custom theme), Vanilla is used.
 */
(function () {
  'use strict';

  const THEME_KEY = 'gd_theme';
  const THEMES = ['light', 'dark', 'vanilla'];
  const DEFAULT_THEME = 'vanilla';
  const root = document.documentElement;

  const themeBtn = document.getElementById('themeToggle');
  const themeMenu = document.getElementById('themeMenu');
  const themeDropdown = document.getElementById('themeDropdown');

  function setTheme(name, persist = true) {
    if (!THEMES.includes(name)) name = DEFAULT_THEME;
    root.setAttribute('data-theme', name);
    if (persist) localStorage.setItem(THEME_KEY, name);
    themeMenu.querySelectorAll('[data-theme-choice]').forEach(b => b.classList.toggle('active', b.dataset.themeChoice === name));
  }

  function closeMenu() {
    themeMenu.hidden = true;
    themeBtn.setAttribute('aria-expanded', 'false');
  }

  themeBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = themeMenu.hidden;
    themeMenu.hidden = !open;
    themeBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => { if (!themeDropdown.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  themeMenu.addEventListener('click', e => {
    const choice = e.target.closest('[data-theme-choice]');
    if (choice) { setTheme(choice.dataset.themeChoice); closeMenu(); }
  });

  // Startup: saved theme or Vanilla; also cleans up what the old custom theme left behind.
  localStorage.removeItem('gd_custom_theme');
  setTheme(localStorage.getItem(THEME_KEY), false);

  window.ThemeManager = { setTheme };
})();
