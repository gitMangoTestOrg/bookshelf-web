export function parseHash(hash = '') {
  const raw = String(hash).replace(/^#/, '');
  const at = raw.indexOf('?');
  const path = at >= 0 ? raw.slice(0, at) : raw;
  const search = at >= 0 ? raw.slice(at + 1) : '';
  const detail = /^\/books\/([^/]+)$/.exec(path);
  if (detail) return { view: 'detail', id: decodeURIComponent(detail[1]) };
  const params = new URLSearchParams(search);
  const page = Number.parseInt(params.get('page') ?? '', 10);
  return {
    view: 'list',
    query: {
      q: params.get('q') ?? '',
      page: Number.isInteger(page) && page > 0 ? page : 1,
      sort: params.get('sort') ?? '',
    },
  };
}

export function formatHash(route) {
  if (route.view === 'detail') return `#/books/${encodeURIComponent(route.id)}`;
  const { q = '', page = 1, sort = '' } = route.query ?? {};
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (page > 1) params.set('page', String(page));
  if (sort) params.set('sort', sort);
  const qs = params.toString();
  return qs ? `#/?${qs}` : '#/';
}
