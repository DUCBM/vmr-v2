import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultCity, editions, primary, sitemap, versionAssets } from './scripts/routes.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ASSETS_DIR = path.resolve(__dirname, 'assets');

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
    res.end(ext === '.html'
      ? versionAssets(content.toString().replace(/<base href="[^"]*" data-vm-base\s*\/?>/, '<base href="/" data-vm-base>'))
      : content);
  });
}

function resolveRoute(urlPath) {
  let cleanPath;
  try {
    cleanPath = decodeURIComponent(String(urlPath || '/').split('?')[0]);
  } catch {
    return null;
  }

  // Normalize URL path with POSIX rules so Windows backslashes never break matching
  const normalizedUrl = path.posix.normalize(cleanPath.replace(/\\/g, '/'));

  if (normalizedUrl === '/' || normalizedUrl === '/index.html') {
    return path.join(__dirname, 'index.html');
  }
  if (normalizedUrl === '/cart' || normalizedUrl === '/cart/' || normalizedUrl === '/cart.html') {
    return path.join(__dirname, 'cart.html');
  }
  if (normalizedUrl === '/register.html') {
    return path.join(__dirname, 'register.html');
  }

  // Serve files strictly from assets/ with cross-platform traversal protection
  if (normalizedUrl.startsWith('/assets/')) {
    const relativeAssetPath = normalizedUrl.slice('/assets/'.length);
    const candidate = path.resolve(ASSETS_DIR, relativeAssetPath);
    const rel = path.relative(ASSETS_DIR, candidate);
    if (
      rel &&
      !rel.startsWith('..') &&
      !path.isAbsolute(rel) &&
      fs.existsSync(candidate) &&
      fs.statSync(candidate).isFile()
    ) {
      return candidate;
    }
    return null;
  }

  return null;
}

const server = http.createServer((req, res) => {
  const url = new URL('http://localhost' + req.url);
  if (url.pathname === '/sitemap.xml') {
    res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
    res.end(sitemap(`http://localhost:${PORT}/`));
    return;
  }
  let target = resolveRoute(req.url || '/');
  const route = url.pathname.replace(/^\/register\/?$/, `/${defaultCity}/register`)
    .match(/^\/([a-z0-9-]+)(?:\/(\d{4}))?(\/register)?\/?$/);
  if (!target && route) {
    const [, id, year, registration = ''] = route;
    const season = year ?? url.searchParams.get('season') ?? String(primary.find(ed => ed.id === id)?.year);
    const edition = editions.find(ed => ed.id === id && String(ed.year) === season);
    if (edition) {
      if (!edition.primary) res.setHeader('X-Robots-Tag', 'noindex');
      const canonical = `/${id}/${season}${registration}/`;
      if (url.pathname !== canonical || url.searchParams.has('season')) {
        url.searchParams.delete('season');
        res.writeHead(year ? 301 : 302, { Location: canonical + url.search });
        res.end();
        return;
      }
      target = path.join(__dirname, registration ? 'register.html' : 'index.html');
    }
  }
  if (!target || !fs.existsSync(target)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }
  sendFile(res, target);
});

server.listen(PORT, HOST, () => {
  console.log(`VnExpress Marathon static server running at http://${HOST}:${PORT}`);
});
