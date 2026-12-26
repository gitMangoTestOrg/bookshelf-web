import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTheme, saveTheme, nextTheme } from '../src/theme.js';

function memory() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => { data.set(key, String(value)); },
  };
}

test('follows the system when nothing is stored', () => {
  assert.equal(loadTheme(memory()), 'system');
});

test('reads back the saved theme', () => {
  const storage = memory();
  saveTheme(storage, 'dark');
  assert.equal(loadTheme(storage), 'dark');
});

test('cycles through light, dark and system', () => {
  assert.equal(nextTheme('light'), 'dark');
  assert.equal(nextTheme('dark'), 'system');
  assert.equal(nextTheme('system'), 'light');
});

test('an unknown stored value falls back to system', () => {
  const storage = memory();
  storage.setItem('bookshelf.theme', 'purple');
  assert.equal(loadTheme(storage), 'system');
});
