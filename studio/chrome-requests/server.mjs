import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const assets = new Map([
  ['/', ['index.html', 'text/html']],
  ['/app.js', ['app.js', 'text/javascript']],
  ['/inspector', ['inspector.html', 'text/html']],
  ['/inspector.js', ['inspector.js', 'text/javascript']],
  ['/capture.json', ['capture.json', 'application/json']],
]);
const pageFiles = new Map(await Promise.all([...assets].map(async ([route, [file, type]]) => [
  route, { type, body: await readFile(new URL(file, import.meta.url)) },
])));
createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method !== 'GET') return res.writeHead(405, { Allow: 'GET' }).end();
  if (url.pathname === '/api/stock') {
    const available = url.searchParams.get('item') === 'available';
    const body = available ? { stock: 7 } : { error: 'Product archived' };
    return res.writeHead(available ? 200 : 404, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify(body));
  }
  const asset = pageFiles.get(url.pathname);
  if (asset) return res.writeHead(200, { 'Content-Type': asset.type + '; charset=utf-8' }).end(asset.body);
  res.writeHead(404).end();
}).listen(4330, '0.0.0.0');
