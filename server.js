import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
}

function resolveRoute(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split('?')[0]);

  if (cleanPath === '/' || cleanPath === '/index.html') {
    return path.join(__dirname, 'index.html');
  }
  if (cleanPath === '/cart' || cleanPath === '/cart/' || cleanPath === '/cart.html') {
    return path.join(__dirname, 'cart.html');
  }
  if (
    cleanPath === '/register' ||
    cleanPath === '/register/' ||
    cleanPath === '/register.html' ||
    /^\/[^/]+\/register\/?$/.test(cleanPath)
  ) {
    return path.join(__dirname, 'register.html');
  }

  // Only serve assets/ and root html files safely
  const safePath = path.normalize(cleanPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const candidate = path.join(__dirname, safePath);
  if (!candidate.startsWith(__dirname)) {
    return null;
  }

  if (
    (safePath.startsWith('/assets/') || safePath.startsWith('assets/')) &&
    fs.existsSync(candidate) &&
    fs.statSync(candidate).isFile()
  ) {
    return candidate;
  }

  // City slugs like /nhatrang, /danang, /hanoi render the homepage
  if (/^\/[a-z0-9-]+\/?$/i.test(cleanPath)) {
    return path.join(__dirname, 'index.html');
  }

  return null;
}

const server = http.createServer((req, res) => {
  const target = resolveRoute(req.url || '/');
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
