import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseHash, formatHash } from '../src/router.js';

test('an empty hash is the list with defaults', () => {
  assert.deepEqual(parseHash('#/'), { view: 'list', query: { q: '', page: 1, sort: '' } });
  assert.deepEqual(parseHash(''), { view: 'list', query: { q: '', page: 1, sort: '' } });
});

test('reads search, page and sort from the query', () => {
  assert.deepEqual(parseHash('#/?q=dune&page=2&sort=-year'), { view: 'list', query: { q: 'dune', page: 2, sort: '-year' } });
});

test('a book hash is the detail view', () => {
  assert.deepEqual(parseHash('#/books/42'), { view: 'detail', id: '42' });
});

test('anything unknown is the list', () => {
  assert.equal(parseHash('#/nope').view, 'list');
  assert.equal(parseHash('#/?page=abc').query.page, 1);
});

test('formatHash and parseHash round trip', () => {
  const list = { view: 'list', query: { q: 'le guin', page: 3, sort: 'title' } };
  assert.deepEqual(parseHash(formatHash(list)), list);
  const detail = { view: 'detail', id: 'a/b' };
  assert.deepEqual(parseHash(formatHash(detail)), detail);
  assert.equal(formatHash({ view: 'list', query: { q: '', page: 1, sort: '' } }), '#/');
});
