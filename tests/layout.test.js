// Layout checks in a real browser. Run: npm install && npx playwright install chromium && npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png' };
let server, browser, url;

before(async () => {
  server = http.createServer((req, res) => {
    const name = new URL(req.url, 'http://x').pathname;
    fs.readFile(path.join(root, name === '/' ? 'index.html' : name), (err, body) => {
      res.writeHead(err ? 404 : 200, { 'Content-Type': types[path.extname(name) || '.html'] || 'application/octet-stream' });
      res.end(err ? '' : body);
    });
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  url = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

// other sites are blocked so the result depends only on this repo
async function open(width, height = 812) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
  await page.route('**/*', route => route.request().url().startsWith(url) ? route.continue() : route.abort());
  await page.goto(url);
  return page;
}
const box = (page, selector) => page.locator(selector).boundingBox();

for (const width of [320, 360, 375, 430, 768]) {
  test(`${width}px: photo is on the first screen, above the name`, async () => {
    const page = await open(width);
    const photo = await box(page, '.avatar');
    const name = await box(page, 'h1');
    assert.ok(photo.y + photo.height <= name.y, `photo at ${photo.y}, name at ${name.y}`);
    assert.ok(name.y + name.height < 812);
    await page.close();
  });

  test(`${width}px: skills and education come after experience and before the footer`, async () => {
    const page = await open(width);
    const tops = [];
    for (const s of ['#experience', '#stack', '#education', '.foot']) tops.push((await box(page, s)).y);
    assert.deepEqual(tops, [...tops].sort((a, b) => a - b));
    await page.close();
  });

  test(`${width}px: every menu item is visible without scrolling the menu`, async () => {
    const page = await open(width);
    const nav = await box(page, '.pill');
    for (const link of await page.locator('.pill a').all()) {
      const b = await link.boundingBox();
      assert.ok(b.x >= nav.x && b.x + b.width <= nav.x + nav.width, `${await link.textContent()} is cut off`);
    }
    assert.ok(nav.x >= 0 && nav.x + nav.width <= width);
    await page.close();
  });

  test(`${width}px: menu links do not leave their section under the menu`, async () => {
    const page = await open(width);
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
    for (const id of ['projects', 'writing', 'experience', 'stack']) {
      await page.click(`.pill a[href="#${id}"]`);
      const nav = await box(page, '.pill');
      const target = await box(page, `#${id}`);
      assert.ok(target.y >= nav.y + nav.height && target.y < 812, `#${id} at ${target.y}`);
    }
    await page.close();
  });
}

for (const width of [901, 1280]) {
  test(`${width}px: desktop keeps the 300px sidebar beside the content`, async () => {
    const page = await open(width, 900);
    const side = await box(page, '.side');
    const main = await box(page, '.content');
    const photo = await box(page, '.avatar');
    const foot = await box(page, '.foot');
    assert.equal(side.width, 300);
    assert.equal(main.x, side.x + 332);
    assert.equal(main.y, side.y);
    assert.equal(photo.width, 180);
    assert.equal(foot.x, main.x);
    assert.equal(foot.width, main.width);
    await page.close();
  });
}
