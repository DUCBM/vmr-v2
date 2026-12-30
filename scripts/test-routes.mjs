import assert from 'node:assert/strict';
import { editions, primary, versionAssets } from './routes.mjs';

const bases = process.argv.slice(2);
if (!bases.length) throw Error('Pass one or more site base URLs ending in /');
let checks = 0;
for (const base of bases) {
  async function status(path, expected, destination) {
    const response = await fetch(new URL(path, base), { redirect: 'manual' });
    assert.equal(response.status, expected, base + path);
    if (destination) assert.equal(new URL(response.headers.get('location'), base).href, new URL(destination, base).href);
    await response.arrayBuffer();
    checks++;
  }
  for (const ed of editions) {
    for (const suffix of ['/', '/register/']) {
      const path = `${ed.id}/${ed.year}${suffix}`;
      await status(path, 200);
      await status(path.slice(0, -1), 301, path);
    }
  }
  for (const ed of primary) {
    await status(ed.id, 302, `${ed.id}/${ed.year}/`);
    await status(`${ed.id}/register`, 302, `${ed.id}/${ed.year}/register/`);
  }
  for (const path of ['missing', 'missing/2026/', 'nhatrang/2027/', 'danang/2099/', 'danang/2099/register/', 'danang?season=bad', 'danang/%32%30%32%37/']) {
    await status(path, 404);
  }
  await status('hue?season=2025', 302, 'hue/2025/');
  await status('danang/register?season=2027', 302, 'danang/2027/register/');
  await status('', 200);
  await status('cart', 200);
  for (const path of ['', 'cart', 'danang/2027/register/']) {
    const document = await fetch(new URL(path, base));
    assert.match(document.headers.get('cache-control') || '', /no-cache/);
    const html = await document.text();
    assert.equal(versionAssets(html), html, 'Asset versions must match current content: ' + path);
    assert.ok(/assets\/js\/[^"?]+\.js\?v=[a-f0-9]{12}/.test(html));
    assert.ok(/assets\/css\/[^"?]+\.css\?v=[a-f0-9]{12}/.test(html));
    checks++;
  }
  const script = await fetch(new URL('assets/js/data/events.data.js', base));
  assert.match(script.headers.get('cache-control') || '', /no-cache/);
  await script.arrayBuffer();
  checks++;
  const preview = await fetch(new URL('danang/2027/', base));
  assert.match(preview.headers.get('x-robots-tag') || '', /noindex/);
  await preview.arrayBuffer();
  checks++;
  const response = await fetch(new URL('sitemap.xml', base));
  assert.equal(response.status, 200);
  const xml = await response.text();
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
  assert.equal(urls.length, primary.length + 1);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.every(url => url.startsWith(base) && !url.includes('register') && !url.includes('cart')));
  for (const url of urls) await status(url, 200);
  checks++;
  console.log('PASS HTTP routes and sitemap:', base);
}
console.log(`PASS ${checks} HTTP checks`);
