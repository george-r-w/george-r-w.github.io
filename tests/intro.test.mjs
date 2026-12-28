// Run with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const text = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const hero = html.match(/<header class="hero"[\s\S]*?<\/header>/)[0];
const tagline = hero.match(/<p class="type" aria-label="([^"]*)"><span id="typed"[^>]*>([^<]*)</);
const intro = [...hero.matchAll(/<p class="lede">([\s\S]*?)<\/p>/g)].map((m) => text(m[1])).join(' ');

test('tagline gives the current role, not the one that ended in July 2024', () => {
  assert.match(tagline[2], /Research scientist at AXA/);
  assert.doesNotMatch(tagline[2], /quantum computing lead/i);
});

test('screen readers get the same tagline as the typed one', () => {
  assert.equal(tagline[1], tagline[2]);
});

test('intro leads with the insurance result, then research, then quantum', () => {
  const order = [/8-figure cost improvements across 3 insurance entities/, /first-author paper/, /founded AXA's global quantum computing effort/]
    .map((r) => intro.search(r));
  assert.ok(order.every((i) => i >= 0), `missing from intro: ${order}`);
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});

test('intro does not suggest job hunting or present C++ as a skill', () => {
  assert.doesNotMatch(`${tagline[2]} ${intro}`, /open to|looking for|seeking|available for|hire|C\+\+/i);
});

test('arXiv paper is first in the publications list', () => {
  const papers = html.match(/<h3>Papers[\s\S]*?<\/ul>/)[0];
  assert.match(papers.match(/<li>[\s\S]*?<\/li>/)[0], /arxiv\.org\/abs\/2504\.16530/);
});
