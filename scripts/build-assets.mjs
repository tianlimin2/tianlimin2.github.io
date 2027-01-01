/**
 * Runs in CI after `astro build`:
 *   1. serves dist/ locally
 *   2. prints /cv/ to dist/cv.pdf (A4, with page numbers)
 *   3. screenshots every /og/<key>/ page to dist/og/<key>.png (1200×630)
 *   4. sanity-checks the output
 * Any failure exits non-zero, so the deploy is skipped and the live site stays as it was.
 */
import { createServer } from 'node:http';
import { mkdir, readdir, readFile, rm, rmdir, stat } from 'node:fs/promises';
import { dirname, extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const DIST = join(process.cwd(), 'dist');
const PORT = 4322;
const BASE = `http://localhost:${PORT}`;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.pdf': 'application/pdf',
};

async function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  let full = normalize(join(DIST, clean));
  if (!full.startsWith(DIST)) return null;
  try {
    if ((await stat(full)).isDirectory()) full = join(full, 'index.html');
    await stat(full);
    return full;
  } catch {
    return null;
  }
}

const server = createServer(async (req, res) => {
  const file = await resolveFile(req.url ?? '/');
  if (!file) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
  res.end(await readFile(file));
});

await new Promise((resolve) => server.listen(PORT, resolve));

const manifest = JSON.parse(await readFile(join(DIST, 'og', 'manifest.json'), 'utf8'));
const browser = await chromium.launch();
let failed = false;

try {
  /* ---- 1. CV PDF ---- */
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto(`${BASE}/cv/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  const safeName = String(manifest.name).replace(/[<>&"]/g, '');
  const pdf = await page.pdf({
    path: join(DIST, 'cv.pdf'),
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;font-size:8px;font-family:sans-serif;color:#666;text-align:center;">${safeName} — Curriculum Vitae · <span class="pageNumber"></span> / <span class="totalPages"></span></div>`,
  });
  console.log(`✔ cv.pdf (${Math.round(pdf.length / 1024)} KB)`);
  if (errors.length) {
    console.error('✖ JavaScript errors on /cv/:', errors);
    failed = true;
  }
  await page.close();

  /* ---- 2. Share images ---- */
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const key of manifest.keys) {
    const response = await og.goto(`${BASE}/og/${key}/`, { waitUntil: 'networkidle' });
    if (!response || !response.ok()) {
      console.error(`✖ /og/${key}/ returned ${response?.status()}`);
      failed = true;
      continue;
    }
    await og.evaluate(() => document.fonts.ready);
    const out = join(DIST, 'og', `${key}.png`);
    await mkdir(dirname(out), { recursive: true });
    await og.screenshot({ path: out });
    console.log(`✔ og/${key}.png`);
  }
  await og.close();

  /* ---- 3. Smoke test: key pages render and have no JS errors ---- */
  const check = await browser.newPage();
  const pageErrors = [];
  check.on('pageerror', (err) => pageErrors.push(err.message));
  for (const path of ['/', '/research/', '/publications/', '/cv/', '/blog/', '/now/', '/about/', '/impressum/', '/privacy/']) {
    const response = await check.goto(`${BASE}${path}`, { waitUntil: 'networkidle' });
    const h1 = await check.locator('h1').count();
    if (!response?.ok() || h1 === 0) {
      console.error(`✖ ${path}: status ${response?.status()}, h1 count ${h1}`);
      failed = true;
    } else {
      console.log(`✔ ${path}`);
    }
  }
  if (pageErrors.length) {
    console.error('✖ JavaScript errors:', pageErrors);
    failed = true;
  }
  await check.close();

  /* ---- 4. Remove temporary OG HTML helper pages & manifest (keep only PNGs) ---- */
  await rm(join(DIST, 'og', 'manifest.json'), { force: true });
  for (const key of manifest.keys) {
    const htmlDir = join(DIST, 'og', key);
    await rm(join(htmlDir, 'index.html'), { force: true });
    try {
      const remaining = await readdir(htmlDir);
      if (remaining.length === 0) await rmdir(htmlDir);
    } catch {
      /* directory already absent or non-empty */
    }
  }
  console.log('✔ cleaned temporary OG helper pages');
} finally {
  await browser.close();
  server.close();
}

if (failed) {
  console.error('Asset generation failed — the site will NOT be deployed.');
  process.exit(1);
}
console.log('All assets generated.');
