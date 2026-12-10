import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApiClient, ApiError } from '../src/api.js';

function fakeFetch(status, body, calls = []) {
  return async (url) => {
    calls.push(url);
    return {
      ok: status >= 200 && status < 300,
      status,
      text: async () => body,
      json: async () => JSON.parse(body),
    };
  };
}

test('listBooks leaves out empty params', async () => {
  const calls = [];
  const api = createApiClient({ baseUrl: 'http://api.test/', fetch: fakeFetch(200, '{"items":[]}', calls) });
  await api.listBooks({ q: '', page: 2 });
  assert.equal(calls[0], 'http://api.test/books?page=2');
});

test('listBooks with no params calls /books', async () => {
  const calls = [];
  const api = createApiClient({ baseUrl: 'http://api.test', fetch: fakeFetch(200, '{"items":[]}', calls) });
  await api.listBooks();
  assert.equal(calls[0], 'http://api.test/books');
});

test('getBook returns the parsed book', async () => {
  const api = createApiClient({ baseUrl: 'http://api.test', fetch: fakeFetch(200, '{"id":"1","title":"Dune"}') });
  assert.equal((await api.getBook('1')).title, 'Dune');
});

test('an error body becomes an ApiError with its code and message', async () => {
  const api = createApiClient({ baseUrl: 'http://api.test', fetch: fakeFetch(404, '{"error":{"code":"not_found","message":"No such book"}}') });
  await assert.rejects(api.getBook('9'), (e) => e instanceof ApiError && e.status === 404 && e.code === 'not_found' && e.message === 'No such book');
});

test('a non-JSON error gets a fallback message', async () => {
  const api = createApiClient({ baseUrl: 'http://api.test', fetch: fakeFetch(500, 'Internal') });
  await assert.rejects(api.getBook('1'), (e) => e instanceof ApiError && e.status === 500 && e.message === 'Request failed with status 500');
});
