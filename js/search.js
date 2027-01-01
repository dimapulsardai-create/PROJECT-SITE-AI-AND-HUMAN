// ===== Клиентский поиск по статическому индексу (search-index.js) =====
(function () {
  const input = document.getElementById('searchInput');
  const resultsEl = document.getElementById('searchResults');
  const statusEl = document.getElementById('searchStatus');
  const hintEl = document.getElementById('searchHint');
  if (!input || !resultsEl || !statusEl) return;

  const INDEX = Array.isArray(window.SEARCH_INDEX) ? window.SEARCH_INDEX : [];

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Нормализация: нижний регистр, ё → е, знаки препинания → пробел.
  // Длина строки сохраняется, поэтому позиции совпадают с исходным текстом.
  function normalize(value) {
    return String(value)
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[^a-zа-я0-9]+/g, ' ');
  }

  function tokenize(query) {
    return normalize(query)
      .split(/\s+/)
      .filter((t) => t.length >= 2 || /^[a-zа-я0-9]$/.test(t) && query.trim().length > 2);
  }

  function countOccurrences(haystack, needle) {
    let count = 0;
    let pos = 0;
    while (true) {
      const idx = haystack.indexOf(needle, pos);
      if (idx === -1) break;
      count += 1;
      pos = idx + needle.length;
      if (count > 20) break;
    }
    return count;
  }

  function buildSnippet(text, tokens) {
    const norm = normalize(text);
    let pos = -1;
    for (const token of tokens) {
      const idx = norm.indexOf(token);
      if (idx !== -1 && (pos === -1 || idx < pos)) pos = idx;
    }
    if (pos === -1) pos = 0;

    let start = Math.max(0, pos - 70);
    let end = Math.min(text.length, start + 210);
    if (start > 0) {
      const space = text.indexOf(' ', start);
      if (space !== -1 && space < pos) start = space + 1;
    }
    if (end < text.length) {
      const space = text.lastIndexOf(' ', end);
      if (space > pos) end = space;
    }

    const raw = (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
    return highlight(raw, tokens);
  }

  // Экранирует HTML и подсвечивает совпадения, не ломая сущности.
  function highlight(raw, tokens) {
    if (!tokens.length) return escapeHtml(raw);
    const escapedTokens = tokens
      .slice()
      .sort((a, b) => b.length - a.length)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const rx = new RegExp('(' + escapedTokens.join('|') + ')', 'gi');
    let out = '';
    let last = 0;
    let m;
    while ((m = rx.exec(raw)) !== null) {
      if (m.index === rx.lastIndex) rx.lastIndex += 1;
      out += escapeHtml(raw.slice(last, m.index));
      out += '<mark>' + escapeHtml(m[0]) + '</mark>';
      last = m.index + m[0].length;
    }
    out += escapeHtml(raw.slice(last));
    return out;
  }

  function search(query) {
    const tokens = tokenize(query);
    if (!tokens.length) return { tokens, results: [], strict: true };

    const normalizedItems = INDEX.map((item) => ({
      item,
      headingNorm: normalize(item.t + ' ' + item.p),
      textNorm: normalize(item.x),
    }));

    function score(item, tokensList, requireAll) {
      let total = 0;
      for (const token of tokensList) {
        const inHeading = countOccurrences(item.headingNorm, token);
        const inText = countOccurrences(item.textNorm, token);
        if (requireAll && inHeading === 0 && inText === 0) return 0;
        if (inHeading === 0 && inText === 0) continue;
        total += Math.min(inHeading, 3) * 12 + Math.min(inText, 8) * 2;
        if (normalize(item.item.t).startsWith(token)) total += 10;
      }
      return total;
    }

    let strict = true;
    let scored = normalizedItems
      .map((entry) => ({ ...entry, score: score(entry, tokens, true) }))
      .filter((entry) => entry.score > 0);

    if (!scored.length) {
      strict = false;
      scored = normalizedItems
        .map((entry) => ({ ...entry, score: score(entry, tokens, false) }))
        .filter((entry) => entry.score > 0);
    }

    scored.sort((a, b) => b.score - a.score || b.textNorm.length - a.textNorm.length);
    return { tokens, results: scored.slice(0, 40), strict };
  }

  function render(query) {
    const trimmed = (query || '').trim();
    const { tokens, results, strict } = search(trimmed);

    if (!trimmed) {
      statusEl.textContent = '';
      resultsEl.innerHTML = '';
      if (hintEl) hintEl.hidden = false;
      document.title = 'Поиск по энциклопедии — НейроСвязь';
      return;
    }

    if (hintEl) hintEl.hidden = results.length > 0;

    if (!results.length) {
      statusEl.textContent = 'Ничего не найдено по запросу «' + trimmed + '».';
      resultsEl.innerHTML =
        '<div class="search-empty">' +
        'Попробуйте другое слово или более короткий запрос — например, ' +
        '<a href="search.html?q=синапс">синапс</a>, ' +
        '<a href="search.html?q=трансформер">трансформер</a> или ' +
        '<a href="search.html?q=GPU">GPU</a>. ' +
        'Можно также открыть <a href="index.html#catalog">каталог разделов</a>.' +
        '</div>';
      return;
    }

    statusEl.textContent =
      (strict ? 'Найдено' : 'Точных совпадений нет — показаны частичные результаты:') +
      ' ' + results.length +
      (results.length === 40 ? '+' : '') +
      ' — по запросу «' + trimmed + '».';

    resultsEl.innerHTML = results
      .map(({ item }) => {
        const meta = [item.g, item.p]
          .filter((value, index, arr) => value && arr.indexOf(value) === index)
          .join(' · ');
        return (
          '<a class="search-result" href="' + escapeHtml(item.u) + '">' +
          '<p class="search-result-meta">' + escapeHtml(meta) + '</p>' +
          '<h3>' + highlight(item.t, tokens) + '</h3>' +
          '<p>' + buildSnippet(item.x, tokens) + '</p>' +
          '</a>'
        );
      })
      .join('');
  }

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') || '';
  input.value = initialQuery;
  render(initialQuery);

  input.addEventListener('input', () => {
    render(input.value);
    const next = input.value.trim();
    const url = next ? 'search.html?q=' + encodeURIComponent(next) : 'search.html';
    try {
      window.history.replaceState(null, '', url);
    } catch (e) {
      // file:// в некоторых браузерах не даёт менять историю — поиск всё равно работает
    }
  });

  // Клавиша «/» фокусирует поле поиска
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    event.preventDefault();
    input.focus();
  });
})();
