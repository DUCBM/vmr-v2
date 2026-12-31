import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const batch = 'fe-nhatrang-2026-20261230';
const read = path => readFileSync(resolve(root, path), 'utf8');
const sandbox = { window: { VM: { data: {} } } };
for (const file of ['events', 'content', 'pricing', 'registration', 'runners']) {
  vm.runInNewContext(read(`assets/js/data/${file}.data.js`), sandbox, { timeout: 1000 });
}
const data = JSON.parse(JSON.stringify(sandbox.window.VM.data));

function capture(source, regex) {
  const match = source.match(regex);
  assert(match, `Source shape changed: ${regex}`);
  return match[1];
}

function literals(expression, separator) {
  const pattern = /'([^'\\]*)'/g;
  const values = [...expression.matchAll(pattern)].map(match => match[1]);
  assert(values.length > 0);
  assert(separator.test(expression.replace(pattern, '')), 'Unsupported JS literal syntax');
  return values;
}

function imageArray(file, name, count) {
  const body = capture(read(`assets/js/components/${file}`), new RegExp(`var ${name} = \\[([\\s\\S]*?)\\];`));
  const paths = literals(body, /^[\s,]*$/);
  assert.equal(paths.length, count);
  for (const path of paths) assert(existsSync(resolve(root, path)), `Missing image ${path}`);
  return paths;
}

