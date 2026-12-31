import { test } from 'node:test';
import assert from 'node:assert/strict';
import { favouritesOver } from '../src/favourites.js';

function memory(initial = null) {
  const data = new Map();
  if (initial !== null) data.set('bookshelf.favourites', initial);
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => { data.set(key, String(value)); },
  };
}

test('starts empty', () => {
  assert.deepEqual(favouritesOver(memory()).list(), []);
});

test('toggle adds and then removes an id', () => {
  const favs = favouritesOver(memory());
  favs.toggle('dune');
  assert.equal(favs.has('dune'), true);
  favs.toggle('dune');
  assert.equal(favs.has('dune'), false);
});

test('a broken stored value reads as empty', () => {
  assert.deepEqual(favouritesOver(memory('{not json')).list(), []);
});
