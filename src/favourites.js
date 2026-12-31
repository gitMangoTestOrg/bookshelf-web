// Favourite books, kept as a JSON array of ids in the given storage.
const KEY = 'bookshelf.favourites';

export function favouritesOver(storage) {
  function read() {
    try {
      const ids = JSON.parse(storage.getItem(KEY) || '[]');
      return Array.isArray(ids) ? ids : [];
    } catch {
      return [];
    }
  }

  function write(ids) {
    storage.setItem(KEY, JSON.stringify(ids));
  }

  return {
    list: () => read(),
    has: (id) => read().includes(id),
    toggle(id) {
      const ids = read();
      const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
      write(next);
      return next;
    },
  };
}
