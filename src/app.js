import { renderBookDetail, renderBookList } from './render.js';
import { sampleBooks } from './sample-data.js';
import { filterBooks } from './search.js';
import { formatHash, parseHash } from './router.js';
import { loadLastQuery, saveLastQuery } from './prefs.js';

const hasDom = typeof document !== 'undefined';
const root = hasDom ? document.getElementById('app') : null;
const searchInput = hasDom ? document.getElementById('search') : null;

function show() {
  if (!root) return;
  const route = parseHash(location.hash);
  if (route.view === 'detail') {
    const book = sampleBooks.find((b) => b.id === route.id);
    root.innerHTML = book ? renderBookDetail(book, '#/') : '<p class="status empty">No such book.</p>';
    return;
  }
  const q = route.query.q;
  saveLastQuery(localStorage, q);
  if (searchInput) searchInput.value = q;
  root.innerHTML = renderBookList(filterBooks(sampleBooks, q));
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
