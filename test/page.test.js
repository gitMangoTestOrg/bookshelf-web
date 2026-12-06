import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');

test('index.html has the #app mount point and loads src/app.js', () => {
  const html = read('../index.html');
  assert.match(html, /id="app"/);
  assert.match(html, /<script[^>]+type="module"[^>]+src="src\/app\.js"/);
  assert.ok(fs.existsSync(new URL('../src/app.js', import.meta.url)));
});
