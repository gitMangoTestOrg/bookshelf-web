function fold(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

export function filterBooks(books, query) {
  const q = fold(String(query ?? '').trim());
  if (!q) return books;
  return books.filter((b) => fold(b.title).includes(q) || fold(b.author).includes(q));
}
