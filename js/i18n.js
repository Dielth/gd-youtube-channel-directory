/*
 * Language system: English (default), Español, Русский.
 * Only UI text gets translated (plus the `origen` field, which is written in Spanish in the data).
 * Channel names, links, numbers and the rest of the data are NOT translated.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'gd_lang';
  const LANGS = ['en', 'ru', 'es'];
  const LOCALES = { en: 'en-US', ru: 'ru-RU', es: 'es-ES' };

  const D = {
    en: {
      page_title: 'GD YouTube Channel Directory',
      h1: 'GD Channel Directory',
      theme_btn: 'Change Theme',
      search_ph: 'Search by name...',
      subscribers: 'subscribers',
      origin_unspecified: 'Origin not specified',
      view_channel: 'View channel',
      prev: '← Previous',
      next: 'Next →',
      no_results: 'No results found',
      scroll_top: 'Back to top',
      lang_label: 'Language',
      bl_title_on: 'BLACK LIST is ON: listed channels are hidden everywhere. Click to show them.',
      bl_title_off: 'BLACK LIST is OFF: all channels are visible. Click to hide the listed ones.',
      bl_on: 'ON',
      bl_off: 'OFF',
      results_info: '{n} channels shown · {h} hidden by BLACK LIST',
      export_btn: 'Export this page',
      export_pdf_hint: 'Visual document',
      export_csv_hint: 'Spreadsheet data',
      export_json_hint: 'Structured data',
      pdf_count: 'Channels to export',
      pdf_available: '{n} channels available on this page (BLACK LIST and search applied).',
      pdf_fewer: 'Only {n} channels are available, so {n} will be exported.',
      pdf_generate: 'Generate PDF',
      pdf_progress: 'Rendering page {i} of {n}…',
      pdf_done: 'PDF ready: {n} channels, {p} pages.',
      pdf_no_avatars: 'Avatars could not be embedded because the app is opened from a file:// address (browser security). Open it through a local web server (e.g. "python -m http.server") to include them; initials were used instead.',
      pdf_error: 'The PDF could not be generated: {e}',
      pdf_title: 'GD YouTube Channel Directory',
      pdf_meta: 'Page {p} of {t} of the directory · {n} channels exported · {d}',
      pdf_page: 'PDF page {i} / {n}',
      export_empty: 'There are no channels to export on this page.',
      export_done: 'File downloaded.',
      csv_headers: ['Channel name', 'Searched term', 'Subscribers', 'Origin', 'Channel link'],
      theme_o1: 'Light theme',
      theme_o2: 'Dark theme',
      credits_btn: 'Credits',
      gd_site_btn: 'Open geometrydash.com',
      credits_close: 'Close',
      credits_prev: 'Previous page',
      credits_next: 'Next page',
      credits_website: 'Website',
      credits_assets: 'Vanilla theme assets, thanks to',
      credits_anims: 'Vanilla theme animations, thanks to',
      credits_ui: 'Vanilla theme UI (GD.css), thanks to',
      credits_else: 'Everything Else',
      anim_label: 'Animations',
      anim_title_on: 'Animations are ON: click to turn them off',
      anim_title_off: 'Animations are OFF: click to turn them on',
      filter_btn: 'Filters',
      filter_title: 'Filters',
      filter_subs: 'Subscribers',
      filter_subs_hint: 'Each milestone goes up to the next one (20K = 20K to 50K).',
      filter_country: 'Country',
      filter_reset: 'Reset',
      filter_matches: '{n} channels match',
      filter_active: 'Filters active: {f}',
      filter_summary: '{n} channels shown · filters active: {f}',
    },
    ru: {
      page_title: 'Каталог YouTube-каналов GD',
      h1: 'Каталог каналов GD',
      theme_btn: 'Сменить тему',
      search_ph: 'Поиск по названию...',
      subscribers: 'подписчиков',
      origin_unspecified: 'Происхождение не указано',
      view_channel: 'Открыть канал',
      prev: '← Назад',
      next: 'Вперёд →',
      no_results: 'Ничего не найдено',
      scroll_top: 'Наверх',
      lang_label: 'Язык',
      bl_title_on: 'BLACK LIST включён: каналы из списка скрыты везде. Нажмите, чтобы показать.',
      bl_title_off: 'BLACK LIST выключен: видны все каналы. Нажмите, чтобы скрыть каналы из списка.',
      bl_on: 'ВКЛ',
      bl_off: 'ВЫКЛ',
      results_info: 'Показано каналов: {n} · скрыто BLACK LIST: {h}',
      export_btn: 'Экспортировать эту страницу',
      export_pdf_hint: 'Визуальный документ',
      export_csv_hint: 'Табличные данные',
      export_json_hint: 'Структурированные данные',
      pdf_count: 'Количество каналов для экспорта',
      pdf_available: 'На этой странице доступно каналов: {n} (учтены BLACK LIST и поиск).',
      pdf_fewer: 'Доступно только {n} кан., будет экспортировано {n}.',
      pdf_generate: 'Создать PDF',
      pdf_progress: 'Отрисовка страницы {i} из {n}…',
      pdf_done: 'PDF готов: каналов — {n}, страниц — {p}.',
      pdf_no_avatars: 'Аватары не удалось встроить, потому что приложение открыто по адресу file:// (ограничение безопасности браузера). Откройте его через локальный веб-сервер (например, "python -m http.server"); пока использованы инициалы.',
      pdf_error: 'Не удалось создать PDF: {e}',
      pdf_title: 'Каталог YouTube-каналов GD',
      pdf_meta: 'Страница {p} из {t} каталога · экспортировано каналов: {n} · {d}',
      pdf_page: 'Страница PDF {i} / {n}',
      export_empty: 'На этой странице нет каналов для экспорта.',
      export_done: 'Файл скачан.',
      csv_headers: ['Название канала', 'Поисковый запрос', 'Подписчики', 'Происхождение', 'Ссылка на канал'],
      theme_o1: 'Светлая тема',
      theme_o2: 'Тёмная тема',
      credits_btn: 'Авторы',
      gd_site_btn: 'Открыть geometrydash.com',
      credits_close: 'Закрыть',
      credits_prev: 'Предыдущая страница',
      credits_next: 'Следующая страница',
      credits_website: 'Веб-сайт',
      credits_assets: 'Ресурсы темы Vanilla — спасибо',
      credits_anims: 'Анимации темы Vanilla — спасибо',
      credits_ui: 'Интерфейс темы Vanilla (GD.css) — спасибо',
      credits_else: 'Всё остальное',
      anim_label: 'Анимации',
      anim_title_on: 'Анимации включены: нажмите, чтобы выключить',
      anim_title_off: 'Анимации выключены: нажмите, чтобы включить',
      filter_btn: 'Фильтры',
      filter_title: 'Фильтры',
      filter_subs: 'Подписчики',
      filter_subs_hint: 'Каждая отметка идёт до следующей (20K = от 20K до 50K).',
      filter_country: 'Страна',
      filter_reset: 'Сбросить',
      filter_matches: 'Подходящих каналов: {n}',
      filter_active: 'Активных фильтров: {f}',
      filter_summary: 'Показано каналов: {n} · активных фильтров: {f}',
    },
    es: {
      page_title: 'Directorio de Canales de YouTube - Geometry Dash',
      h1: 'Directorio de Canales GD',
      theme_btn: 'Cambiar Tema',
      search_ph: 'Buscar por nombre...',
      subscribers: 'suscriptores',
      origin_unspecified: 'Origen no especificado',
      view_channel: 'Ver canal',
      prev: '← Anterior',
      next: 'Siguiente →',
      no_results: 'No se encontraron resultados',
      scroll_top: 'Ir al inicio',
      lang_label: 'Idioma',
      bl_title_on: 'BLACK LIST activada: los canales de la lista están ocultos en toda la aplicación. Pulsa para mostrarlos.',
      bl_title_off: 'BLACK LIST desactivada: se ven todos los canales. Pulsa para ocultar los de la lista.',
      bl_on: 'ON',
      bl_off: 'OFF',
      results_info: '{n} canales mostrados · {h} ocultos por BLACK LIST',
      export_btn: 'Exportar esta página',
      export_pdf_hint: 'Documento visual',
      export_csv_hint: 'Datos para hoja de cálculo',
      export_json_hint: 'Datos estructurados',
      pdf_count: 'Canales a exportar',
      pdf_available: 'Hay {n} canales disponibles en esta página (con Black List y búsqueda aplicadas).',
      pdf_fewer: 'Solo hay {n} canales disponibles, se exportarán {n}.',
      pdf_generate: 'Generar PDF',
      pdf_progress: 'Renderizando página {i} de {n}…',
      pdf_done: 'PDF listo: {n} canales, {p} páginas.',
      pdf_no_avatars: 'No se pudieron incrustar los avatares porque la aplicación está abierta desde una dirección file:// (seguridad del navegador). Ábrela mediante un servidor local (p. ej. "python -m http.server") para incluirlos; se usaron iniciales.',
      pdf_error: 'No se pudo generar el PDF: {e}',
      pdf_title: 'Directorio de Canales de YouTube - Geometry Dash',
      pdf_meta: 'Página {p} de {t} del directorio · {n} canales exportados · {d}',
      pdf_page: 'Página PDF {i} / {n}',
      export_empty: 'No hay canales para exportar en esta página.',
      export_done: 'Archivo descargado.',
      csv_headers: ['Nombre del canal', 'Término buscado', 'Suscriptores', 'Origen', 'Enlace del canal'],
      theme_o1: 'Tema claro',
      theme_o2: 'Tema oscuro',
      credits_btn: 'Créditos',
      gd_site_btn: 'Abrir geometrydash.com',
      credits_close: 'Cerrar',
      credits_prev: 'Página anterior',
      credits_next: 'Página siguiente',
      credits_website: 'Sitio web',
      credits_assets: 'Recursos del tema Vanilla, gracias a',
      credits_anims: 'Animaciones del tema Vanilla, gracias a',
      credits_ui: 'Interfaz del tema Vanilla (GD.css), gracias a',
      credits_else: 'Todo lo demás',
      anim_label: 'Animaciones',
      anim_title_on: 'Las animaciones están activadas: pulsa para desactivarlas',
      anim_title_off: 'Las animaciones están desactivadas: pulsa para activarlas',
      filter_btn: 'Filtros',
      filter_title: 'Filtros',
      filter_subs: 'Suscriptores',
      filter_subs_hint: 'Cada hito llega hasta el siguiente (20K = de 20K a 50K).',
      filter_country: 'País',
      filter_reset: 'Restablecer',
      filter_matches: '{n} canales coinciden',
      filter_active: 'Filtros activos: {f}',
      filter_summary: '{n} canales mostrados · filtros activos: {f}',
    }
  };

  // `origen` is in Spanish in the original data; we only translate it for display.
  // Anything not in the map is shown as is (never changed).
  const ORIGINS = {
    'E.U.A': { en: 'USA', ru: 'США' },
    'Mexico': { en: 'Mexico', ru: 'Мексика' },
    'Reino Unido': { en: 'United Kingdom', ru: 'Великобритания' },
    'Canada': { en: 'Canada', ru: 'Канада' },
    'España': { en: 'Spain', ru: 'Испания' },
    'Perú': { en: 'Peru', ru: 'Перу' },
    'Rusia': { en: 'Russia', ru: 'Россия' },
    'Colombia': { en: 'Colombia', ru: 'Колумбия' },
    'Chile': { en: 'Chile', ru: 'Чили' },
    'Corea del Sur': { en: 'South Korea', ru: 'Южная Корея' },
    'Australia': { en: 'Australia', ru: 'Австралия' },
    'Paises Bajos': { en: 'Netherlands', ru: 'Нидерланды' },
    'Francia': { en: 'France', ru: 'Франция' },
    'Finlandia': { en: 'Finland', ru: 'Финляндия' },
    'Argentina': { en: 'Argentina', ru: 'Аргентина' },
    'Italia': { en: 'Italy', ru: 'Италия' },
    'Indonesia': { en: 'Indonesia', ru: 'Индонезия' },
    'Suecia': { en: 'Sweden', ru: 'Швеция' },
    'Polonia': { en: 'Poland', ru: 'Польша' },
    'Brasil': { en: 'Brazil', ru: 'Бразилия' },
    'Alemania': { en: 'Germany', ru: 'Германия' },
    'Ucrania': { en: 'Ukraine', ru: 'Украина' },
    'Nueva Zelanda': { en: 'New Zealand', ru: 'Новая Зеландия' },
    'Costa Rica': { en: 'Costa Rica', ru: 'Коста-Рика' },
    'Noruega': { en: 'Norway', ru: 'Норвегия' },
    'Honduras': { en: 'Honduras', ru: 'Гондурас' },
    'Ecuador': { en: 'Ecuador', ru: 'Эквадор' },
    'Austria': { en: 'Austria', ru: 'Австрия' },
    'Portugal': { en: 'Portugal', ru: 'Португалия' },
    'Nicaragua': { en: 'Nicaragua', ru: 'Никарагуа' },
    'Filipinas': { en: 'Philippines', ru: 'Филиппины' },
    'Eslovenia': { en: 'Slovenia', ru: 'Словения' },
    'Eslovaquia': { en: 'Slovakia', ru: 'Словакия' },
    'Bulgaria': { en: 'Bulgaria', ru: 'Болгария' },
    'Vietnam': { en: 'Vietnam', ru: 'Вьетнам' },
    'Venezuela': { en: 'Venezuela', ru: 'Венесуэла' },
    'Túnez': { en: 'Tunisia', ru: 'Тунис' },
    'Suiza': { en: 'Switzerland', ru: 'Швейцария' },
    'República Dominicana': { en: 'Dominican Republic', ru: 'Доминиканская Республика' },
    'Bielorrusia': { en: 'Belarus', ru: 'Беларусь' },
    'Chequia (República Checa)': { en: 'Czechia (Czech Republic)', ru: 'Чехия' },
    'Egipto': { en: 'Egypt', ru: 'Египет' },
    'El Salvador': { en: 'El Salvador', ru: 'Сальвадор' },
    'Hungria': { en: 'Hungary', ru: 'Венгрия' },
    'Irlanda': { en: 'Ireland', ru: 'Ирландия' },
    'Letonia': { en: 'Latvia', ru: 'Латвия' },
    'Lituania': { en: 'Lithuania', ru: 'Литва' },
    'Malasia': { en: 'Malaysia', ru: 'Малайзия' },
    'Marruecos': { en: 'Morocco', ru: 'Марокко' },
    'Panamá': { en: 'Panama', ru: 'Панама' },
    'Puerto Rico': { en: 'Puerto Rico', ru: 'Пуэрто-Рико' }
  };

  let lang = localStorage.getItem(STORAGE_KEY);
  if (!LANGS.includes(lang)) lang = 'en';
  const listeners = [];

  function t(key, vars) {
    let s = (D[lang] && D[lang][key]) != null ? D[lang][key] : D.en[key];
    if (typeof s === 'string' && vars) {
      s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    }
    return s;
  }

  function origin(raw) {
    if (!raw) return t('origin_unspecified');
    if (lang === 'es') return raw;
    const m = ORIGINS[raw];
    return m ? m[lang] : raw;
  }

  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = t('page_title');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); if (el.dataset.text !== undefined) el.dataset.text = el.textContent; }); // data-text feeds the gold font
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;
  }

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    localStorage.setItem(STORAGE_KEY, lang);
    applyStatic();
    listeners.forEach(fn => fn(lang));
  }

  window.I18N = {
    t, origin, applyStatic, setLang,
    getLang: () => lang,
    locale: () => LOCALES[lang],
    onChange: fn => listeners.push(fn)
  };
})();
