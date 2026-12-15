// Régénère les CV PDF (public/cv/bernard-arroues-cv-fr.pdf et -en.pdf) à partir de la page /cv.
// Usage : npm run cv:pdf   (construit le site avec le pack actif, puis imprime la page /cv avec Chromium)
// Nécessite Playwright : npm i -D playwright && npx playwright install chromium
const { execSync } = require('node:child_process');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const out = path.join(root, 'public', 'cv');

execSync('npx astro build', { cwd: root, stdio: 'inherit', env: { ...process.env, PACK: 'recrutement' } });
fs.mkdirSync(out, { recursive: true });

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = path.join(dist, decodeURIComponent(req.url.split('?')[0]));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] ?? 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

server.listen(0, async () => {
  const { port } = server.address();
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try {
    for (const lang of ['fr', 'en']) {
      const page = await browser.newPage();
      await page.emulateMedia({ colorScheme: 'light' });
      await page.addInitScript(() => localStorage.setItem('theme', 'light'));
      await page.goto(`http://localhost:${port}${lang === 'fr' ? '' : '/en'}/cv/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(out, `bernard-arroues-cv-${lang}.pdf`);
      await page.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true });
      console.log('✓', path.relative(root, file));
    }
  } finally {
    await browser.close();
    server.close();
  }
});
