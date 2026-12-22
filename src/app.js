import { escapeHtml, renderBookDetail, renderBookList, renderStatus } from './render.js';
import { createApiClient } from './api.js';
import { formatHash, parseHash } from './router.js';
import { pageLinks } from './pager.js';
import { loadLastQuery, saveLastQuery } from './prefs.js';

const hasDom = typeof document !== 'undefined';
const root = hasDom ? document.getElementById('app') : null;
const searchInput = hasDom ? document.getElementById('search') : null;
const sortSelect = hasDom ? document.getElementById('sort') : null;
const apiMeta = hasDom ? document.querySelector('meta[name="api-base"]') : null;
const api = createApiClient({ baseUrl: apiMeta?.content || 'http://localhost:3000' });
let listState = { q: '', page: 1, sort: '' };

function showError(message, retry) {
  root.innerHTML = renderStatus({ state: 'error', message });
  root.querySelector('.retry')?.addEventListener('click', retry);
}

function renderPager({ q, sort }, page, pages) {
  if (pages <= 1) return '';
  const items = pageLinks({ page, pages }).map((link) => {
    if (link.page === null) return '<span class="gap">…</span>';
    const href = escapeHtml(formatHash({ view: 'list', query: { q, page: link.page, sort } }));
    return `<a href="${href}"${link.current ? ' aria-current="page"' : ''}>${escapeHtml(link.label)}</a>`;
  });
  return `<nav class="pager">${items.join(' ')}</nav>`;
}

async function showDetail(id) {
  root.innerHTML = renderStatus({ state: 'loading' });
  try {
    const book = await api.getBook(id);
    root.innerHTML = renderBookDetail(book, formatHash({ view: 'list', query: listState }));
  } catch (err) {
    showError(err.message, () => showDetail(id));
  }
}

async function show() {
  if (!root) return;
  const route = parseHash(location.hash);
  if (route.view === 'detail') return showDetail(route.id);
  const { q, page, sort } = route.query;
  listState = { q, page, sort };
  saveLastQuery(localStorage, q);
  if (searchInput) searchInput.value = q;
  if (sortSelect) sortSelect.value = sort;
  root.innerHTML = renderStatus({ state: 'loading' });
  try {
    const answer = await api.listBooks({ q, page, sort });
    const pages = Number.isInteger(answer.pages) ? answer.pages : 1;
    root.innerHTML = answer.items.length
      ? renderBookList(answer.items) + renderPager({ q, sort }, page, pages)
      : renderStatus({ state: 'empty', message: 'No books match this search.' });
  } catch (err) {
    showError(err.message, show);
  }
}

if (root) {
  if (!location.hash) {
    const last = loadLastQuery(localStorage);
    if (last) location.hash = formatHash({ view: 'list', query: { q: last } });
  }
  window.addEventListener('hashchange', show);
  searchInput?.addEventListener('input', () => {
    location.hash = formatHash({ view: 'list', query: { q: searchInput.value } });
  });
  sortSelect?.addEventListener('change', () => {
    const { q, page } = parseHash(location.hash).query;
    location.hash = formatHash({ view: 'list', query: { q, page, sort: sortSelect.value } });
  });
  show();
}
