import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, renderBookList, renderBookDetail, renderStatus } from '../src/render.js';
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

test('list items link to the book', () => {
  assert.match(renderBookList(sampleBooks), /href="#\/books\/1"/);
});

test('renderBookDetail shows the book and a back link', () => {
  const html = renderBookDetail(sampleBooks[0], '#/?q=dune');
  assert.match(html, /Dune/);
  assert.match(html, /href="#\/\?q=dune"/);
});

test('renderStatus shows loading, empty and error states', () => {
  assert.match(renderStatus({ state: 'loading' }), /Loading/);
  assert.match(renderStatus({ state: 'empty' }), /No books/);
  const error = renderStatus({ state: 'error', message: 'Could not load' });
  assert.match(error, /Could not load/);
  assert.match(error, /Retry/);
});

test('renderStatus escapes the error message', () => {
  assert.doesNotMatch(renderStatus({ state: 'error', message: '<b>x</b>' }), /<b>x<\/b>/);
});
