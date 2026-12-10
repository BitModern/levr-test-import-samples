// Serves the practice sign-in page in ../app on 127.0.0.1 for the tests.
// Playwright starts it through `webServer` in playwright.config.ts.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const port = Number(process.argv[2] ?? 4173);
// Read the page once at startup: if ../app is missing, the server stops here
// with a clear error instead of failing every request.
const html = await readFile(new URL('../app/index.html', import.meta.url));

createServer((req, res) => {
  if (req.url !== '/' && req.url !== '/index.html') {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(html);
}).listen(port, '127.0.0.1');
