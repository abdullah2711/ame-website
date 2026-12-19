import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { chromium } from 'playwright-core';
import { profileDocument } from './views.js';

function findChromeExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const cacheRoot = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(cacheRoot)) {
    const dirs = fs
      .readdirSync(cacheRoot)
      .filter((d) => d.startsWith('chromium'))
      .sort()
      .reverse();
    for (const dir of dirs) {
      for (const rel of [
        'chrome-headless-shell-linux64/chrome-headless-shell',
        'chrome-linux/headless_shell',
        'chrome-linux/chrome',
        'chrome-linux64/chrome',
      ]) {
        const candidate = path.join(cacheRoot, dir, rel);
        if (fs.existsSync(candidate)) return candidate;
      }
    }
  }
  for (const candidate of [
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
  ]) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

export function buildProfilePrintHtml({ projects, revision, updatedAt, baseUrl, localOrigin }) {
  const doc = profileDocument({
    projects,
    revision,
    updatedAt,
    baseUrl,
    isProduction: false,
    forPdf: true,
    mediaOrigin: localOrigin,
  });
  const updatedLabel = updatedAt || '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Al Mustafa Engineering — Company Profile</title>
<meta name="author" content="Al Mustafa Engineering">
<meta name="description" content="Company profile: capabilities and published project experience.">
<!-- generated ${updatedLabel.replaceAll('--', '')} -->
<base href="${localOrigin}/">
<link rel="preload" href="${localOrigin}/fonts/source-sans-3-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${localOrigin}/profile.css">
<link rel="stylesheet" href="${localOrigin}/print.css">
</head>
<body class="print-document">
${doc}
</body>
</html>`;
}

/**
 * Render the company profile to a real PDF from trusted local HTML.
 * Writes to a temporary file, validates it, then renames atomically to outputPath.
 */
export async function renderProfilePdf({
  projects,
  revision,
  updatedAt,
  baseUrl,
  localOrigin,
  mediaDir,
  outputPath,
  executablePath,
}) {
  const chrome = executablePath || findChromeExecutable();
  if (!chrome) throw new Error('No Chromium/Chrome executable found for PDF rendering. Set CHROME_PATH.');
  // Inline approved published images as data URIs so the renderer never depends on public media routes
  // and cannot fetch arbitrary URLs.
  const publicDir = fileURLToPath(new URL('../public/', import.meta.url));
  const jpegData = async (filename, maxWidth = 1500) => {
    const image = await sharp(filename).rotate().resize({ width: maxWidth, withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 87, mozjpeg: true }).toBuffer();
    return `data:image/jpeg;base64,${image.toString('base64')}`;
  };
  const projectsForPdf = await Promise.all(projects.map(async (p) => ({
    ...p,
    media: await Promise.all(p.media.map(async (m) => {
      let dataUri = null;
      if (mediaDir && /^[a-f0-9]{32}\.webp$/.test(m.fileName)) {
        try {
          dataUri = await jpegData(path.join(mediaDir, m.fileName), 1400);
        } catch {}
      }
      return { ...m, dataUri };
    })),
  })));
  let html = buildProfilePrintHtml({
    projects: projectsForPdf,
    revision,
    updatedAt,
    baseUrl,
    localOrigin,
  });
  // JPEG streams dramatically reduce generated PDF size compared with decoded WebP bitmaps.
  // Inline the fixed local brochure photographs and font; no remote requests or opaque-origin font issue.
  const fixedAssets = [...new Set([...html.matchAll(/src="(\/assets\/(?:photography|leadership)\/[a-z0-9-]+\.webp)"/g)].map(m => m[1]))];
  for (const asset of fixedAssets) {
    const data = await jpegData(path.join(publicDir, asset.slice(1)));
    html = html.replaceAll(`src="${asset}"`, `src="${data}"`);
  }

  const textFont = fs.readFileSync(path.join(publicDir, 'fonts/source-sans-3-latin-wght-normal.woff2')).toString('base64');
  const displayFont = fs.readFileSync(path.join(publicDir, 'fonts/inter-tight-latin.woff2')).toString('base64');
  html = html.replace('</head>', `<style>@font-face{font-family:'AME PDF Text';src:url(data:font/woff2;base64,${textFont}) format('woff2');font-style:normal;font-weight:200 900;font-display:block}@font-face{font-family:'AME PDF Display';src:url(data:font/woff2;base64,${displayFont}) format('woff2');font-style:normal;font-weight:100 900;font-display:block}.print-document .brochure{--brochure-font:'AME PDF Text',Arial,sans-serif;--brochure-display:'AME PDF Display',Arial,sans-serif}</style></head>`);
  const footerDate = new Date(updatedAt || Date.now()).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Karachi',
  });
  const footerTemplate = `<div style="width:100%;font-family:'Source Sans 3',Arial,sans-serif;font-size:7.5pt;color:#52616a;padding:0 16mm;display:flex;justify-content:space-between;align-items:center;">
    <span>Al Mustafa Engineering · Company Profile · Revision ${revision} · ${footerDate}</span>
    <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
  </div>`;
  const headerTemplate = '<span></span>';

  const tmpPath = `${outputPath}.tmp-${process.pid}-${Date.now()}`;
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: chrome,
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
    });
    const context = await browser.newContext({ bypassCSP: false });
    const page = await context.newPage();
    // Allow only local application assets for PDF rendering; abort any unexpected external requests.
    const allowedOrigin = new URL(localOrigin).origin;
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (url.startsWith('data:') || url.startsWith('about:') || url.startsWith('blob:')) {
        return route.continue();
      }
      try {
        if (new URL(url).origin === allowedOrigin) return route.continue();
      } catch {}
      return route.abort();
    });
    await page.setContent(html, { waitUntil: 'load', timeout: 30000 });
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      await Promise.all(
        Array.from(document.images).map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
              })
        )
      );
    });
    await page.pdf({
      path: tmpPath,
      format: 'A4',
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate,
      footerTemplate,
      margin: { top: '15mm', bottom: '18mm', left: '15mm', right: '15mm' },
      timeout: 60000,
    });
    const buf = fs.readFileSync(tmpPath);
    if (buf.length < 1000 || buf.subarray(0, 5).toString('latin1') !== '%PDF-') {
      throw new Error('Generated PDF failed validation');
    }
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.renameSync(tmpPath, outputPath);
    return { bytes: buf.length, chrome };
  } catch (err) {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch {}
    throw err;
  } finally {
    if (browser) {
      try {
        await browser.close();
      } catch {}
    }
  }
}
