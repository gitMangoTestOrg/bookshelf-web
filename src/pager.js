function visiblePages(page, pages) {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const wanted = new Set([1, pages, page - 1, page, page + 1]);
  return [...wanted].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
}

export function pageLinks({ page, pages }) {
  const links = [];
  if (page > 1) links.push({ page: page - 1, label: 'Previous', current: false });
  let last = 0;
  for (const n of visiblePages(page, pages)) {
    if (n - last > 1) links.push({ page: null, label: '…', current: false });
    links.push({ page: n, label: String(n), current: n === page });
    last = n;
  }
  if (page < pages) links.push({ page: page + 1, label: 'Next', current: false });
  return links;
}
