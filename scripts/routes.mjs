import { readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

// Read the same local data module as the browser, without loading the UI.
const data = {};
const source = new URL('../assets/js/data/events.data.js', import.meta.url);
runInNewContext(readFileSync(source, 'utf8'), { window: { VM: { data } } });
export const editions = data.EDITIONS;
export const primary = editions.filter(ed => ed.primary);
export const defaultCity = primary.find(ed => ed.active).id;

export function sitemap(base) {
  const paths = ['', ...primary.map(ed => `${ed.id}/${ed.year}/`)];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map(path => `  <url><loc>${new URL(path, base).href.replaceAll('&', '&amp;')}</loc></url>`),
    '</urlset>', '',
  ].join('\n');
}

export function versionAssets(html) {
  return html.replace(/((?:src|href)=")(assets\/[^"?]+\.(?:js|css))(?:\?v=[a-f0-9]+)?(")/g,
    (_, prefix, asset, suffix) => {
      const bytes = readFileSync(new URL('../' + asset, import.meta.url));
      const version = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
      return prefix + asset + '?v=' + version + suffix;
    });
}

function groupYears(list) {
  const years = new Map();
  for (const { id, year } of list) {
    if (!/^[a-z0-9-]+$/.test(id) || !/^\d{4}$/.test(year)) throw Error('Invalid edition');
    if (!years.has(year)) years.set(year, []);
    years.get(year).push(id);
  }
  return Array.from(years, ([year, ids]) => [year, ids.join('|')]);
}

function apacheRules(basePath) {
  const cities = primary.map(ed => ed.id).join('|');
  const routes = groupYears(editions).map(([year, ids]) => `(?:${ids})/${year}`).join('|');
  const previews = groupYears(editions.filter(ed => !ed.primary)).map(([year, ids]) => `(?:${ids})/${year}`).join('|');
  return [
    '# BEGIN generated editions',
    `RewriteBase ${basePath}`,
    '# Regenerate with node scripts/routes.mjs <absolute-site-base>',
    'RewriteCond %{THE_REQUEST} \\s/+[^?\\s]*% [NC]',
    `RewriteRule ^(?:${routes}|(?:${cities}))(?:/register)?/?$ - [R=404,L]`,
    `RewriteRule ^register/?$ ${defaultCity}/register [L]`,
    'RewriteCond %{QUERY_STRING} (?:^|&)season=([0-9]{4})(?:&|$)',
    `RewriteRule ^(${cities})/register/?$ $1/%1/register/ [R=302,L,QSD]`,
    'RewriteCond %{QUERY_STRING} (?:^|&)season=([0-9]{4})(?:&|$)',
    `RewriteRule ^(${cities})/?$ $1/%1/ [R=302,L,QSD]`,
    'RewriteCond %{QUERY_STRING} (?:^|&)season(?:=|&|$)',
    `RewriteRule ^(${cities})(/register)?/?$ - [R=404,L]`,
    ...groupYears(primary).map(([year, ids]) => `RewriteRule ^(${ids})(/register)?/?$ $1/${year}$2/ [R=302,L]`),
    `RewriteRule ^((?:${routes})(?:/register)?)$ $1/ [R=301,L]`,
    `RewriteRule ^(?:${previews})/$ - [E=VM_PREVIEW:1]`,
    `RewriteRule ^(?:${routes})/register/$ register.html [END]`,
    `RewriteRule ^(?:${routes})/$ index.html [END]`,
    '<IfModule mod_headers.c>',
    '  Header always set X-Robots-Tag "noindex" env=VM_PREVIEW',
    '  Header always set X-Robots-Tag "noindex" env=REDIRECT_VM_PREVIEW',
    '</IfModule>',
    '# END generated editions',
  ].map(line => `  ${line}`).join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const base = new URL(process.argv[2]);
  if (!/^https?:$/.test(base.protocol) || !base.href.endsWith('/') || base.search || base.hash || base.username || base.password) {
    throw Error('Expected an absolute site URL ending in /');
  }
  const config = new URL('../.htaccess', import.meta.url);
  const original = readFileSync(config, 'utf8');
  const section = /  # BEGIN generated editions[\s\S]*?  # END generated editions/;
  if (!section.test(original)) throw Error('Missing edition markers');
  writeFileSync(config, original.replace(section, () => apacheRules(base.pathname)));
  writeFileSync(new URL('../sitemap.xml', import.meta.url), sitemap(base));
  for (const name of ['index.html', 'register.html', 'cart.html']) {
    const file = new URL('../' + name, import.meta.url);
    const html = readFileSync(file, 'utf8');
    writeFileSync(file, versionAssets(html.replace(/<base href="[^"]*" data-vm-base\s*\/?>/,
      `<base href="${base.pathname}" data-vm-base />`)));
  }
}
