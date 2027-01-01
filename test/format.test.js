import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatRange, formatYear } from '../src/format.js';

test('a known year is printed as it is', () => {
  assert.equal(formatYear(1965), '1965');
});

test('a year before the common era gets BC', () => {
  assert.equal(formatYear(-380), 'c. 380 BC');
});

test('a missing year reads as unknown', () => {
  assert.equal(formatYear(null), 'unknown');
});

test('a range joins both ends', () => {
  assert.equal(formatRange(1965, 1970), '1965–1970');
  assert.equal(formatRange(1965, null), '1965');
});
