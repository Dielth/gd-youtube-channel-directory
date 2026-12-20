/*
 * BLACK LIST - the one shared source.
 *
 * To change it, just add/remove names in BLACKLIST_NAMES
 * (matched against `nombreCanal`, ignoring case, accents, spaces and symbols).
 * Filtering is visual only: window.CANALES_INDEX is never touched.
 */
(function () {
  'use strict';

  const BLACKLIST_NAMES = [
    'MIKHA',
    'LufeGamer',
    'GuitarHeroStyles',
    'GuitarShorts',
    'Dolphy',
    'fnm04',
    'Clay Fuzzy',
    'Stivenelvro',
    'StivenelvroClips',
    'StivenelvroPlus',
    'StevenVroGD',
    'Just a GD player',
    'Zylenox'
  ];

  const STORAGE_KEY = 'gd_blacklist_enabled';

  // Lowercase, no accents, letters/numbers only ("Clay Fuzzy" = "ClayFuzzy", "LufeGamer!" = "lufegamer").
  function norm(name) {
    return String(name || '')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, '');
  }

  const blocked = new Set(BLACKLIST_NAMES.map(norm));
  let enabled = localStorage.getItem(STORAGE_KEY) !== 'off'; // on by default
  const listeners = [];

  window.BlackList = {
    names: BLACKLIST_NAMES,
    isEnabled: () => enabled,
    setEnabled(value) {
      enabled = !!value;
      localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
      listeners.forEach(fn => fn(enabled));
    },
    isBlacklisted: channel => blocked.has(norm(channel && channel.nombreCanal)),
    // Returns the list without blacklisted channels (if enabled). Doesn't touch the original.
    filter: channels => (enabled ? channels.filter(c => !blocked.has(norm(c.nombreCanal))) : channels),
    onChange: fn => listeners.push(fn)
  };
})();
