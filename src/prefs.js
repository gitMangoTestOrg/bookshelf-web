const KEY = 'bookshelf:last-query';

export function loadLastQuery(storage) {
  let raw;
  try {
    raw = storage.getItem(KEY);
  } catch {
    return '';
  }
  if (raw === null || raw === undefined) return '';
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return '';
  }
  return typeof value?.q === 'string' ? value.q : '';
}

export function saveLastQuery(storage, query) {
  try {
    storage.setItem(KEY, JSON.stringify({ q: String(query ?? '') }));
  } catch {
    // storage may be full or disabled; the query is simply not remembered
  }
}
