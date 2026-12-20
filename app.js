const ITEMS_PER_PAGE = 100;
let currentPage = 1;
let filteredChannels = [];   // search + Black List applied (the VISIBLE list, CANALES_INDEX stays untouched)
let searchTerm = '';

let channelsContainer;
let paginationContainer;
let themeToggle;
let scrollToTopButton;
let searchInput;

const t = (key, vars) => window.I18N.t(key, vars);

function formatSubscribers(subscribers) {
  return parseInt(subscribers).toLocaleString(window.I18N.locale());
}

// Builds one channel card (page and PDF both use it).
function buildChannelCard(channel) {
  const card = document.createElement('div');
  card.className = 'channel-card';

  const avatarPath = `pfp/avatars/${channel.nombreCanal}.jpg`;

  card.innerHTML = `
    <div class="channel-avatar">
      <img src="${avatarPath}" alt="${channel.nombreCanal}" onerror="this.style.display='none'">
    </div>
    <div class="channel-name">${channel.nombreCanal}</div>
    <div class="channel-subscribers">${formatSubscribers(channel.suscriptores)} ${t('subscribers')}</div>
    <div class="channel-origin">${window.I18N.origin(channel.origen)}</div>
    <a href="${channel.link}" target="_blank" rel="noopener noreferrer" class="channel-link">${t('view_channel')}</a>
  `;
  return card;
}

function getPageChannels(page = currentPage) {
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  return filteredChannels.slice(startIndex, startIndex + ITEMS_PER_PAGE);
}

function renderChannels(page) {
  const channelsToShow = getPageChannels(page);

  channelsContainer.innerHTML = '';

  channelsToShow.forEach((channel, i) => {
    const card = buildChannelCard(channel);
    card.style.setProperty('--i', Math.min(i, 14)); // stagger for the Vanilla pop-in
    channelsContainer.appendChild(card);
  });
}

// Sets the button text and wraps the arrow in a <span> so Vanilla can swap it for an image.
function setNavLabel(btn, text, side) {
  const arrow = side === 'left' ? '←' : '→';
  const label = text.replace(arrow, '').trim();
  const arr = document.createElement('span');
  arr.className = 'nav-arrow nav-arrow-' + side;
  arr.setAttribute('aria-hidden', 'true');
  arr.textContent = arrow;
  btn.textContent = '';
  if (side === 'left') btn.append(arr, ' ', label); else btn.append(label, ' ', arr);
}

function renderPagination(currentPage, totalPages) {
  paginationContainer.innerHTML = '';

  if (totalPages === 0) {
    paginationContainer.innerHTML = `<p style="opacity: 0.7;">${t('no_results')}</p>`;
    return;
  }

  const prevButton = document.createElement('button');
  setNavLabel(prevButton, t('prev'), 'left');
  prevButton.disabled = currentPage === 1;
  prevButton.addEventListener('click', () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1, totalPages);
    }
  });
  paginationContainer.appendChild(prevButton);

  for (let i = 1; i <= totalPages; i++) {
    const pageButton = document.createElement('button');
    pageButton.textContent = i;
    pageButton.classList.toggle('active', i === currentPage);
    pageButton.addEventListener('click', () => {
      goToPage(i, totalPages);
    });
    paginationContainer.appendChild(pageButton);
  }

  const nextButton = document.createElement('button');
  setNavLabel(nextButton, t('next'), 'right');
  nextButton.disabled = currentPage === totalPages;
  nextButton.addEventListener('click', () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1, totalPages);
    }
  });
  paginationContainer.appendChild(nextButton);
}

