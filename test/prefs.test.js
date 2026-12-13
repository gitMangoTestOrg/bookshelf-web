import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadLastQuery, saveLastQuery } from '../src/prefs.js';

function memory() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
}

test('saves and loads the last query', () => {
  const s = memory();
  saveLastQuery(s, 'dune');
  assert.equal(loadLastQuery(s), 'dune');
});

test('an empty storage reads as an empty query', () => {
  assert.equal(loadLastQuery(memory()), '');
});

test('a storage that throws reads as an empty query', () => {
  const broken = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); } };
  assert.equal(loadLastQuery(broken), '');
  assert.doesNotThrow(() => saveLastQuery(broken, 'x'));
});

test('a corrupt stored value reads as an empty query', () => {
  const s = memory();
  s.setItem('bookshelf:last-query', '{not json');
  assert.equal(loadLastQuery(s), '');
});
