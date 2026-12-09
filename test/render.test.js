import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, renderBookList } from '../src/render.js';
import { sampleBooks } from '../src/sample-data.js';

test('escapeHtml escapes markup characters', () => {
  assert.equal(escapeHtml(`<a href="x">&'</a>`), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;');
});

test('renderBookList lists every sample book', () => {
  const html = renderBookList(sampleBooks);
  assert.match(html, /^<ul class="books">/);
  assert.equal(html.split('<li').length - 1, 6);
  assert.match(html, /Dune/);
  assert.match(html, /1965/);
});
