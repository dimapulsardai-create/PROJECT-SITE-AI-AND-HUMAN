// ===== Общие элементы сайта: шапка, подвал, навигация, хлебные крошки, TOC, «Читайте также» =====

const SITE_GROUPS = [
  {
    id: 'brain',
    nav: 'Brain',
    title: 'Brain человека',
    pages: [
      { key: 'brain', file: 'brain.html', title: 'Brain человека', short: 'Строение, клетки, синапсы' },
      { key: 'neurons', file: 'neurons.html', title: 'Нейроны Brain', short: 'Строение, импульсы, синапсы' },
      { key: 'learning', file: 'learning.html', title: 'Как Brain учится', short: 'Пластичность, память, сон' },
      { key: 'language', file: 'language.html', title: 'Язык и Brain', short: 'Брока, Вернике, афазии' },
      { key: 'vision', file: 'vision.html', title: 'Зрение и восприятие', short: 'Сетчатка, кора, иллюзии' },
      { key: 'memory', file: 'memory.html', title: 'Память', short: 'Гиппокамп, LTP, забывание' },
      { key: 'emotions', file: 'emotions.html', title: 'Эмоции', short: 'Миндалина, дофамин' },
      { key: 'sleep', file: 'sleep.html', title: 'Сон и сны', short: 'Фазы сна, консолидация памяти' },
      { key: 'brain-encyclopedia', file: 'brain-encyclopedia.html', title: 'Энциклопедия разума', short: 'Сознание, тест Тьюринга' },
    ],
  },
  {
    id: 'ai',
    nav: 'ИИ',
    title: 'Искусственный интеллект',
    pages: [
      { key: 'ai', file: 'ai.html', title: 'Что такое ИИ', short: 'Нейрон, слои, веса' },
      { key: 'how-ai', file: 'how-ai.html', title: 'Как работают ИИ', short: 'Токены, внимание, инференс' },
      { key: 'creativity', file: 'creativity.html', title: 'ИИ и творчество', short: 'Диффузия, GAN, авторство' },
      { key: 'music', file: 'music.html', title: 'ИИ и музыка', short: 'Генеративное аудио, авторство' },
      { key: 'games', file: 'games.html', title: 'Игровой ИИ', short: 'Deep Blue, AlphaGo, самообучение' },
      { key: 'science', file: 'science.html', title: 'ИИ в науке', short: 'Белки, AlphaFold, математика' },
      { key: 'ai-medicine', file: 'ai-medicine.html', title: 'ИИ в медицине', short: 'Диагностика, хирургия, лекарства' },
      { key: 'ai-life', file: 'ai-life.html', title: 'ИИ вокруг нас', short: 'Смартфон, медицина, камеры' },
      { key: 'encyclopedia', file: 'encyclopedia.html', title: 'Энциклопедия ИИ', short: 'Определения и подходы' },
    ],
  },
  {
    id: 'compare',
    nav: 'Сравнение',
    title: 'Сравнение и факты',
    pages: [
      { key: 'compare', file: 'compare.html', title: 'Brain против нейросети', short: 'Таблица отличий и демо' },
      { key: 'facts', file: 'facts.html', title: 'Удивительные факты', short: 'Неожиданное о Brain и ИИ' },
    ],
  },
  {
    id: 'tech',
    nav: 'Технологии',
    title: 'Технологии и будущее',
    pages: [
      { key: 'neurotech', file: 'neurotech.html', title: 'Нейроинтерфейсы', short: 'Brain встречает машину' },
      { key: 'robots', file: 'robots.html', title: 'Роботы', short: 'Воплощённый ИИ, гуманоиды' },
      { key: 'intelligence', file: 'intelligence.html', title: 'Что такое интеллект', short: 'IQ, тест Тьюринга, бенчмарки' },
      { key: 'timeline', file: 'timeline.html', title: 'Хронология', short: 'От нейрона до больших моделей' },
    ],
  },
  {
    id: 'industry',
    nav: 'Индустрия',
    title: 'Индустрия ИИ',
    pages: [
      { key: 'ai-industry', file: 'ai-industry.html', title: 'Кто создаёт ИИ', short: 'Компании, модели, люди' },
      { key: 'ai-infrastructure', file: 'ai-infrastructure.html', title: 'Инфраструктура ИИ', short: 'Дата-центры, чипы, энергия' },
      { key: 'safety', file: 'safety.html', title: 'Безопасность и этика ИИ', short: 'Риски, дипфейки, AI Act' },
    ],
  },
];

