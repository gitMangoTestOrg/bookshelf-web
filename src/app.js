import { renderBookDetail, renderBookList, renderStatus } from './render.js';
import { createApiClient } from './api.js';
import { formatHash, parseHash } from './router.js';
import { loadLastQuery, saveLastQuery } from './prefs.js';

const hasDom = typeof document !== 'undefined';
const root = hasDom ? document.getElementById('app') : null;
const searchInput = hasDom ? document.getElementById('search') : null;
const apiMeta = hasDom ? document.querySelector('meta[name="api-base"]') : null;
const api = createApiClient({ baseUrl: apiMeta?.content || 'http://localhost:3000' });

function showError(message, retry) {
  root.innerHTML = renderStatus({ state: 'error', message });
  root.querySelector('.retry')?.addEventListener('click', retry);
}

async function showDetail(id) {
  root.innerHTML = renderStatus({ state: 'loading' });
  try {
    const book = await api.getBook(id);
    root.innerHTML = renderBookDetail(book, '#/');
  } catch (err) {
    showError(err.message, () => showDetail(id));
  }
}

async function show() {
  if (!root) return;
  const route = parseHash(location.hash);
  if (route.view === 'detail') return showDetail(route.id);
  const q = route.query.q;
  saveLastQuery(localStorage, q);
  if (searchInput) searchInput.value = q;
  root.innerHTML = renderStatus({ state: 'loading' });
  try {
    const { items } = await api.listBooks({ q });
    root.innerHTML = items.length
      ? renderBookList(items)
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
  show();
}
