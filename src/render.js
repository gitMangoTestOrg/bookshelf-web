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
    .map((b) => `<li class="book"><span class="title">${escapeHtml(b.title)}</span> <span class="author">${escapeHtml(b.author)}</span> <span class="year">${escapeHtml(b.year)}</span></li>`)
    .join('');
  return `<ul class="books">${items}</ul>`;
}
