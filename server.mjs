import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf'
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  let pathname = decodeURIComponent(parsedUrl.pathname);

  // Netlify functions handler
  if (pathname.startsWith('/.netlify/functions/')) {
    const fnName = pathname.replace('/.netlify/functions/', '').split('?')[0];
    const fnPath = path.join(__dirname, 'netlify', 'functions', `${fnName}.js`);
    if (fs.existsSync(fnPath)) {
      try {
        const fnModule = await import(`file://${fnPath}`);
        const handler = fnModule.handler || fnModule.default?.handler;
        if (typeof handler === 'function') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            const event = {
              httpMethod: req.method,
              headers: req.headers,
              queryStringParameters: Object.fromEntries(parsedUrl.searchParams),
              body: body || null
            };
            const result = await handler(event, {});
            res.writeHead(result.statusCode || 200, result.headers || {});
            res.end(result.body || '');
          });
          return;
        }
      } catch (err) {
        console.error('Function error:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Function execution error' }));
        return;
      }
    }
  }

  // Default to index.html for root path
  if (pathname === '/') {
    pathname = '/index.html';
  }

  let filePath = path.join(__dirname, pathname);

  // If path is a directory without trailing slash or index
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  // Append .html if extension is omitted
  if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
    filePath = `${filePath}.html`;
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html><html><head><title>404 Not Found</title></head><body style="font-family:sans-serif;text-align:center;padding:50px;"><h1>404 - Page Not Found</h1><p><a href="/">Return to Home</a></p></body></html>`);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('500 Internal Server Error');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`\n🚀 Website is running at: http://localhost:${PORT}`);
  console.log(`⚡ Ilerioluwa Electricals & Gadgets Solutions\n`);
});
