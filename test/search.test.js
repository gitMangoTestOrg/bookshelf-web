import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterBooks } from '../src/search.js';

const books = [
  { id: '1', title: 'Dune', author: 'Frank Herbert', year: 1965 },
  { id: '2', title: 'Neuromancer', author: 'William Gibson', year: 1984 },
];

test('a blank query keeps every book', () => {
  assert.equal(filterBooks(books, '   ').length, books.length);
});

test('matches titles ignoring case and accents', () => {
  const extra = [{ id: 'x', title: 'Café Dune', author: 'Anon', year: 1 }];
  assert.equal(filterBooks(extra, '  CAFE ').length, 1);
});

test('matches authors too', () => {
  assert.deepEqual(filterBooks(books, 'gibson').map((b) => b.title), ['Neuromancer']);
});
