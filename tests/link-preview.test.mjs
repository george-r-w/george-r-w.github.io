// Link preview, favicon and project image checks. Run: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const ROOT = new URL('../', import.meta.url);
const SITE = 'https://george-r-w.github.io/';
const html = readFileSync(new URL('index.html', ROOT), 'utf8').replace(/<!--[\s\S]*?-->/g, '');

const tags = name => [...html.matchAll(new RegExp(`<${name}\\s([^>]*)>`, 'g'))]
  .map(m => Object.fromEntries([...m[1].matchAll(/([\w:-]+)="([^"]*)"/g)].map(a => [a[1], a[2]])));
const meta = Object.fromEntries(tags('meta').map(a => [a.property ?? a.name, a.content]));
const hrefs = rel => tags('link').filter(a => a.rel === rel).map(a => a.href);
const inRepo = path => existsSync(new URL(path, ROOT));

test('required preview tags are present', () => {
  for (const name of ['description', 'og:type', 'og:url', 'og:title', 'og:description', 'og:image', 'og:image:alt', 'twitter:card'])
    assert.ok(meta[name], `missing ${name}`);
});

test('preview text matches the page title and description, and names the current role', () => {
  assert.equal(meta['og:title'], html.match(/<title>(.*?)<\/title>/)[1]);
  assert.equal(meta['og:description'], meta.description);
  assert.match(meta.description, /^Research scientist at AXA/);
  assert.doesNotMatch(meta.description, /quantum computing lead/i); // that role ended in July 2024
});

test('preview image is an absolute URL to a 1200x630 PNG in the repo', () => {
  assert.ok(meta['og:image']?.startsWith(SITE));
  const png = readFileSync(new URL(meta['og:image'].slice(SITE.length), ROOT));
  assert.equal(png.toString('latin1', 1, 4), 'PNG');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  assert.deepEqual([meta['og:image:width'], meta['og:image:height']], ['1200', '630']);
});

test('canonical and og:url point at the live site', () => {
  assert.deepEqual(hrefs('canonical'), [SITE]);
  assert.equal(meta['og:url'], SITE);
});

test('icons exist', () => {
  for (const rel of ['icon', 'apple-touch-icon']) {
    assert.ok(hrefs(rel).length, `no ${rel} link`);
    for (const href of hrefs(rel)) assert.ok(inRepo(href), href);
  }
});

test('every project shows an image or demo, not placeholder text', () => {
  const isMedia = a => a.class?.split(' ').includes('media');
  assert.equal(tags('div').filter(isMedia).length, 0, 'text placeholder instead of an image');
  const images = tags('img').filter(isMedia);
  assert.ok(images.length);
  for (const { src, alt } of images) assert.ok(inRepo(src) && alt, src);
});
