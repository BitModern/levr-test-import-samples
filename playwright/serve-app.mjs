// Serves the practice sign-in page in ../app on 127.0.0.1 for the tests.
// Playwright starts it through `webServer` in playwright.config.ts.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const port = Number(process.argv[2] ?? 4173);
const page = new URL('../app/index.html', import.meta.url);

createServer(async (req, res) => {
  if (req.url !== '/' && req.url !== '/index.html') {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(await readFile(page));
}).listen(port, '127.0.0.1');