const heroImages = imageArray('hero.js', 'SLIDE_IMAGES', 4);
const covers = imageArray('photo-gallery.js', 'GALLERY_IMAGES', 8);
const newsImages = imageArray('news-section.js', 'NEWS_IMAGES', 3);
const raceInfo = read('assets/js/components/race-info.js');
const venueBody = capture(raceInfo, /var VENUE_THUMBS = \[([\s\S]*?)\];/);
const venuePattern = /\{\s*name:\s*'([^'\\]*)',\s*img:\s*'([^'\\]*)'\s*\}/g;
const venues = [...venueBody.matchAll(venuePattern)].map(match => ({ name: match[1], img: match[2] }));
assert.equal(venues.length, 5);
assert(/^[\s,]*$/.test(venueBody.replace(venuePattern, '')));
const rules = literals(capture(raceInfo, /var RULES_RAW_HTML\s*=\s*([\s\S]*?);\s*var parsedRulesCache/), /^[\s+]*$/).join('');
assert.equal([...rules.matchAll(/<h2>/g)].length, 6);

function sponsors(file, placement, sizes, labels) {
  const source = read(`assets/js/components/${file}`);
  const pattern = /logo\(\s*'([^'\\]*)'\s*,\s*'([^'\\]*)'\s*,\s*'([^'\\]*)'\s*,\s*'([^'\\]*)'\s*\)/g;
  const calls = [...source.matchAll(pattern)];
  assert.equal(calls.length, sizes.reduce((sum, value) => sum + value, 0));
  const details = new Map([...source.matchAll(/logo\(\s*'([^'\\]*)'[^\r\n]*\)\s*\+\s*'<div>'\s*\+\s*'<div class="text-sm font-bold text-vm-ink">([^<]*)<\/div>'\s*\+\s*'<div class="text-xs text-vm-ink-subtle mt-0\.5">([^<]*)<\/div>'/g)]
    .map(match => [match[1], { title: match[2], description: match[3].replaceAll('&amp;', '&') }]));
  let group = 0;
  let boundary = sizes[0];
  return calls.map((match, index) => {
    if (index >= boundary) boundary += sizes[++group];
    return { brand: match[1], name: match[2], placement, group: labels[group], groupOrder: group + 1,
      cardTitle: details.get(match[1])?.title ?? null, description: details.get(match[1])?.description ?? null };
  });
}

const datasets = [];
function add(group, name, source, payload) {
  assert(payload !== undefined, `Missing ${name}`);
  datasets.push({ group, name, source, payload });
}
add('editions', 'EVENT_CITIES', 'assets/js/data/events.data.js', data.EVENT_CITIES);
add('editions', 'EDITIONS', 'assets/js/data/events.data.js', data.EDITIONS);
add('homepage', 'HERO_SLIDES', 'assets/js/data/content.data.js + assets/js/components/hero.js', data.HERO_SLIDES.map((row, index) => ({ ...row, image: heroImages[index] })));
add('homepage', 'ROUTE_DETAILS', 'assets/js/data/content.data.js', data.ROUTE_DETAILS);
add('homepage', 'TIMELINE_EVENTS', 'assets/js/data/events.data.js', data.TIMELINE_EVENTS);
add('homepage', 'NEWS_DATA', 'assets/js/data/content.data.js + assets/js/components/news-section.js', data.NEWS_DATA.map((row, index) => ({ ...row, image: newsImages[index] })));
add('albums', 'PHOTO_GALLERY_ITEMS', 'assets/js/data/content.data.js + assets/js/components/photo-gallery.js', data.PHOTO_GALLERY_ITEMS.map((row, index) => ({ ...row, cover: covers[index % covers.length] })));
add('sponsors', 'SPONSORS', 'assets/js/components/sponsors-section.js + assets/js/components/sponsor-sidebar.js', [
  ...sponsors('sponsors-section.js', 'section', [3, 2, 8, 6], ['Đơn vị tổ chức & Điều hành', 'Nhà tài trợ Vàng', 'Nhà tài trợ đồng hành', 'Đối tác kỹ thuật, thiết bị & du lịch']),
  ...sponsors('sponsor-sidebar.js', 'sidebar', [3, 2, 6, 4], ['Đơn vị tổ chức', 'Nhà tài trợ Vàng', 'Đồng hành', 'Thiết bị & Du lịch']),
]);
add('info', 'VENUE_THUMBS', 'assets/js/components/race-info.js', venues);
add('info', 'RULES_RAW_HTML', 'assets/js/components/race-info.js', { html: rules });
const plain = value => value.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&');
const bibPanel = capture(raceInfo, /if \(activeTab === 'bib'\) \{([\s\S]*?)if \(activeTab === 'registration-flow'\)/);
const operationsPanel = capture(raceInfo, /return \(\s*'<div class="space-y-3[^\r\n]*\r?\n[^\r\n]*Quy trình tổ chức và an toàn([\s\S]*?)\n\s*\);/);
function paragraphs(source) {
  return [...source.matchAll(/'(<p>[\s\S]*?<\/p>)'/g)].map(match => plain(match[1]));
}
const registrationSteps = literals(capture(raceInfo, /var steps = \[([^\]]+)\]/), /^[\s,]*$/);
const venueParagraphs = [...raceInfo.matchAll(/'(<p><strong class="text-vm-navy">[\s\S]*?<\/p>)'/g)].map(match => plain(match[1]));
assert.equal(venueParagraphs.length, 4);
assert.equal(paragraphs(bibPanel).length, 3);
assert.equal(paragraphs(operationsPanel).length, 3);
add('supplemental', 'INFO_PANELS', 'assets/js/components/race-info.js', [
  { code: 'venue-description', tab: 'schedule', title: 'Địa điểm tổ chức', paragraphs: venueParagraphs },
  { code: 'bib', tab: 'bib', title: 'Hướng dẫn nhận và quản lý BIB', paragraphs: paragraphs(bibPanel) },
  { code: 'registration-flow', tab: 'registration-flow', title: 'Quy trình đăng ký vé thi đấu', paragraphs: registrationSteps },
  { code: 'operations', tab: 'operations', title: 'Quy trình tổ chức và an toàn', paragraphs: paragraphs(operationsPanel) },
]);
const footer = read('assets/js/components/footer.js');
const header = read('assets/js/components/header.js');
add('supplemental', 'SITE_CONTACTS', 'assets/js/components/footer.js + assets/js/components/header.js', {
  officeAddress: capture(footer, /<span class="text-slate-300 leading-relaxed">([^<]+)<\/span>/),
  footerHotline: capture(footer, /<strong class="text-white font-mono vm-tabular">([^<]+)<\/strong>/),
  supportHotline: capture(header, /(0966 559 155)/),
  email: capture(footer, /mailto:([^"']+)/),
  appStoreUrl: null,
  googlePlayUrl: null,
});
for (const name of ['EXPO_RACEKIT_CONFIG']) add('catalog', name, 'assets/js/data/events.data.js', data[name]);
for (const name of ['PRICING_DATA', 'MERCHANDISE_ADDONS']) add('catalog', name, 'assets/js/data/pricing.data.js', data[name]);
for (const name of ['REG_DISTANCE_CARDS', 'REG_MERCHANDISE_ITEMS']) add('catalog', name, 'assets/js/data/registration.data.js', data[name]);
for (const name of ['REG_CATEGORIES', 'GROUP_DISCOUNT_TIERS', 'REG_OFFICIAL_HOTELS', 'REG_VIP_BIB_TEMPLATES', 'REG_OCCUPATIONS', 'REG_PROVINCES', 'REG_NATIONALITIES', 'REG_FPT_UNITS', 'REG_KUN_SHIRT_SIZES', 'REG_SHIRT_SIZE_CHART', 'REG_FINISHER_SIZE_CHART']) {
  add('options', name, 'assets/js/data/registration.data.js', data[name]);
}
add('results', 'MOCK_RUNNERS', 'assets/js/data/runners.data.js', data.MOCK_RUNNERS);
// This importer intentionally excludes account, identity, medical, group PIN, employee and OTP fixtures.
assert.equal(data.EDITIONS.length, 26);
assert.equal(data.HERO_SLIDES.length, 4);
assert.equal(data.PHOTO_GALLERY_ITEMS.reduce((sum, row) => sum + row.photoCount, 0), 30630);
const sqlString = value => "'" + String(value).replaceAll("'", "''") + "'";
const [mode, group] = process.argv.slice(2);
if (mode === '--sql') {
  const selected = datasets.filter(row => row.group === group);
  assert(selected.length, `Unknown group ${group}`);
  const rows = selected.map(row => `(${sqlString(batch)},${sqlString(row.name)},${sqlString(row.source)},${sqlString(JSON.stringify(row.payload))}::jsonb)`);
  console.log('insert into vm_private.vm_fe_source_datasets(batch,dataset,source_file,payload) values\n' + rows.join(',\n') + ';');
} else if (mode === '--verify-sql') {
  // PostgreSQL JSONB prints UTF-8 keys by byte length, then byte order.
  function pgJson(value) {
    if (Array.isArray(value)) return '[' + value.map(pgJson).join(', ') + ']';
    if (value !== null && typeof value === 'object') {
      const keys = Object.keys(value).sort((a, b) => Buffer.byteLength(a) - Buffer.byteLength(b) || Buffer.compare(Buffer.from(a), Buffer.from(b)));
      return '{' + keys.map(key => JSON.stringify(key) + ': ' + pgJson(value[key])).join(', ') + '}';
    }
    return JSON.stringify(value);
  }
  const rows = datasets.map(row => `(${sqlString(row.name)},${sqlString(createHash('md5').update(pgJson(row.payload)).digest('hex'))})`);
  console.log('with expected(dataset,hash) as (values\n' + rows.join(',\n') + ')\n' +
    `select e.dataset, e.hash as expected, md5(s.payload::text) as actual, e.hash = md5(s.payload::text) as matches\n` +
    `from expected e full join (select * from vm_private.vm_fe_source_datasets where batch = ${sqlString(batch)}) s using(dataset) order by dataset;`);
} else {
  assert(!mode || mode === '--check', 'Use --check, --sql <group>, or --verify-sql');
  console.log(JSON.stringify(datasets.map(row => ({ group: row.group, dataset: row.name, count: Array.isArray(row.payload) ? row.payload.length : Object.keys(row.payload).length })), null, 2));
}
