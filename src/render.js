export function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderBookList(books) {
  const items = books
    .map((b) => `<li class="book"><a href="#/books/${escapeHtml(encodeURIComponent(b.id))}"><span class="title">${escapeHtml(b.title)}</span></a> <span class="author">${escapeHtml(b.author)}</span> <span class="year">${escapeHtml(b.year)}</span></li>`)
    .join('');
  return `<ul class="books">${items}</ul>`;
}

export function renderBookDetail(book, backHash = '#/') {
  return `<article class="book-detail">
  <p><a href="${escapeHtml(backHash)}">Back to the list</a></p>
  <h2>${escapeHtml(book.title)}</h2>
  <p class="author">${escapeHtml(book.author)}</p>
  <p class="year">${escapeHtml(book.year)}</p>
</article>`;
}

export function renderStatus({ state, message = '' }) {
  if (state === 'loading') return '<p class="status loading">Loading…</p>';
  if (state === 'empty') return `<p class="status empty">${escapeHtml(message || 'No books found.')}</p>`;
  if (state === 'error') return `<div class="status error"><p>${escapeHtml(message)}</p><button type="button" class="retry">Retry</button></div>`;
  return '';
}
