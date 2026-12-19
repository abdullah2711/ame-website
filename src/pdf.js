import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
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

export function buildProfilePrintHtml({ projects, revision, updatedAt, baseUrl, profileUrl, localOrigin }) {
  const doc = profileDocument({
    projects,
    revision,
    updatedAt,
    baseUrl,
    isProduction: false,
    forPdf: true,
    mediaOrigin: localOrigin,
    profileUrl,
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
<link rel="preload" href="${localOrigin}/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${localOrigin}/fonts/barlow-condensed-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${localOrigin}/styles.css">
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
  const profileUrl = `${baseUrl}/company-profile/`;
  // Inline approved published images as data URIs so the renderer never depends on public media routes
  // and cannot fetch arbitrary URLs.
  const projectsForPdf = projects.map((p) => ({
    ...p,
    media: p.media.map((m) => {
      let dataUri = null;
      if (mediaDir && /^[a-f0-9]{32}\.webp$/.test(m.fileName)) {
        try {
          const buf = fs.readFileSync(path.join(mediaDir, m.fileName));
          dataUri = `data:image/webp;base64,${buf.toString('base64')}`;
        } catch {}
      }
      return { ...m, dataUri };
    }),
  }));
  const html = buildProfilePrintHtml({
    projects: projectsForPdf,
    revision,
    updatedAt,
    baseUrl,
    profileUrl,
    localOrigin,
  });
  const footerDate = new Date(updatedAt || Date.now()).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Karachi',
  });
  const footerTemplate = `<div style="width:100%;font-family:'Inter Tight',Arial,sans-serif;font-size:7.5pt;color:#52616a;padding:0 16mm;display:flex;justify-content:space-between;align-items:center;">
    <span>Al Mustafa Engineering / Company Profile / Revision ${revision} / ${footerDate}</span>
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