function goToPage(page, totalPages) {
  currentPage = page;
  renderChannels(currentPage);
  renderPagination(currentPage, totalPages);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function totalPagesCount() {
  return Math.ceil(filteredChannels.length / ITEMS_PER_PAGE);
}

function renderAll() {
  const totalPages = totalPagesCount();
  if (currentPage > totalPages) currentPage = Math.max(1, totalPages);
  renderChannels(currentPage);
  renderPagination(currentPage, totalPages);
  renderResultsInfo();
  if (window.ChannelFilters) window.ChannelFilters.updateCount(filteredChannels.length);
}

// Info text: how many results the Black List is hiding, plus how many filters are active.
function renderResultsInfo() {
  const info = document.getElementById('resultsInfo');
  if (!info) return;
  const matches = searchMatches(window.CANALES_INDEX).filter(window.ChannelFilters.matches);
  const hidden = matches.length - filteredChannels.length;
  const f = window.ChannelFilters.activeCount();
  const blText = window.BlackList.isEnabled() && hidden > 0
    ? t('results_info', { n: filteredChannels.length, h: hidden })
    : '';
  if (!f) info.textContent = blText;
  else info.textContent = blText ? blText + ' · ' + t('filter_active', { f }) : t('filter_summary', { n: filteredChannels.length, f });
}

function searchMatches(list) {
  const term = searchTerm.toLowerCase().trim();
  if (term === '') return list;
  // name only: the country has its own filter now
  return list.filter(channel => channel.nombreCanal.toLowerCase().includes(term));
}

// Single source of truth for visible channels: search + filters + Black List.
function recomputeFiltered() {
  filteredChannels = window.BlackList.filter(searchMatches(window.CANALES_INDEX).filter(window.ChannelFilters.matches));
}

function filterChannels(term) {
  searchTerm = term;
  recomputeFiltered();
  currentPage = 1;
  renderAll();
}

function initTheme() {
  // theme-manager.js handles themes (Vanilla by default).
  // Also set here so there's no flash if it loads late.
  if (!document.documentElement.getAttribute('data-theme')) {
    document.documentElement.setAttribute('data-theme', 'vanilla');
  }
}

function init() {
  channelsContainer = document.getElementById('channelsContainer');
  paginationContainer = document.getElementById('pagination');
  themeToggle = document.getElementById('themeToggle');
  scrollToTopButton = document.getElementById('scrollToTop');
  searchInput = document.getElementById('channelSearch');

  window.I18N.applyStatic();
  recomputeFiltered();

  initTheme();
  renderAll();

  window.addEventListener('scroll', handleScroll);
  scrollToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  searchInput.addEventListener('input', (e) => {
    filterChannels(e.target.value);
  });

  // Funnel filters (country / subscriber milestones)
  window.ChannelFilters.onChange(() => {
    recomputeFiltered();
    currentPage = 1;
    renderAll();
  });

  // Language change: just re-render, no reload.
  document.getElementById('langSelect').addEventListener('change', (e) => window.I18N.setLang(e.target.value));
  window.I18N.onChange(() => {
    recomputeFiltered();
    renderAll();
  });

  // Global Black List: recompute the shared visible list.
  const blToggle = document.getElementById('blacklistToggle');
  const blState = document.getElementById('blacklistState');
  const syncBlacklistUI = () => {
    const on = window.BlackList.isEnabled();
    blToggle.setAttribute('aria-checked', String(on));
    blToggle.classList.toggle('on', on);
    blState.textContent = t(on ? 'bl_on' : 'bl_off');
    blToggle.title = t(on ? 'bl_title_on' : 'bl_title_off');
  };
  blToggle.addEventListener('click', () => window.BlackList.setEnabled(!window.BlackList.isEnabled()));
  window.BlackList.onChange(() => {
    recomputeFiltered();
    currentPage = 1;
    renderAll();
    syncBlacklistUI();
  });
  window.I18N.onChange(syncBlacklistUI);
  syncBlacklistUI();
}

function handleScroll() {
  if (window.scrollY > 300) {
    scrollToTopButton.classList.add('visible');
  } else {
    scrollToTopButton.classList.remove('visible');
  }
}

// API for other modules (export).
window.GDApp = {
  getPageChannels: () => getPageChannels(currentPage),
  getFilteredChannels: () => filteredChannels,
  getCurrentPage: () => currentPage,
  getTotalPages: totalPagesCount,
  buildCard: buildChannelCard
};

init();