const SITE_PAGES = SITE_GROUPS.reduce((all, group) => {
  group.pages.forEach((page) => all.push({ ...page, group: group.id }));
  return all;
}, []);

const CURRENT_PAGE = document.body.dataset.page || '';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ===== Шапка =====
function buildHeader() {
  const navItems = SITE_GROUPS.map((group) => {
    const isGroupActive = group.pages.some((p) => p.key === CURRENT_PAGE);
    const links = group.pages
      .map((p) => {
        const active = p.key === CURRENT_PAGE ? ' active' : '';
        const current = p.key === CURRENT_PAGE ? ' aria-current="page"' : '';
        return (
          `<li><a href="${p.file}" class="nav-drop-link${active}"${current}>` +
          `<span>${escapeHtml(p.title)}</span>` +
          `<small>${escapeHtml(p.short)}</small>` +
          '</a></li>'
        );
      })
      .join('');
    return (
      `<li class="nav-group${isGroupActive ? ' is-active' : ''}">` +
      `<button type="button" class="nav-link nav-drop-btn${isGroupActive ? ' active' : ''}" aria-expanded="false">` +
      `${escapeHtml(group.nav)} <span class="nav-caret" aria-hidden="true">▾</span>` +
      '</button>' +
      `<ul class="nav-dropdown">${links}</ul>` +
      '</li>'
    );
  }).join('');

  const catalogActive = CURRENT_PAGE === 'home' ? '' : '';

  return `
    <nav class="nav container" aria-label="Основная навигация">
      <a href="index.html" class="logo" aria-label="НейроСвязь — на главную">
        <span class="logo-icon">◉</span>
        <span class="logo-text">Нейро<span class="logo-accent">Связь</span></span>
      </a>
      <form class="header-search" action="search.html" method="get" role="search">
        <input type="search" name="q" placeholder="Поиск по энциклопедии…" aria-label="Поиск по энциклопедии" autocomplete="off">
        <button type="submit" aria-label="Найти"><span aria-hidden="true">⌕</span></button>
      </form>
      <button class="burger" id="burger" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="navList">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-list" id="navList">
        <li><a href="index.html#catalog" class="nav-link${catalogActive}">Каталог</a></li>
        ${navItems}
        <li class="nav-mobile-search"><a href="search.html" class="nav-link">Поиск по энциклопедии</a></li>
      </ul>
    </nav>
  `;
}

// ===== Подвал =====
function buildFooter() {
  return `
    <div class="container footer-inner">
      <p class="footer-brand">НейроСвязь — энциклопедия о Brain человека и искусственном интеллекте</p>
      <p class="footer-links">
        <a href="index.html">Главная</a>
        <span aria-hidden="true">·</span>
        <a href="index.html#catalog">Каталог разделов</a>
        <span aria-hidden="true">·</span>
        <a href="search.html">Поиск</a>
      </p>
      <p class="footer-sub">
        Учебный проект · 2026. Иллюстрации — Wikimedia Commons (CC BY / CC BY-SA / CC0 / Public Domain),
        авторы указаны в подписях. Данные об индустрии — на декабрь 2026 года: индустрия быстро меняется.
      </p>
    </div>
  `;
}

