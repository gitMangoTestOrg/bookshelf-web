import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageLinks } from '../src/pager.js';

const labels = (links) => links.map((l) => l.label);

test('short lists show every page with previous and next', () => {
  assert.deepEqual(labels(pageLinks({ page: 2, pages: 3 })), ['Previous', '1', '2', '3', 'Next']);
});

test('the current page is marked', () => {
  const links = pageLinks({ page: 2, pages: 3 });
  assert.equal(links.find((l) => l.current).page, 2);
});

test('long lists get an ellipsis', () => {
  assert.deepEqual(labels(pageLinks({ page: 10, pages: 20 })), ['Previous', '1', '…', '9', '10', '11', '…', '20', 'Next']);
});

test('no previous link on the first page', () => {
  assert.equal(pageLinks({ page: 1, pages: 1 }).length, 1);
});
