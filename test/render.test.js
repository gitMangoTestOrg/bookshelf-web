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

test('a book without author or year renders without "undefined"', () => {
  const html = renderBookList([{ id: '7', title: 'Untitled' }]);
  assert.match(html, /Untitled/);
  assert.doesNotMatch(html, /undefined/);
});

test('an empty list renders an empty list, not broken markup', () => {
  assert.equal(renderBookList([]), '<ul class="books"></ul>');
});

test('HTML in a title or author is escaped in the list and the detail', () => {
  const book = { id: '8', title: '<i>Bad</i>', author: '<img src=x>', year: 2000 };
  const list = renderBookList([book]);
  const detail = renderBookDetail(book);
  assert.doesNotMatch(list, /<i>Bad<\/i>/);
  assert.match(list, /&lt;i&gt;Bad&lt;\/i&gt;/);
  assert.doesNotMatch(detail, /<img src=x>/);
  assert.match(detail, /&lt;img src=x&gt;/);
});