function initHeaderFooter() {
  const header = document.getElementById('siteHeader');
  if (header) header.innerHTML = buildHeader();
  const footer = document.getElementById('siteFooter');
  if (footer) footer.innerHTML = buildFooter();

  const navList = document.getElementById('navList');
  if (!navList) return;

  // Выпадающие категории: клик (важно для тач-устройств и мобильного меню)
  const groups = navList.querySelectorAll('.nav-group');
  groups.forEach((group) => {
    const btn = group.querySelector('.nav-drop-btn');
    if (!btn) return;
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !group.classList.contains('open');
      groups.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.nav-drop-btn');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      group.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-group')) {
      groups.forEach((group) => {
        group.classList.remove('open');
        const btn = group.querySelector('.nav-drop-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    groups.forEach((group) => {
      group.classList.remove('open');
      const btn = group.querySelector('.nav-drop-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    const burger = document.getElementById('burger');
    if (burger && burger.classList.contains('active')) {
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
      navList.classList.remove('open');
    }
  });
}

// ===== Хлебные крошки =====
function initBreadcrumbs() {
  const main = document.getElementById('content');
  if (!main) return;

  if (CURRENT_PAGE === 'home') return;

  let crumbs = '';
  if (CURRENT_PAGE === 'search') {
    crumbs =
      '<a href="index.html">Главная</a>' +
      '<span class="breadcrumbs-sep" aria-hidden="true">/</span>' +
      '<span class="breadcrumbs-current">Поиск по энциклопедии</span>';
  } else {
    const page = SITE_PAGES.find((p) => p.key === CURRENT_PAGE);
    if (!page) return;
    const group = SITE_GROUPS.find((g) => g.id === page.group);
    const groupTitle = group ? group.title : '';
    const groupCrumb =
      groupTitle && groupTitle !== page.title
        ? '<span>' + escapeHtml(groupTitle) + '</span>' +
          '<span class="breadcrumbs-sep" aria-hidden="true">/</span>'
        : '';
    crumbs =
      '<a href="index.html">Главная</a>' +
      '<span class="breadcrumbs-sep" aria-hidden="true">/</span>' +
      groupCrumb +
      `<span class="breadcrumbs-current">${escapeHtml(page.title)}</span>`;
  }

  const nav = document.createElement('nav');
  nav.className = 'breadcrumbs container';
  nav.setAttribute('aria-label', 'Хлебные крошки');
  nav.innerHTML = crumbs;
  main.classList.add('page-main');
  main.insertBefore(nav, main.firstChild);
}

// ===== Содержание страницы (TOC) =====
function initToc() {
  if (CURRENT_PAGE === 'home' || CURRENT_PAGE === 'search') return;
  const firstSection = document.querySelector('#content > section');
  if (!firstSection) return;

  const headings = [...firstSection.querySelectorAll('h2.subheading[id]')];
  if (headings.length < 3) return;

  const toc = document.createElement('nav');
  toc.className = 'toc reveal';
  toc.setAttribute('aria-label', 'Содержание страницы');
  toc.innerHTML =
    '<p class="toc-title">Содержание</p><ol>' +
    headings
      .map((h) => {
        const text = (h.textContent || '').replace(/\s+/g, ' ').trim();
        return `<li><a href="#${h.id}">${escapeHtml(text)}</a></li>`;
      })
      .join('') +
    '</ol>';

  const desc = firstSection.querySelector('.section-desc');
  if (desc) {
    desc.insertAdjacentElement('afterend', toc);
  } else {
    const container = firstSection.querySelector('.container') || firstSection;
    container.insertBefore(toc, container.firstChild);
  }
}

// ===== «Читайте также» =====
function initRelated() {
  if (CURRENT_PAGE === 'home' || CURRENT_PAGE === 'search') return;
  const main = document.getElementById('content');
  const page = SITE_PAGES.find((p) => p.key === CURRENT_PAGE);
  if (!main || !page) return;

  const sameGroup = SITE_PAGES.filter((p) => p.key !== page.key && p.group === page.group);
  const others = SITE_PAGES.filter((p) => p.key !== page.key && p.group !== page.group);
  const picks = [...sameGroup, ...others].slice(0, 3);
  if (!picks.length) return;

  const groupOf = (p) => SITE_GROUPS.find((g) => g.id === p.group);
  const cards = picks
    .map((p) => {
      const group = groupOf(p);
      return (
        '<a class="related-card reveal" href="' + p.file + '">' +
        `<span class="related-card-tag">${escapeHtml(group ? group.title : '')}</span>` +
        `<h3>${escapeHtml(p.title)}</h3>` +
        `<p>${escapeHtml(p.short)}</p>` +
        '<span class="related-card-more">Читать <span aria-hidden="true">→</span></span>' +
        '</a>'
      );
    })
    .join('');

  const section = document.createElement('section');
  section.className = 'section related';
  section.setAttribute('aria-label', 'Читайте также');
  section.innerHTML =
    '<div class="container">' +
    '<p class="section-tag reveal">Продолжить чтение</p>' +
    '<h2 class="section-title reveal">Читайте также</h2>' +
    `<div class="related-grid">${cards}</div>` +
    '</div>';
  main.appendChild(section);
}

// ===== Кнопка «Наверх» =====
function initToTop() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'to-top';
  btn.setAttribute('aria-label', 'Наверх');
  btn.innerHTML = '<span aria-hidden="true">↑</span>';
  document.body.appendChild(btn);

  const toggle = () => {
    btn.classList.toggle('show', window.scrollY > 600);
  };
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();

  btn.addEventListener('click', () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
}

initHeaderFooter();
initBreadcrumbs();
initToc();
initRelated();
initToTop();
