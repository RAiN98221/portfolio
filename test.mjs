import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { test } from 'node:test';
import './build.mjs';

const html = await readFile('dist/index.html', 'utf8');

test('renders the work-first layout and two illustrative projects', () => {
  const sections = [...html.matchAll(/<section id="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(sections, ['home', 'work', 'approach', 'contact']);
  assert.equal((html.match(/class="project"/g) ?? []).length, 2);
  assert.equal((html.match(/Illustrative workflow/g) ?? []).length, 2);
  assert.equal((html.match(/Solution concept/g) ?? []).length, 2);
  assert.match(html, /AI Quality, Evaluation &amp; Governance/);
  assert.match(html, /Enterprise AI Assistants &amp; Copilots/);
});

test('all fragment links and local images resolve', async () => {
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${id}"`), id);
  }
  for (const [, path] of html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)) {
    await access(`dist/${path}`);
  }
});

test('draft does not offer an unconfigured delivery channel', () => {
  assert.match(html, /Contact is currently unavailable/);
  assert.match(html, /noindex, nofollow/);
  assert.doesNotMatch(html, /<form\b|mailto:/);
});
