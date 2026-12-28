// Light, dark or follow the system. The choice lives in the browser's storage.
export const THEMES = ['light', 'dark', 'system'];

const KEY = 'bookshelf.theme';

export function loadTheme(storage) {
  const stored = storage.getItem(KEY);
  return THEMES.includes(stored) ? stored : 'system';
}

export function saveTheme(storage, theme) {
  storage.setItem(KEY, theme);
}

export function nextTheme(theme) {
  const index = THEMES.indexOf(theme);
  return THEMES[(index + 1) % THEMES.length];
}
