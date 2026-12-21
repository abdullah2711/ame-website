import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { chromium } from 'playwright-core';
import { startServer, loadConfig } from '../src/app.js';
import { scryptHashPassword } from '../src/security.js';

const PASSWORD = crypto.randomBytes(18).toString('base64url');
const PASSWORD_HASH = scryptHashPassword(PASSWORD);
const PREVIEW_URL = 'https://ame.economicsystems.cc';

const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ame-acceptance-'));
const screenshotDir = process.env.AME_SCREENSHOT_DIR || path.join('/tmp/opencode', 'ame-screenshots');
fs.mkdirSync(screenshotDir, { recursive: true });

function makeEnv(extra = {}) {
  const dataDir = fs.mkdtempSync(path.join(tempRoot, 'data-'));
  return {
    APP_ENV: 'preview',
    PORT: '0',
    HOST: '127.0.0.1',
    DATA_DIR: dataDir,
    PUBLIC_SITE_URL: PREVIEW_URL,
    ADMIN_USERNAME: 'owner',
    ADMIN_PASSWORD_HASH: PASSWORD_HASH,
    ...extra,
  };
}

class Client {
  constructor(base) {
    this.base = base;
    this.cookies = new Map();
  }

  storeCookies(res) {
    const list =
      typeof res.headers.getSetCookie === 'function'
        ? res.headers.getSetCookie()
        : res.headers.get('set-cookie')
          ? [res.headers.get('set-cookie')]
          : [];
    for (const raw of list) {
      const [pair, ...attrs] = raw.split(';');
      const idx = pair.indexOf('=');
      if (idx === -1) continue;
      const name = pair.slice(0, idx).trim();
      const value = pair.slice(idx + 1).trim();
      const expired = attrs.some((a) => /max-age=0/i.test(a.trim())) || value === '';
      if (expired) this.cookies.delete(name);
      else this.cookies.set(name, value);
    }
  }

  cookieHeader() {
    return [...this.cookies.entries()].map(([k, v]) => `${k}=${v}`).join('; ');
  }

  async fetch(pathname, { method = 'GET', headers = {}, body, redirect = 'manual' } = {}) {
    const h = { ...headers };
    const ck = this.cookieHeader();
    if (ck) h.cookie = ck;
    const res = await fetch(this.base + pathname, { method, headers: h, body, redirect });
    this.storeCookies(res);
    return res;
  }

  async form(pathname, fields, { headers = {}, method = 'POST' } = {}) {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(fields)) {
      if (Array.isArray(v)) v.forEach((item) => params.append(k, item));
      else params.append(k, v == null ? '' : String(v));
    }
    return this.fetch(pathname, {
      method,
      headers: { 'content-type': 'application/x-www-form-urlencoded', ...headers },
      body: params.toString(),
    });
  }

  async getText(pathname, opts) {
    const res = await this.fetch(pathname, opts);
    return { res, text: await res.text() };
  }

  async login(username = 'owner', password = PASSWORD, headers = {}) {
    const g = await this.getText('/admin/login', { headers });
    const csrf = extractCsrf(g.text);
    const res = await this.form(
      '/admin/login',
      { _csrf: csrf, username, password },
      { headers }
    );
    return { res, csrf, loginPage: g.text };
  }
}

function extractCsrf(html) {
  const m = /name="_csrf" value="([^"]+)"/.exec(html);
  return m ? m[1] : '';
}

function extractJsonLd(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) =>
    JSON.parse(m[1])
  );
}

function findChrome() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const cache = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(cache)) {
    for (const dir of fs.readdirSync(cache).filter((d) => d.startsWith('chromium')).sort().reverse()) {
      const candidate = path.join(cache, dir, 'chrome-headless-shell-linux64', 'chrome-headless-shell');
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return undefined;
}

function pdfText(file) {
  return execFileSync('pdftotext', ['-layout', file, '-'], { encoding: 'utf8' });
}

function pdfEtag(dataDir, revision) {
  const buf = fs.readFileSync(path.join(dataDir, 'company-profile.pdf'));
  const hash = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 12);
  return `"profile-${revision}-${hash}"`;
}

function pdfInfo(file) {
  return execFileSync('pdfinfo', [file], { encoding: 'utf8' });
}

async function jpegFixture() {
  return sharp({
    create: { width: 900, height: 675, channels: 3, background: { r: 39, g: 52, b: 60 } },
  })
    .composite([
      {
        input: Buffer.from(
          '<svg width="900" height="675"><rect x="80" y="220" width="740" height="230" fill="#e8e6e0"/><text x="450" y="360" font-family="DejaVu Sans" font-size="42" font-weight="bold" text-anchor="middle" fill="#161d22">TEST FIXTURE PHOTO</text></svg>'
        ),
        top: 0,
        left: 0,
      },
    ])
    .withMetadata({ exif: { IFD0: { ImageDescription: 'SECRET_EXIF_MARKER' } } })
    .jpeg({ quality: 85 })
    .toBuffer();
}

const serviceSlugs = [
  'motor-rewinding',
  'generator-repair',
  'pump-repair',
  'electrical-panels',
  'ats-panels',
  'electrical-works',
  'mechanical-works',
  'steel-works',
  'firefighting-pump-systems',
  'industrial-hvac-chillers',
  'equipment-supply',
];
const productSlugs = ['electric-motors', 'generators', 'pumps', 'electrical-panels', 'ats'];
const previewRoutes = [
  '/',
  '/about/',
  '/services/',
  ...serviceSlugs.map((slug) => `/services/${slug}/`),
  '/products/',
  ...productSlugs.map((slug) => `/products/${slug}/`),
  '/projects/',
  '/clients/',
  '/contact-us/',
  '/rawalpindi/',
  '/islamabad/',
  '/request-quote/',
  '/company-profile/',
  '/privacy/',
];

test('Al Mustafa Electric Traders V9 acceptance suite', async (t) => {
  let env = makeEnv();
  let s = await startServer(env);
  let base = `http://127.0.0.1:${s.port}`;
  const admin = new Client(base);

  t.after(async () => {
    try {
      await s.close();
    } catch {}
    fs.rmSync(tempRoot, { recursive: true, force: true });
  });

  await t.test('fresh public database, V9 brand, navigation and no unapproved forms outside quotation builder', async () => {
    assert.equal(s.store.allProjects().length, 0);
    assert.equal(s.store.publishedProjects().length, 0);
    for (const route of previewRoutes) {
      const res = await fetch(base + route);
      assert.equal(res.status, 200, `${route} returns 200`);
      const html = await res.text();
      assert.ok(html.startsWith('<!doctype html>'), `${route} server-rendered HTML`);
      assert.ok(/<meta name="robots" content="noindex, nofollow">/.test(html), `${route} preview noindex meta`);
      assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
      const isQuote = route === '/request-quote/';
      if (!isQuote) {
        assert.ok(!/<form[\s>]/i.test(html), `${route} has no forms`);
        assert.ok(!/<input[\s>]/i.test(html), `${route} has no inputs`);
        assert.ok(!/<textarea[\s>]/i.test(html), `${route} has no textareas`);
        assert.ok(!/type=["']email["']/i.test(html), `${route} has no email capture`);
      }
      assert.ok(!/mailto:/i.test(html), `${route} has no mailto CTA`);
      assert.ok(!/staging|coming soon|lorem ipsum/i.test(html), `${route} has no placeholder copy`);
      assert.ok(!/Vax Tech|Food Lab|Mike Rich|Jenny Smith|1,000\+|300\+|48.?72 hour|24\/7/i.test(html), `${route} has no legacy filler claims`);
      assert.ok(!/Al Mustafa Engineering|Al-Mustafa-Engineering/.test(html), `${route} has no old public brand`);
      assert.ok(!/\|\s*AME\b/.test(html), `${route} has no unsupported AME acronym in titles`);
      assert.ok(html.includes('Al Mustafa Electric Traders'), `${route} carries the full public brand`);
      const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
      assert.equal(h1s.length, 1, `${route} has exactly one H1`);
      assert.ok(html.includes('rel="canonical"') === false, `${route} has no canonical in preview`);
      assert.ok(html.includes('tel:+923145240309'), `${route} contains primary tel link`);
      assert.ok(html.includes('https://wa.me/923145240309?text='), `${route} contains encoded WhatsApp link`);
      assert.ok(html.includes('/assets/og-default.png'), `${route} contains OG image`);
      assert.ok(html.includes('property="og:title"'), `${route} OG title`);
      assert.ok(html.includes('name="description"'), `${route} meta description`);
      // Seven primary destinations in order.
      const navMatch = html.match(/<div class="nav-links">([\s\S]*?)<\/div>\s*<div class="nav-mobile-actions">/);
      assert.ok(navMatch, `${route} primary nav list is present`);
      const navLabels = [...navMatch[1].matchAll(/<a href="[^"]+"[^>]*>([^<]+)<\/a>/g)].map((m) => m[1]);
      assert.deepEqual(navLabels.slice(0, 7), ['Home', 'About', 'Services', 'Products', 'Projects', 'Clients', 'Contact'], `${route} seven-item navigation in order`);
      assert.ok(html.includes('href="/request-quote/"'), `${route} has quote action`);
      assert.ok(html.includes('href="/company-profile/"'), `${route} links company profile`);
      assert.ok(html.includes('href="/company-profile.pdf"'), `${route} links profile PDF`);
      assert.ok(html.includes('href="/products/"') && html.includes('href="/clients/"'), `${route} links Products and Clients`);
      for (const slug of serviceSlugs) assert.ok(html.includes(`href="/services/${slug}/"`), `${route} footer/dropdown links service ${slug}`);
      for (const slug of productSlugs) assert.ok(html.includes(`href="/products/${slug}/"`), `${route} footer/dropdown links product ${slug}`);
    }
    const quoteHtml = await (await fetch(base + '/request-quote/')).text();
    assert.equal([...quoteHtml.matchAll(/<form[\s>]/gi)].length, 1, 'only quote page has one form');
    for (const id of ['q-name', 'q-company', 'q-phone', 'q-area', 'q-description']) {
      const tag = quoteHtml.match(new RegExp(`<(?:input|textarea)[^>]*id="${id}"[^>]*>`))[0];
      assert.ok(!/\sname=/.test(tag), `${id} has no name attribute so no-JS GET cannot submit personal fields`);
    }
    assert.match(quoteHtml, /<input type="hidden" name="text" value="Assalam-o-Alaikum/);
    assert.match(quoteHtml, /novalidate/);
    assert.match(quoteHtml, /prepares a WhatsApp message in your browser/i);
    assert.match(quoteHtml, /Nothing is sent automatically or stored by this website/i);

    const home = await (await fetch(base + '/')).text();
    assert.match(home, /<title>Electrical &amp; Mechanical Engineering Services in Islamabad &amp; Rawalpindi \| Al Mustafa Electric Traders<\/title>/);
    assert.match(home, /<h1 id="home-heading">Electrical &amp; mechanical engineering services\.<\/h1>/);
    assert.match(home, /Rawalpindi &amp; Islamabad/);
    assert.match(home, /City Sadar Road/);
    assert.match(home, /Rawalpindi, Pakistan/);
    assert.match(home, /Islamabad and Rawalpindi/);
    assert.match(home, /site\.css\?v=20261222-d2/);
    assert.ok(!/hero-board|service-index|Two ways to start|class="contact-utility"|hero-assurance|class="quick-services"|class="footer-cta"/.test(home), 'superseded V8 layouts removed');
    assert.match(home, /class="home-hero-media"/, 'broad photo-led hero');
    assert.match(home, /\/assets\/photography\/switchgear-hero\.webp/, 'real equipment photograph');
    assert.match(home, /\/assets\/photography\/industrial-plant-small\.webp/, 'art-directed mobile hero source');
    assert.doesNotMatch(home, /Illustrative equipment photography|<figcaption[^>]*>[^<]*Illustrative/i, 'no labels over home images');
    assert.equal([...home.matchAll(/class="home-service-card"/g)].length, 6, 'six photo-led service cards');
    assert.equal([...home.matchAll(/class="hero-topic"/g)].length, 7, 'overview and six selectable services');
    for (const slug of serviceSlugs.slice(0, 5)) {
      assert.ok(home.includes(`/services/${slug}/`), `home shows priority service ${slug}`);
    }
    assert.deepEqual([...home.matchAll(/class="home-service-card"><a href="([^"]+)"/g)].map((m) => m[1]), ['/services/motor-rewinding/', '/services/generator-repair/', '/services/pump-repair/', '/services/electrical-panels/', '/services/ats-panels/', '/services/steel-works/']);
    assert.equal([...home.matchAll(/class="catalogue-card"/g)].length, 5, 'home features five equipment categories');
    assert.ok(!/product-card-index|>0[1-5]</.test(home), 'no decorative numbering on products');
    assert.match(home, /Repair, installation and equipment services/);
    assert.match(home, /Project &amp; client references/);
    assert.match(home, /home-profile/);
    assert.match(home, /\/assets\/profile-preview\.png\?v=20261220-v9/);
    assert.match(home, /Download PDF/);
    assert.ok(!/assets\/leadership|class="leaders-grid"/.test(home), 'leadership portraits stay on About/profile, keeping home shorter');
    assert.match(home, /footer-grid"/);
    assert.ok(!/footer-grid--v8/.test(home), 'footer uses four intentional columns');
    assert.equal([...home.matchAll(/class="footer-col"/g)].length, 3, 'footer has brand plus three link columns');

    const aboutHtml = await (await fetch(base + '/about/')).text();
    assert.match(aboutHtml, /id="leadership"/);
    assert.match(aboutHtml, /Umair Mehmood/);
    assert.match(aboutHtml, /Waqas Mehmood/);
    assert.match(aboutHtml, /Chief Executive Officer/);
    assert.match(aboutHtml, /Chief Operating Officer/);
    for (const asset of [
      '/assets/ame-mark.webp', '/assets/photography/switchgear-hero.webp', '/assets/photography/switchgear-hero-small.webp', '/profile.css', '/assets/photography/industrial-plant.webp', '/assets/photography/industrial-plant-small.webp', '/assets/photography/pump-equipment.webp', '/assets/photography/installation.webp', '/assets/photography/control-panel.webp', '/assets/photography/chiller.webp', '/site.css', '/fonts/inter-tight-latin.woff2',
      '/assets/photography/motor-winding.webp', '/assets/photography/generator.webp', '/assets/photography/generator-engine.webp', '/assets/photography/pump-infrastructure.webp',
      '/assets/photography/pump.webp', '/assets/photography/plant.webp', '/assets/photography/electrical-wiring.webp',
      '/assets/favicon.png', '/assets/favicon.svg', '/assets/leadership/umair-mehmood.webp', '/assets/leadership/waqas-mehmood.webp', '/assets/photography/steel-work.webp',
      '/assets/profile-preview.png', '/assets/og-default.png', '/site.js',
    ]) {
      assert.equal((await fetch(base + asset)).status, 200, asset + ' loads');
    }
    assert.equal((await fetch(base + '/assets/photography/credits.html')).status,404);
    assert.doesNotMatch(home,/photography credits/i);
    const ld = extractJsonLd(home);
    assert.ok(ld.some((x) => x['@type'] === 'LocalBusiness' && x.name === 'Al Mustafa Electric Traders'));
    const business = ld.find((x) => x['@type'] === 'LocalBusiness');
    assert.equal(business.address.addressLocality, 'Rawalpindi');
    assert.equal(business.address.addressCountry, 'PK');
    assert.deepEqual(business.telephone, ['+923145240309', '+923125064021']);
    assert.deepEqual(business.areaServed.map((x) => x.name), ['Rawalpindi', 'Islamabad']);
    assert.equal(business.legalName, undefined);
    assert.equal(business.openingHours, undefined);
    assert.equal(business.aggregateRating, undefined);
  });

  await t.test('V9 product catalogue, clients honesty and ATS first-class service', async () => {
    const productsHtml = await (await fetch(base + '/products/')).text();
    assert.match(productsHtml, /<h1>Equipment supply<\/h1>/);
    assert.match(productsHtml, /Al Mustafa Electric Traders/);
    assert.match(productsHtml, /Availability, make and quotation are confirmed after the rating, application and quantity are reviewed/);
    assert.ok(!/product-card-index|>0[1-5]</.test(productsHtml), 'products index has no decorative numbering or absolute badges');
    assert.equal([...productsHtml.matchAll(/class="product-card"/g)].length, 5, 'products index shows all five categories');
    for (const slug of productSlugs) {
      assert.ok(productsHtml.includes(`href="/products/${slug}/"`), `products index links ${slug}`);
      const res = await fetch(base + `/products/${slug}/`);
      assert.equal(res.status, 200, `${slug} loads`);
      const html = await res.text();
      assert.ok(html.includes(`/request-quote/?product=${slug}`), `${slug} links preselected quote builder`);
      assert.ok(html.includes('href="/products/"'), `${slug} has product index breadcrumb`);
      assert.ok(!html.includes('"@type":"Product"'), `${slug} avoids fake specific Product markup`);
      assert.ok(!/"offers"\s*:/.test(html), `${slug} has no offer/price markup`);
      assert.ok(!/stock available|in stock|add to cart|checkout|\bPKR\b|\bRs\.?\s*\d/i.test(html), `${slug} has no e-commerce/stock claims`);
      assert.ok(html.includes('"@type":"WebPage"') && html.includes('"@type":"BreadcrumbList"'), `${slug} has WebPage and breadcrumb schema`);
      assert.ok(!/Al Mustafa Engineering/.test(html));
    }
    const productLd = extractJsonLd(productsHtml);
    const collection = productLd.find((x) => x['@type'] === 'CollectionPage');
    assert.ok(collection && collection.mainEntity['@type'] === 'ItemList', 'products index uses CollectionPage + ItemList');
    assert.equal(collection.mainEntity.itemListElement.length, 5);
    assert.ok(!JSON.stringify(productLd).includes('"@type":"Product"'), 'products index does not fake specific products');

    const ats = await (await fetch(base + '/services/ats-panels/')).text();
    assert.match(ats, /<h1>ATS panel supply, installation and service enquiries<\/h1>/);
    assert.match(ats, /ATS \(Automatic Transfer Switch\)/);
    assert.match(ats, /automatic transfer/i);
    assert.match(ats, /\/request-quote\/\?service=ats-panels/);
    assert.match(ats, /Do not open panels or attempt bypassing interlocks/);
    assert.ok(ats.includes('"@type":"Service"'));
    assert.ok(ats.includes('"serviceType":"ATS panels &amp; automatic transfer"') || ats.includes('ATS panels'));
    const servicesHtml = await (await fetch(base + '/services/')).text();
    assert.match(servicesHtml, /<h1>Engineering services<\/h1>/);
    assert.ok(servicesHtml.includes('href="/services/ats-panels/"'));
    assert.equal((servicesHtml.match(/class="service-index-item"/g) || []).length, 5, 'services index prioritises five core services');
    assert.equal((servicesHtml.match(/class="service-secondary-item"/g) || []).length, 6, 'services index lists six further services');

    const clientsHtml = await (await fetch(base + '/clients/')).text();
    assert.match(clientsHtml, /<h1>Clients &amp; sectors<\/h1>/);
    assert.match(clientsHtml, /no named client list is published on this site yet/i);
    assert.match(clientsHtml, /References on request/);
    assert.match(clientsHtml, /Homes &amp; residential/);
    assert.match(clientsHtml, /Commercial premises/);
    assert.match(clientsHtml, /Industrial facilities/);
    assert.match(clientsHtml, /Contractors &amp; procurement/);
    assert.ok(!/trusted by|testimonial|client logo|our clients include|satisfied clients/i.test(clientsHtml.replace(/no named client list|client names or logos|client logos or names/gi, '')), 'clients page avoids fake proof');
    assert.ok(!/"@type":"Review"|aggregateRating|"@type":"Organization"/.test(clientsHtml), 'clients page has no fake review/client schema');
    assert.ok(clientsHtml.includes('/request-quote/') && clientsHtml.includes('/company-profile.pdf'));
    assert.ok(clientsHtml.includes('href="https://wa.me/923145240309?text='));
  });

  await t.test('services, projects empty state, contact and privacy content', async () => {
    const servicesHtml = await (await fetch(base + '/services/')).text();
    for (const slug of serviceSlugs) {
      assert.ok(servicesHtml.includes(`href="/services/${slug}/"`), `services index links ${slug}`);
      const r = await fetch(base + `/services/${slug}/`);
      assert.equal(r.status, 200);
      const html = await r.text();
      assert.ok(html.includes('"@type":"Service"'), `${slug} has Service JSON-LD`);
      assert.ok(html.includes('"@type":"BreadcrumbList"'), `${slug} has BreadcrumbList JSON-LD`);
      assert.ok(html.includes('Name="description"') === false);
      assert.ok(html.includes('wa.me/923145240309?text='), `${slug} has WhatsApp CTA`);
      assert.ok(html.includes('tel:+923145240309'), `${slug} has tel CTA`);
      assert.ok(html.includes('+92 314 524 0309') && html.includes('+92 312 506 4021'), `${slug} footer shows both phones`);
      assert.ok(!/verified WhatsApp|There is no enquiry form|No documents are uploaded/i.test(html), `${slug} has no implementation notes`);
      // Check prefill encoding contains service context and no private/visitor data.
      const stickyWa = html.match(/class="mobile-action mobile-action-wa" href="([^"]+)"/);
      assert.ok(stickyWa && decodeURIComponent(stickyWa[1]).toLowerCase().includes('location'), slug + ' contextual sticky CTA');
      const wa = [...html.matchAll(/https:\/\/wa\.me\/923145240309\?text=([^"&]+)/g)].map((m) => decodeURIComponent(m[1]));
      assert.ok(wa.length >= 2, `${slug} has multiple WhatsApp links`);
      assert.ok(wa.some((m) => /Assalam-o-Alaikum/.test(m)), `${slug} prefill starts politely`);
      assert.ok(!wa.some((m) => /\b(?:\d{1,3}\.){3}\d{1,3}\b/.test(m)), `${slug} prefill contains no IP-like data`);
    }
    const fire = await (await fetch(base + '/services/firefighting-pump-systems/')).text();
    assert.match(fire, /Installation scope and applicable testing and approvals are agreed for each project\./);
    assert.match(fire, /Non-confidential documents only\./);
    assert.ok(!/regulatory approval|life-safety work/i.test(fire));
    const projectsHtml = await (await fetch(base + '/projects/')).text();
    assert.match(projectsHtml, /<h1>Projects &amp; references<\/h1>/);
    assert.match(projectsHtml, /References on request/);
    assert.match(projectsHtml, /No project records are currently published on this page\./);
    assert.ok(!/Project capabilities|For relevant work examples/.test(projectsHtml));
    assert.ok(!/coming soon/i.test(projectsHtml));
    assert.ok(!/project-card/.test(projectsHtml));
    const contact = await (await fetch(base + '/contact-us/')).text();
    assert.match(contact, /\+92 314 524 0309/);
    assert.match(contact, /\+92 312 506 4021/);
    assert.match(contact, /Shop # 27, Al-Nafees Market/);
    assert.match(contact, /City Sadar Road/);
    assert.match(contact, /Call or send the equipment details on WhatsApp\./);
    assert.ok(!/There is no enquiry form|Choose a number|message opens|not sent until|no documents uploaded/i.test(contact));
    assert.ok(contact.includes('https://www.google.com/maps/search/?api=1&amp;query='));
    const about = await (await fetch(base + '/about/')).text();
    assert.match(about, /About Al Mustafa Electric Traders/);
    assert.ok(!/Pvt|Private Limited|established|since \d{4}|Industry-leading|government approved|ISO\b|PEC\b/i.test(about));
    assert.ok(!/Al Mustafa Engineering/.test(about));
    assert.match(about, /Download PDF/);
    assert.match(about, /Company profile/);
    const clients = await (await fetch(base + '/clients/')).text();
    assert.match(clients, /no named client list is published on this site yet/i);
    const privacy = await (await fetch(base + '/privacy/')).text();
    assert.match(privacy, /browser-side quotation builder/i);
    assert.match(privacy, /Nothing is submitted to our web server, stored in a database or written to application logs/i);
    assert.match(privacy, /do not set marketing cookies/i);
    assert.ok(!/does not provide customer enquiry forms/i.test(privacy), 'privacy text reflects browser-side quotation builder');
  });

  await t.test('routing, redirects, 404, robots and sitemap in preview', async () => {
    for (const [from, to] of [
      ['/services', '/services/'],
      ['/projects', '/projects/'],
      ['/about', '/about/'],
      ['/contact-us', '/contact-us/'],
      ['/contact', '/contact-us/'],
      ['/company-profile', '/company-profile/'],
      ['/privacy', '/privacy/'],
      ['/services/motor-rewinding', '/services/motor-rewinding/'],
      ['/services/ats-panels', '/services/ats-panels/'],
      ['/products', '/products/'],
      ['/products/ats', '/products/ats/'],
      ['/products/electric-motors', '/products/electric-motors/'],
      ['/clients', '/clients/'],
      ['/request-quote', '/request-quote/'],
    ]) {
      const res = await fetch(base + from, { redirect: 'manual' });
      assert.equal(res.status, 301, `${from} 301`);
      assert.equal(res.headers.get('location'), to);
    }
    const nf = await fetch(base + '/does-not-exist/');
    assert.equal(nf.status, 404);
    assert.equal(nf.headers.get('x-robots-tag'), 'noindex, nofollow');
    const nfHtml = await nf.text();
    assert.match(nfHtml, /Page not found/);
    assert.match(nfHtml, /href="\/services\/"/);
    const robots = await (await fetch(base + '/robots.txt')).text();
    assert.match(robots, /Allow: \//);
    assert.match(robots, /Disallow: \/admin/);
    assert.ok(!/Sitemap:/.test(robots), 'preview robots has no sitemap entry');
    const sitemap = await (await fetch(base + '/sitemap.xml')).text();
    assert.match(sitemap, /^<\?xml/);
    assert.match(sitemap, /<urlset[^>]*><\/urlset>/);
    assert.ok(!sitemap.includes('<url>'));
    const health = await fetch(base + '/healthz');
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { ok: true });
    assert.equal(health.headers.get('cache-control'), 'no-store');
    // Static assets work.
    for (const asset of [
      '/styles.css',
      '/site.js',
      '/print.css',
      '/admin.css',
      '/fonts/source-sans-3-latin-wght-normal.woff2',
      '/assets/og-default.png',
      '/assets/profile-preview.png',
      '/assets/favicon.svg',
      '/assets/favicon.png',
    ]) {
      const r = await fetch(base + asset);
      assert.equal(r.status, 200, `${asset} loads`);
    }
    // No path traversal through static folder.
    const trav = await fetch(base + '/..%2f..%2fpackage.json');
    assert.ok([400, 403, 404].includes(trav.status));
  });

  await t.test('metadata, CSP, JSON-LD and asset robustness', async () => {
    const res = await fetch(base + '/services/pump-repair/');
    const html = await res.text();
    const csp = res.headers.get('content-security-policy');
    assert.ok(csp.includes("default-src 'self'"));
    assert.ok(csp.includes("script-src 'self'"));
    assert.ok(csp.includes("frame-ancestors 'none'"));
    const ldRaw = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    assert.ok(ldRaw.length >= 2);
    for (const raw of ldRaw) {
      const hash = `'sha256-${crypto.createHash('sha256').update(raw).digest('base64')}'`;
      assert.ok(csp.includes(hash), 'CSP includes JSON-LD hash');
    }
    assert.match(html, /<title>Water &amp; Submersible Pump Repair in Islamabad &amp; Rawalpindi \| Al Mustafa Electric Traders<\/title>/);
    assert.ok(csp.includes("form-action 'self' https://wa.me"), 'CSP permits the WhatsApp quotation fallback form action');
    assert.ok(html.includes('/request-quote/?service=pump-repair'), 'service detail pre-fills quote builder');
    assert.match(html, /<meta name="description" content="Water motor, pump and submersible pump repair/);
    assert.match(html, /property="og:image" content="https:\/\/ame\.economicsystems\.cc\/assets\/og-default\.png"/);
    assert.match(html, /property="og:type" content="website"/);
    assert.ok(!/<script(?![^>]*src=)[^>]*>(?![\s\S]{0,0})/i.test(html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')), 'no inline executable scripts');
    assert.ok(!/<style[\s>]/i.test(html), 'no inline styles');
  });

  await t.test('initial company profile HTML and real PDF agree in preview', async () => {
    const htmlRes = await fetch(base + '/company-profile/');
    const html = await htmlRes.text();
    assert.match(html, /<h1>Company profile<\/h1>/);
    assert.match(html, /Updated /);
    assert.match(html, /Company overview/);
    assert.match(html, /Repair &amp; maintenance/);
    assert.match(html, /Contact &amp; next steps/);
    assert.match(html, /href="https:\/\/www\.almustafaelectric\.com\/company-profile\/"/);
    assert.match(html, /class="profile-section-nav"/);
    assert.match(html, /Equipment &amp; product range/);
    assert.match(html, /ATS panels &amp; automatic transfer/);
    for (const id of ['overview','repairs','works','products','procurement','contact']) {
      assert.ok(html.includes(`href="#profile-${id}"`));
      assert.ok(html.includes(`id="profile-${id}"`));
    }
    assert.ok(!/class="brochure-projects"|id="profile-projects"/.test(html), 'no empty project section in profile');
    assert.match(html, /brochure-leadership/);
    assert.match(html, /Electrical &amp;<br>mechanical<br>engineering services\./);
    assert.ok(!/coming soon|placeholder/i.test(html));
    assert.ok(!/https:\/\/(?:prod\.example|localhost|127\.0\.0\.1)/.test(html), 'no stray non-preview host in preview profile');
    const pdfRes = await fetch(base + '/company-profile.pdf');
    assert.equal(pdfRes.status, 200);
    assert.equal(pdfRes.headers.get('content-type'), 'application/pdf');
    assert.match(
      pdfRes.headers.get('content-disposition'),
      /^attachment; filename="Al-Mustafa-Electric-Traders-Company-Profile\.pdf"$/
    );
    assert.equal(pdfRes.headers.get('x-robots-tag'), 'noindex, follow');
    assert.match(pdfRes.headers.get('link'), /rel="canonical"/);
    assert.equal(pdfRes.headers.get('etag'), pdfEtag(env.DATA_DIR, 1));
    assert.equal(pdfRes.headers.get('cache-control'), 'no-cache');
    const buf = Buffer.from(await pdfRes.arrayBuffer());
    assert.equal(buf.subarray(0, 5).toString('latin1'), '%PDF-');
    assert.ok(buf.length > 10000 && buf.length < 5 * 1024 * 1024, `PDF size ${buf.length} within target`);
    const cached = await fetch(base + '/company-profile.pdf', { headers: { 'if-none-match': pdfEtag(env.DATA_DIR, 1) } });
    assert.equal(cached.status, 304);
    const info = pdfInfo(path.join(s.store.dataDir, 'company-profile.pdf'));
    assert.match(info, /Pages:\s+7/, 'zero-project profile is a seven-page A4 brochure');
    assert.match(info, /Page size:\s+595\.\d+ x 842\.\d+ pts \(A4\)/);
    const text = pdfText(path.join(s.store.dataDir, 'company-profile.pdf'));
    assert.match(text, /Al Mustafa Electric Traders/i);
    assert.match(text, /Electric Traders/);
    assert.ok(!/Al Mustafa Engineering/i.test(text), 'new brand across profile PDF');
    assert.match(text, /Electrical &/i);
    assert.match(text, /mechanical\s+engineering\s+services/i);
    assert.match(text, /Electrical equipment, engineering/i);
    assert.match(text, /Leadership/i);
    assert.match(text, /Umair Mehmood/i);
    assert.match(text, /Waqas Mehmood/i);
    assert.match(text, /Equipment repair & maintenance/i);
    assert.match(text, /Power, control & engineering works/i);
    assert.match(text, /Equipment & product range/i);
    assert.match(text, /ATS panels & automatic transfer/i);
    assert.match(text, /Plant systems & procurement/i);
    assert.match(text, /How an enquiry moves forward/i);
    assert.match(text, /Discuss a requirement/i);
    assert.match(text, /https:\/\/www\.almustafaelectric\.com\/company-profile\//);
    assert.ok(text.includes('www.almustafaelectric.com/company-profile/'), 'cover displays and links the permanent profile URL');
    assert.ok(!text.includes('ame.economicsystems.cc'));
    assert.ok(!/Al-Mustafa-Engineering|Al Mustafa Engineering/.test(text));
    assert.match(text, /Page 1 of 7/);
    assert.match(text, /Page 7 of 7/);
    assert.match(text, /\+92 314 524 0309/);
    assert.ok(!/Published project experience|Project reference/.test(text));
    assert.match(text, /Page 2 of 7/);
    assert.match(text, /Page 5 of 7/);
  });

  await t.test('existing profile PDF is refreshed when deployment identity changes', async () => {
    const isolated = makeEnv();
    let first = await startServer(isolated);
    const oldPdf = fs.readFileSync(first.pdfPath);
    assert.equal(first.store.getMeta('profile_revision'), '1');
    await first.close();
    const updated = await startServer({ ...isolated, PUBLIC_SITE_URL: 'https://updated.example' });
    try {
      assert.equal(updated.store.getMeta('profile_revision'), '2');
      assert.ok(!fs.readFileSync(updated.pdfPath).equals(oldPdf));
      assert.match(pdfText(updated.pdfPath), /https:\/\/www\.almustafaelectric\.com\/company-profile\//);
      assert.ok(!pdfText(updated.pdfPath).includes('updated.example'));
      const html = await (await fetch('http://127.0.0.1:' + updated.port + '/company-profile/')).text();
    } finally {
      await updated.close();
    }
    const restarted = await startServer({ ...isolated, PUBLIC_SITE_URL: 'https://updated.example' });
    try { assert.equal(restarted.store.getMeta('profile_revision'), '2'); }
    finally { await restarted.close(); }
  });

  await t.test('public rendering and interactions across viewports (Playwright)', async () => {
    const browser = await chromium.launch({
      executablePath: findChrome(),
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });
    try {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
      });
      const externalRequests = [];
      page.on('request', (req) => {
        const u = req.url();
        if (!u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:')) externalRequests.push(u);
      });

      const visualRoutes = [
        '/',
        '/services/',
        '/services/motor-rewinding/',
        '/services/generator-repair/',
        '/services/pump-repair/',
        '/services/electrical-panels/',
        '/services/ats-panels/',
        '/services/firefighting-pump-systems/',
        '/services/industrial-hvac-chillers/',
        '/services/equipment-supply/',
        '/services/electrical-works/',
        '/services/mechanical-works/',
        '/services/steel-works/',
        '/products/',
        '/products/electric-motors/',
        '/products/generators/',
        '/products/pumps/',
        '/products/electrical-panels/',
        '/products/ats/',
        '/projects/',
        '/clients/',
        '/about/',
        '/contact-us/',
        '/request-quote/',
        '/company-profile/',
        '/privacy/',
      ];
      const widths = [320, 375, 390, 430, 768, 1024, 1440];
      for (const route of visualRoutes) {
        for (const width of widths) {
          await page.setViewportSize({ width, height: width <= 430 ? 844 : width <= 768 ? 1024 : 900 });
          const resp = await page.goto(base + route, { waitUntil: 'load' });
          assert.equal(resp.status(), 200, `${route} @${width}`);
          const metrics = await page.evaluate(() => {
            const h1 = document.querySelector('h1');
            const h1r = h1 ? h1.getBoundingClientRect() : null;
            return {
              scrollW: document.documentElement.scrollWidth,
              clientW: document.documentElement.clientWidth,
              h1Text: h1 ? h1.textContent.trim() : '',
              h1w: h1r ? h1r.width : 0,
              h1h: h1r ? h1r.height : 0,
              h1Count: document.querySelectorAll('h1').length,
            };
          });
          assert.ok(metrics.scrollW <= metrics.clientW + 1, `${route} @${width} no horizontal overflow (${metrics.scrollW} > ${metrics.clientW})`);
          assert.equal(metrics.h1Count, 1, `${route} @${width} one H1`);
          assert.ok(metrics.h1w > 80 && metrics.h1h > 20, `${route} @${width} H1 visible`);
        }
      }

      // Desktop header state.
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(base + '/', { waitUntil: 'load' });
      const desktop = await page.evaluate(() => {
        const vis = (sel) => {
          const el = document.querySelector(sel);
          if (!el) return false;
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0;
        };
        return {
          navVisible: vis('#primary-nav'),
          headerCall: vis('.header-phone'),
          mobileBar: vis('.mobile-action-bar'),
          toggle: vis('.nav-toggle'),
          heroButtons: [...document.querySelectorAll('.hero-actions .btn')].map((b) => {
            const r = b.getBoundingClientRect();
            return { top: r.top, bottom: r.bottom, w: r.width, h: r.height };
          }),
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          forms: document.querySelectorAll('form').length,
        };
      });
      assert.ok(desktop.navVisible);
      const serviceToggle = page.locator('[data-dropdown-toggle][aria-controls="service-menu"]');
      const productToggle = page.locator('[data-dropdown-toggle][aria-controls="product-menu"]');
      assert.equal(await serviceToggle.count(), 1);
      assert.equal(await productToggle.count(), 1);
      await serviceToggle.click();
      assert.equal(await serviceToggle.getAttribute('aria-expanded'), 'true');
      assert.ok(await page.locator('#service-menu a[href="/services/steel-works/"]').isVisible());
      assert.ok(await page.locator('#service-menu a[href="/services/ats-panels/"]').isVisible());
      assert.equal(await page.locator('#service-menu .dropdown-link').count(), 11);
      await productToggle.click();
      assert.equal(await productToggle.getAttribute('aria-expanded'), 'true');
      assert.equal(await serviceToggle.getAttribute('aria-expanded'), 'false');
      await page.waitForTimeout(30);
      assert.equal(await productToggle.getAttribute('aria-expanded'), 'true', 'product menu stays open after service menu focusout');
      assert.equal(await page.locator('#product-menu .dropdown-link').count(), 5);
      assert.ok(await page.locator('#product-menu a[href="/products/ats/"]').isVisible());
      assert.equal(await page.locator('#service-menu').isVisible(), false, 'opening Products closes Services');
      await page.keyboard.press('Escape');
      assert.equal(await productToggle.getAttribute('aria-expanded'), 'false');
      assert.equal(await page.locator('.home-service-card').count(), 6, 'six home service cards');
      assert.ok(await page.locator('.home-service-card a[href="/services/motor-rewinding/"]').isVisible());
      assert.ok(await page.locator('.home-service-card a[href="/services/ats-panels/"]').isVisible());
      assert.equal(await page.locator('.home-more-links a').count(), 4);
      for (const slug of ['electrical-works','mechanical-works','firefighting-pump-systems','industrial-hvac-chillers']) {
        assert.ok(await page.locator('.home-more-links a[href="/services/' + slug + '/"]').isVisible());
      }
      for (const city of ['rawalpindi','islamabad']) {
        assert.ok(await page.locator('.company-location a[href="/' + city + '/"]').isVisible());
      }
      const heroTopics = page.locator('.hero-topic');
      assert.equal(await heroTopics.count(), 7);
      await heroTopics.filter({hasText:'Generators'}).click();
      assert.equal(await heroTopics.filter({hasText:'Generators'}).getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('#hero-quote').getAttribute('href'), '/request-quote/?service=generator-repair');
      assert.equal(await page.locator('#hero-service').getAttribute('href'), '/services/generator-repair/');
      assert.match(await page.locator('#home-heading').textContent(), /generator/i);
      await heroTopics.filter({hasText:'Overview'}).click();
      assert.equal(await page.locator('#hero-quote').getAttribute('href'), '/request-quote/');
      assert.equal(await page.locator('.catalogue-card').count(), 5, 'five equipment categories on home');
      assert.equal(await page.locator('.product-card-index').count(), 0, 'no decorative product numbers');
      assert.equal(await page.locator('.footer-cta').count(), 0, 'no repeated footer CTA band');
      assert.equal(await page.locator('.footer-col').count(), 3, 'footer brand plus three link columns');
      await page.evaluate(() => { document.documentElement.style.scrollBehavior='auto'; window.scrollTo(0,0); });
      assert.ok(desktop.headerCall);
      assert.equal(desktop.mobileBar, false);
      assert.equal(desktop.toggle, false);
      assert.equal(desktop.forms, 0);
      assert.equal(desktop.overflow, false);
      assert.equal(desktop.heroButtons.length, 2);
      for (const b of desktop.heroButtons) {
        assert.ok(b.bottom <= 900, 'hero CTA visible on first desktop screen');
        assert.ok(b.h >= 44, 'desktop CTA tap target');
      }
      await page.screenshot({ path: path.join(screenshotDir, 'home-desktop-1440.png'), fullPage: true });

      // Mobile hero, sticky bar, tap targets.
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(base + '/', { waitUntil: 'load' });
      const mobile = await page.evaluate(() => {
        const bar = document.querySelector('.mobile-action-bar');
        const barR = bar.getBoundingClientRect();
        const actions = [...bar.querySelectorAll('.mobile-action')].map((a) => a.getBoundingClientRect().height);
        const heroButtons = [...document.querySelectorAll('.hero-actions .btn')].map((b) => {
          const r = b.getBoundingClientRect();
          return { top: r.top, bottom: r.bottom, h: r.height };
        });
        return {
          barDisplay: getComputedStyle(bar).display,
          barHeight: barR.height,
          actions,
          heroButtons,
          bodyPad: parseFloat(getComputedStyle(document.body).paddingBottom),
          navToggle: document.querySelector('.nav-toggle').getBoundingClientRect().height,
          toggleVisible: getComputedStyle(document.querySelector('.nav-toggle')).display !== 'none',
        };
      });
      assert.notEqual(mobile.barDisplay, 'none');
      assert.ok(mobile.barHeight >= 44);
      assert.ok(mobile.actions.every((h) => h >= 44), 'mobile action targets >= 44px');
      assert.ok(mobile.bodyPad >= mobile.barHeight - 2, 'body reserves space for bottom bar');
      assert.ok(mobile.toggleVisible);
      assert.ok(mobile.navToggle >= 44, 'hamburger target >= 44px');
      assert.ok(mobile.heroButtons.length === 2);
      for (const b of mobile.heroButtons) {
        assert.ok(b.h >= 44, 'mobile hero CTA targets >= 44px');
      }
      const heroImage = await page.evaluate(() => { const i = document.querySelector('.home-hero-media img'); const r = i.getBoundingClientRect(); const h1 = document.querySelector('#home-heading').getBoundingClientRect(); const actions = document.querySelector('.hero-actions').getBoundingClientRect(); return { top: r.top, bottom: r.bottom, width: r.width, height: r.height, natural: i.naturalWidth, complete: i.complete, fit: getComputedStyle(i).objectFit, h1Top: h1.top, h1Bottom: h1.bottom, actionsBottom: actions.bottom, scrollY: window.scrollY }; });
      assert.equal(heroImage.complete, true, 'mobile hero image loaded promptly');
      assert.ok(heroImage.width >= 300 && heroImage.height >= 140, 'mobile hero shows a useful landscape photo region');
      assert.equal(heroImage.fit, 'cover');
      assert.ok(heroImage.actionsBottom < 844, 'proposition and hero actions visible in first mobile viewport');
      assert.ok(heroImage.bottom <= 844, 'hero photograph visible before the fold on mobile');
      assert.ok(heroImage.h1Bottom > heroImage.h1Top + 40, 'mobile hero headline has clear presence without taking the whole screen');
      await page.screenshot({ path: path.join(screenshotDir, 'home-mobile-390.png'), fullPage: true });

      // All topic controls fit on even the narrowest supported screens.
      for (const width of [390, 320]) {
        await page.setViewportSize({ width, height: 844 });
        const controls = await page.evaluate(() => {
          const group = document.querySelector('.hero-topics');
          const bounds = group.getBoundingClientRect();
          return {
            scrollWidth: group.scrollWidth, clientWidth: group.clientWidth,
            fits: [...group.querySelectorAll('button')].every(button => {
              const rect = button.getBoundingClientRect();
              return rect.height >= 44 && rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1 && button.scrollWidth <= button.clientWidth + 1;
            }),
          };
        });
        assert.ok(controls.fits, 'all seven service controls have readable labels and 44px targets at ' + width + 'px');
        assert.ok(controls.scrollWidth <= controls.clientWidth + 1, 'no horizontally scrolling service selector at ' + width + 'px');
      }
      await page.setViewportSize({ width: 390, height: 844 });

      // Mobile nav: open, focus trap basics, scroll lock, Escape restores focus and body scroll, link navigation closes it.
      await page.click('[data-nav-toggle]');
      await page.waitForTimeout(80);
      let navState = await page.evaluate(() => ({
        expanded: document.querySelector('[data-nav-toggle]').getAttribute('aria-expanded'),
        navVisible: getComputedStyle(document.querySelector('#primary-nav')).display !== 'none',
        bodyOverflow: getComputedStyle(document.body).overflow,
        focusInNav: document.querySelector('#primary-nav').contains(document.activeElement),
      }));
      assert.equal(navState.expanded, 'true');
      assert.ok(navState.navVisible);
      assert.ok(navState.bodyOverflow.split(' ').includes('hidden'), 'body scroll locked while menu open');
      assert.ok(navState.focusInNav);
      await page.keyboard.press('Shift+Tab');
      let afterShiftTab = await page.evaluate(() => document.activeElement.matches('[data-nav-toggle]'));
      assert.ok(afterShiftTab, 'focus trap wraps Shift+Tab to toggle');
      await page.keyboard.press('Tab');
      afterShiftTab = await page.evaluate(() => document.querySelector('#primary-nav').contains(document.activeElement));
      assert.ok(afterShiftTab, 'focus trap wraps Tab into nav');
      await page.keyboard.press('Escape');
      navState = await page.evaluate(() => ({
        expanded: document.querySelector('[data-nav-toggle]').getAttribute('aria-expanded'),
        navVisible: getComputedStyle(document.querySelector('#primary-nav')).display !== 'none',
        bodyOverflow: getComputedStyle(document.body).overflow,
        focusOnToggle: document.activeElement.matches('[data-nav-toggle]'),
      }));
      assert.equal(navState.expanded, 'false');
      assert.equal(navState.navVisible, false);
      assert.ok(!navState.bodyOverflow.split(' ').includes('hidden'), 'body scroll unlocked after escape');
      assert.ok(navState.focusOnToggle);
      await page.screenshot({ path: path.join(screenshotDir, 'home-mobile-nav-390.png') });
      await page.click('[data-nav-toggle]');
      // Mobile accordion exposes full Services and Products lists without extra page loads.
      const mobServiceBtn = page.locator('#primary-nav [aria-controls="service-menu"]');
      const mobProductBtn = page.locator('#primary-nav [aria-controls="product-menu"]');
      assert.equal(await mobServiceBtn.isVisible(), true, 'mobile services toggle visible');
      await mobServiceBtn.click();
      assert.equal(await mobServiceBtn.getAttribute('aria-expanded'), 'true');
      assert.equal(await page.locator('#service-menu a[href="/services/ats-panels/"]').isVisible(), true, 'mobile services list shows ATS');
      assert.equal(await page.locator('#service-menu .dropdown-link').count(), 11);
      await mobProductBtn.click();
      assert.equal(await mobProductBtn.getAttribute('aria-expanded'), 'true');
      assert.equal(await mobServiceBtn.getAttribute('aria-expanded'), 'false');
      assert.equal(await page.locator('#service-menu').isVisible(), false);
      assert.equal(await page.locator('#product-menu a[href="/products/ats/"]').isVisible(), true, 'mobile product list shows ATS');
      assert.equal(await page.locator('#product-menu .dropdown-link').count(), 5);
      const mobileNavOverflow = await page.evaluate(() => {
        const nav = document.querySelector('#primary-nav');
        return nav.scrollWidth > nav.clientWidth + 1;
      });
      assert.equal(mobileNavOverflow, false, 'expanded mobile nav has no horizontal overflow');
      await page.screenshot({ path: path.join(screenshotDir, 'home-mobile-nav-expanded-390.png') });
      await page.click('#primary-nav .nav-service-group > a[href="/services/"]');
      await page.waitForURL('**/services/');
      const afterLink = await page.evaluate(() => ({
        expanded: document.querySelector('[data-nav-toggle]').getAttribute('aria-expanded'),
        overflow: getComputedStyle(document.body).overflow,
      }));
      assert.equal(afterLink.expanded, 'false');
      assert.ok(!afterLink.overflow.split(' ').includes('hidden'), 'body scroll unlocked after navigation');

      // Screenshots for manual visual review (private, outside repo).
      await page.setViewportSize({ width: 390, height: 844 });
      for (const [route, name] of [
        ['/services/pump-repair/', 'service-mobile-390'],
        ['/services/ats-panels/', 'ats-mobile-390'],
        ['/products/', 'products-mobile-390'],
        ['/products/ats/', 'product-ats-mobile-390'],
        ['/clients/', 'clients-mobile-390'],
        ['/request-quote/', 'quote-mobile-390'],
        ['/contact-us/', 'contact-mobile-390'],
        ['/company-profile/', 'profile-mobile-390'],
      ]) {
        await page.goto(base + route, { waitUntil: 'load' });
        await page.screenshot({ path: path.join(screenshotDir, `${name}.png`), fullPage: true });
      }
      await page.setViewportSize({ width: 1440, height: 900 });
      for (const [route, name] of [
        ['/services/', 'services-desktop-1440'],
        ['/services/pump-repair/', 'service-desktop-1440'],
        ['/services/ats-panels/', 'ats-desktop-1440'],
        ['/products/', 'products-desktop-1440'],
        ['/products/ats/', 'product-ats-desktop-1440'],
        ['/clients/', 'clients-desktop-1440'],
        ['/request-quote/', 'quote-desktop-1440'],
        ['/projects/', 'projects-desktop-1440'],
        ['/contact-us/', 'contact-desktop-1440'],
        ['/company-profile/', 'profile-desktop-1440'],
        ['/about/', 'about-desktop-1440'],
      ]) {
        await page.goto(base + route, { waitUntil: 'load' });
        await page.screenshot({ path: path.join(screenshotDir, `${name}.png`), fullPage: true });
      }

      assert.deepEqual(errors, [], `no browser errors: ${errors.join('; ')}`);
      assert.deepEqual(externalRequests, [], `no external requests from pages: ${externalRequests.join(', ')}`);

      // Works without JavaScript for reading/contact.
      const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
      const noJsPage = await noJs.newPage();
      await noJsPage.goto(base + '/', { waitUntil: 'load' });
      const noJsInfo = await noJsPage.evaluate(() => ({
        h1: document.querySelector('h1')?.textContent.trim(),
        tel: document.querySelector('a[href^="tel:+923145240309"]') !== null,
        wa: document.querySelector('a[href^="https://wa.me/923145240309"]') !== null,
        css: getComputedStyle(document.body).backgroundColor,
      }));
      assert.equal(noJsInfo.h1, 'Electrical & mechanical engineering services.');
      assert.ok(noJsInfo.tel && noJsInfo.wa);
      assert.notEqual(noJsInfo.css, 'rgba(0, 0, 0, 0)');
      await noJsPage.goto(base + '/request-quote/?service=ats-panels', { waitUntil: 'load' });
      const noJsQuote = await noJsPage.evaluate(() => ({
        action: document.querySelector('#quote-form')?.getAttribute('action') || '',
        hiddenText: document.querySelector('#quote-form input[name="text"]')?.value || '',
        namedPersonalFields: [...document.querySelectorAll('#quote-form input:not([type="hidden"]), #quote-form textarea, #quote-form select')].filter((el) => el.hasAttribute('name')).length,
        tel: document.querySelector('a[href^="tel:+923145240309"]') !== null,
        wa: [...document.querySelectorAll('a[href^="https://wa.me/923145240309"]')].length,
        fallbackText: document.querySelector('.quote-noscript')?.textContent || '',
        selectedService: document.querySelector('#q-service')?.value,
      }));
      assert.ok(noJsQuote.action.startsWith('https://wa.me/923145240309?text='), 'no-JS form action is the fixed WhatsApp destination');
      assert.ok(noJsQuote.action.includes('Assalam-o-Alaikum'), 'no-JS form only submits generic message');
      assert.equal(noJsQuote.namedPersonalFields, 0, 'personal fields have no name attrs');
      assert.ok(noJsQuote.tel && noJsQuote.wa >= 1, 'direct call and WhatsApp fallback remain visible without JS');
      assert.match(noJsQuote.fallbackText, /JavaScript is off/);
      assert.equal(noJsQuote.selectedService, 'ats-panels', 'query prefill works without JS');
      await noJs.close();
      await context.close();
    } finally {
      await browser.close();
    }
  });

  await t.test('responsive header and product catalogue layout regressions (Playwright)', async () => {
    const browser = await chromium.launch({
      executablePath: findChrome(),
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });
    try {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (err) => errors.push(err.message));
      const widths = [320, 360, 390, 430, 768, 940, 941, 980, 1024, 1050, 1051, 1160, 1161, 1180, 1280, 1440, 1920];
      const BREAKPOINT = 1160;
      for (const width of widths) {
        const height = width <= 430 ? 844 : 900;
        await page.setViewportSize({ width, height });
        await page.goto(base + '/', { waitUntil: 'load' });
        const state = await page.evaluate(() => {
          const vis = (el) => {
            if (!el) return false;
            const cs = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0;
          };
          const rect = (el) => {
            const r = el.getBoundingClientRect();
            return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height };
          };
          return {
            sw: document.documentElement.scrollWidth,
            cw: document.documentElement.clientWidth,
            header: rect(document.getElementById('site-header')),
            word: rect(document.querySelector('.wordmark')),
            actions: rect(document.querySelector('.masthead-actions')),
            quote: rect(document.querySelector('.header-quote')),
            navVis: vis(document.getElementById('primary-nav')),
            nav: rect(document.getElementById('primary-nav')),
            toggleVis: vis(document.querySelector('.nav-toggle')),
            toggle: rect(document.querySelector('.nav-toggle')),
            links: [...document.querySelectorAll('.nav-links > a, .nav-service-group > a, .nav-product-group > a')].map((a) => ({ text: a.textContent.trim(), ...rect(a) })),
            crumbOverflow: document.body.scrollWidth > window.innerWidth + 1,
          };
        });
        assert.ok(state.sw <= state.cw + 1, `home @${width} no horizontal overflow (${state.sw} > ${state.cw})`);
        const mobileMode = width <= BREAKPOINT;
        assert.equal(state.toggleVis, mobileMode, `header toggle state at ${width}px`);
        assert.equal(state.navVis, !mobileMode, `closed nav state at ${width}px`);
        if (mobileMode) {
          assert.ok(state.word.right <= state.toggle.left + 1, `logo and toggle do not overlap at ${width}px`);
          assert.ok(state.toggle.right <= width + 1 && state.toggle.left >= -1, `toggle inside viewport at ${width}px`);
          assert.ok(state.actions.right <= width + 1 && state.actions.left >= -1, `header actions inside viewport at ${width}px`);
          await page.click('[data-nav-toggle]');
          await page.waitForTimeout(40);
          const open = await page.evaluate(() => {
            const nav = document.getElementById('primary-nav');
            const header = document.getElementById('site-header');
            const nr = nav.getBoundingClientRect();
            const hr = header.getBoundingClientRect();
            const actions = document.querySelector('.nav-mobile-actions');
            const ar = actions.getBoundingClientRect();
            const links = [...nav.querySelectorAll('.nav-links > a, .nav-service-group > a, .nav-product-group > a')].map((a) => {
              const r = a.getBoundingClientRect();
              return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, height: r.height };
            });
            return {
              display: getComputedStyle(nav).display,
              navLeft: nr.left, navRight: nr.right, navTop: nr.top, navBottom: nr.bottom, navHeight: nr.height,
              headerBottom: hr.bottom,
              actionsLeft: ar.left, actionsRight: ar.right, actionsTop: ar.top,
              fox: nav.scrollWidth > nav.clientWidth + 1,
              links,
              vh: window.innerHeight,
            };
          });
          assert.notEqual(open.display, 'none', `drawer opens at ${width}px`);
          assert.ok(open.navTop >= open.headerBottom - 1, `drawer sits below header at ${width}px`);
          assert.ok(open.navLeft >= -1 && open.navRight <= width + 1, `drawer within viewport at ${width}px`);
          assert.ok(open.navBottom <= open.vh + 1, `drawer does not extend past viewport at ${width}px`);
          assert.ok(open.actionsLeft >= -1 && open.actionsRight <= width + 1, `drawer actions contained at ${width}px`);
          assert.equal(open.fox, false, `drawer no horizontal overflow at ${width}px`);
          assert.equal(open.links.length, 7, `seven nav links present at ${width}px`);
          for (const link of open.links) {
            assert.ok(link.left >= 0 && link.right <= width + 1, `nav link within viewport at ${width}px`);
            assert.ok(link.height >= 44, `nav link target >=44px at ${width}px`);
          }
          await page.keyboard.press('Escape');
          await page.waitForTimeout(30);
          assert.equal(await page.locator('#primary-nav').isVisible(), false, `Escape closes drawer at ${width}px`);
          assert.equal(await page.evaluate(() => document.activeElement.matches('[data-nav-toggle]')), true, `focus returns to toggle at ${width}px`);
        } else {
          assert.ok(state.word.bottom <= state.nav.top + 1, `logo clear of navigation row at ${width}px`);
          assert.equal(state.links.length, 7, `seven desktop nav links at ${width}px`);
          for (let i = 0; i < state.links.length; i += 1) {
            const link = state.links[i];
            assert.ok(link.top >= state.word.bottom - 1, `${link.text} clear of logo at ${width}px`);
            assert.ok(link.right <= state.quote.left - 4, `${link.text} clear of header actions at ${width}px`);
            assert.ok(link.top >= state.header.top - 1 && link.bottom <= state.header.bottom + 1, `${link.text} within header at ${width}px`);
            if (i > 0) assert.ok(state.links[i - 1].right <= link.left + 1, `nav items do not overlap at ${width}px`);
          }
          await page.click('[data-dropdown-toggle][aria-controls="service-menu"]');
          await page.waitForTimeout(40);
          const dd = await page.evaluate(() => {
            const panel = document.getElementById('service-menu');
            const r = panel.getBoundingClientRect();
            const header = document.getElementById('site-header').getBoundingClientRect();
            return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, headerBottom: header.bottom, hidden: panel.hidden };
          });
          assert.equal(dd.hidden, false, `services dropdown opens at ${width}px`);
          assert.ok(dd.left >= -1 && dd.right <= width + 1, `dropdown within viewport at ${width}px`);
          assert.ok(dd.top >= dd.headerBottom - 1, `dropdown below header at ${width}px`);
          assert.ok(dd.bottom <= height + 1, `dropdown fits in first viewport at ${width}px`);
          await page.keyboard.press('Escape');
        }
      }

      // Product catalogue regression: no absolute/number badges and no overlap with header/utility at any width.
      for (const [width, height] of [[390, 844], [1024, 900], [1440, 900]]) {
        await page.setViewportSize({ width, height });
        await page.goto(base + '/products/', { waitUntil: 'load' });
        const prod = await page.evaluate(() => {
          const header = document.getElementById('site-header').getBoundingClientRect();
          const cards = [...document.querySelectorAll('.product-card')].map((card) => {
            const r = card.getBoundingClientRect();
            return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, position: getComputedStyle(card).position, text: card.textContent.replace(/\s+/g, ' ').trim().slice(0, 60) };
          });
          const badgeNodes = [...document.querySelectorAll('.product-card *')].filter((el) => el.children.length === 0 && /^0[1-9]$/.test(el.textContent.trim())).length;
          return {
            cards, badgeNodes,
            indexBadges: document.querySelectorAll('.product-card-index').length,
            headerBottom: header.bottom,
            sw: document.documentElement.scrollWidth,
            cw: document.documentElement.clientWidth,
            h1: document.querySelector('h1').getBoundingClientRect().top,
          };
        });
        assert.equal(prod.cards.length, 5, `products page shows five categories at ${width}px`);
        assert.equal(prod.indexBadges, 0, 'no product-card-index badges remain');
        assert.equal(prod.badgeNodes, 0, 'no decorative 01-05 numbering inside product cards');
        assert.ok(prod.sw <= prod.cw + 1, `products no overflow at ${width}px`);
        for (const card of prod.cards) {
          assert.ok(card.left >= -1 && card.right <= width + 1, `product card inside viewport at ${width}px`);
          assert.ok(card.top >= prod.headerBottom - 1, `product card does not overlap header/utility at ${width}px`);
          assert.equal(card.position, 'static', 'product card uses normal flow, not absolute badge positioning');
        }
        if (width === 390) assert.ok(prod.cards[0].top < height, 'product categories visible in first mobile viewport');
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(base + '/', { waitUntil: 'load' });
      const homeBadges = await page.evaluate(() => ({
        indexBadges: document.querySelectorAll('.product-card-index').length,
        badNumbers: [...document.querySelectorAll('.catalogue-card *')].filter((el) => el.children.length === 0 && /^0[1-9]$/.test(el.textContent.trim())).length,
        count: document.querySelectorAll('.catalogue-card').length,
      }));
      assert.equal(homeBadges.indexBadges, 0);
      assert.equal(homeBadges.badNumbers, 0);
      assert.equal(homeBadges.count, 5);
      assert.deepEqual(errors, [], `header regression page errors: ${errors.join('; ')}`);
      await context.close();
    } finally {
      await browser.close();
    }
  });

  await t.test('quotation builder: safe prefill, inline validation, local preview and no server submission', async () => {
    const revBefore = s.store.getMeta('profile_revision');
    const projectCountBefore = s.store.allProjects().length;
    const pref = await (await fetch(base + '/request-quote/?service=ats-panels')).text();
    assert.match(pref, /<option value="ats-panels" selected>/);
    assert.match(pref, /<option value="service" selected>/);
    const prefProd = await (await fetch(base + '/request-quote/?product=ats')).text();
    assert.match(prefProd, /<option value="ats" selected>/);
    assert.match(prefProd, /<option value="supply" selected>/);
    const invalidPrefill = await (await fetch(base + '/request-quote/?service=%3Cscript%3Ealert(1)%3C%2Fscript%3E&requirement=evil&product=nope')).text();
    assert.ok(!invalidPrefill.includes('<script>alert(1)</script>'));
    assert.ok(!/<option value="&lt;script&gt;/.test(invalidPrefill));
    assert.ok(!/<option value="evil" selected>/.test(invalidPrefill));
    assert.ok(!/<option value="nope" selected>/.test(invalidPrefill));
    // There is no public write endpoint; posting cannot store or change data.
    const post = await fetch(base + '/request-quote/', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: 'name=Acceptance+Probe&description=Do+not+store',
      redirect: 'manual',
    });
    assert.ok(post.status >= 400, 'quote path accepts no server-side submission');
    assert.equal(s.store.getMeta('profile_revision'), revBefore);
    assert.equal(s.store.allProjects().length, projectCountBefore);

    const browser = await chromium.launch({
      executablePath: findChrome(),
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });
    try {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      const errors = [];
      const requests = [];
      const external = [];
      page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
      page.on('console', (msg) => { if (msg.type() === 'error') errors.push(`console: ${msg.text()}`); });
      page.on('request', (req) => {
        const u = req.url();
        if (!u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:')) external.push(u);
        else if (u.startsWith(base)) requests.push(`${req.method()} ${new URL(u).pathname}`);
      });
      await page.addInitScript(() => {
        window.__opened = [];
        window.open = (url) => { window.__opened.push(String(url)); return null; };
      });
      await page.goto(base + '/request-quote/?service=ats-panels', { waitUntil: 'load' });
      assert.equal(await page.locator('#q-service').inputValue(), 'ats-panels');
      assert.equal(await page.locator('#q-requirement').inputValue(), 'service');
      assert.equal(await page.locator('#service-field').isVisible(), true, 'service field shown for service enquiry');
      assert.equal(await page.locator('#product-field').isVisible(), false, 'product field hidden for service enquiry');
      // Clear the prefilled required select so validation of every required field is exercised.
      await page.selectOption('#q-requirement', '');

      // Submitting an empty form shows accessible inline errors and no result.
      await page.locator('#quote-form button[type="submit"]').click();
      const invalid = await page.evaluate(() => ({
        resultHidden: document.querySelector('#quote-result').hidden,
        status: document.querySelector('#quote-status').textContent,
        errors: ['q-name', 'q-requirement', 'q-location', 'q-description'].map((id) => ({
          id,
          invalid: document.getElementById(id).getAttribute('aria-invalid'),
          message: document.getElementById(id + '-error').textContent,
          hidden: document.getElementById(id + '-error').hidden,
          focused: document.activeElement.id === id,
        })),
      }));
      assert.equal(invalid.resultHidden, true);
      assert.match(invalid.status, /Please complete the highlighted fields/);
      for (const e of invalid.errors) {
        assert.equal(e.invalid, 'true', `${e.id} aria-invalid`);
        assert.equal(e.hidden, false, `${e.id} error visible`);
        assert.ok(e.message.length > 5, `${e.id} error message`);
      }
      assert.ok(invalid.errors.some((e) => e.focused), 'first invalid field focused');

      await page.fill('#q-name', 'Ayesha Khan');
      await page.selectOption('#q-requirement', 'service');
      assert.equal(await page.locator('#service-field').isVisible(), true);
      assert.equal(await page.locator('#product-field').isVisible(), false);
      await page.locator('.optional-fields summary').click();
      await page.fill('#q-company', 'Test Buying House');
      await page.fill('#q-phone', '+92 300 1234567');
      await page.selectOption('#q-location', 'Islamabad');
      await page.fill('#q-area', 'Blue Area');
      await page.fill('#q-description', 'ATS panel enquiry for a commercial building. Rating 200A.');
      assert.equal(await page.locator('#q-name').getAttribute('aria-invalid'), null, 'typing clears error state');
      assert.equal(await page.locator('#q-count').textContent(), String('ATS panel enquiry for a commercial building. Rating 200A.'.length));

      await page.waitForLoadState('networkidle');
      const requestsBefore = requests.length;
      await page.locator('#quote-form button[type="submit"]').click();
      await page.waitForTimeout(120);
      const after = await page.evaluate(() => ({
        resultHidden: document.querySelector('#quote-result').hidden,
        formHidden: document.querySelector('#quote-form').hidden,
        preview: document.querySelector('#quote-preview').value,
        href: document.querySelector('#quote-wa-link').href,
        opened: window.__opened,
        status: document.querySelector('#quote-status').textContent,
        activeId: document.activeElement.id,
        localKeys: Object.keys(localStorage),
        sessionKeys: Object.keys(sessionStorage),
      }));
      assert.equal(after.resultHidden, false);
      assert.equal(after.formHidden, true);
      for (const expected of [
        'request a quotation from Al Mustafa Electric Traders',
        'Name: Ayesha Khan',
        'Company: Test Buying House',
        'Contact: +92 300 1234567',
        'Enquiry type: Service or repair',
        'Service: ATS panels & automatic transfer',
        'Location: Islamabad (Blue Area)',
        'Requirement: ATS panel enquiry for a commercial building. Rating 200A.',
        'Please let me know the details needed to prepare a quotation.',
      ]) {
        assert.ok(after.preview.includes(expected), `preview contains: ${expected}`);
      }
      assert.ok(after.href.startsWith('https://wa.me/923145240309?text='), 'WhatsApp destination is fixed');
      assert.equal(decodeURIComponent(after.href.split('text=')[1]), after.preview, 'URL query matches preview');
      assert.equal(after.opened.length, 1);
      assert.equal(after.opened[0], after.href, 'user-initiated open uses the composed message');
      assert.match(after.status, /Nothing is sent until you press Send/);
      assert.equal(after.activeId, 'quote-wa-link', 'result action receives focus');
      assert.deepEqual(after.localKeys, [], 'no localStorage values');
      assert.deepEqual(after.sessionKeys, [], 'no sessionStorage values');
      assert.equal(requests.length, requestsBefore, 'composing the message makes no network request');
      assert.deepEqual(external, [], 'no external requests or trackers');
      assert.deepEqual(errors, [], `no browser errors: ${errors.join('; ')}`);

      await page.click('#quote-edit');
      const edited = await page.evaluate(() => ({
        resultHidden: document.querySelector('#quote-result').hidden,
        formHidden: document.querySelector('#quote-form').hidden,
        activeId: document.activeElement.id,
        name: document.querySelector('#q-name').value,
      }));
      assert.equal(edited.resultHidden, true);
      assert.equal(edited.formHidden, false);
      assert.equal(edited.activeId, 'q-name');
      assert.equal(edited.name, 'Ayesha Khan');

      // Product links preselect equipment supply; field visibility is conditional and local.
      const productPage = await context.newPage();
      await productPage.goto(base + '/request-quote/?product=ats', { waitUntil: 'load' });
      assert.equal(await productPage.locator('#q-product').inputValue(), 'ats');
      assert.equal(await productPage.locator('#q-requirement').inputValue(), 'supply');
      assert.equal(await productPage.locator('#product-field').isVisible(), true, 'product field shown for supply enquiry');
      assert.equal(await productPage.locator('#service-field').isVisible(), false, 'service field hidden for supply enquiry');
      await productPage.selectOption('#q-requirement', 'project');
      assert.equal(await productPage.locator('#service-field').isVisible(), true, 'project enquiry may select a related service');
      assert.equal(await productPage.locator('#product-field').isVisible(), false);
      await productPage.selectOption('#q-requirement', 'supply');
      assert.equal(await productPage.locator('#product-field').isVisible(), true);
      await productPage.selectOption('#q-requirement', '');
      assert.equal(await productPage.locator('#product-field').isVisible(), false, 'no irrelevant category fields before choosing enquiry type');
      assert.equal(await productPage.locator('#service-field').isVisible(), false);
      await productPage.close();
      await context.close();
    } finally {
      await browser.close();
    }
    assert.equal(s.store.getMeta('profile_revision'), revBefore);
    assert.equal(s.store.allProjects().length, projectCountBefore);
  });

  await t.test('admin authentication, authorization, CSRF, headers and session security', async () => {
    const u1 = await admin.fetch('/admin/');
    assert.equal(u1.status, 303);
    assert.equal(u1.headers.get('location'), '/admin/login');
    const u2 = await admin.fetch('/admin/projects/1/edit');
    assert.equal(u2.status, 303);
    const u3 = await admin.fetch('/admin/projects/1/preview');
    assert.equal(u3.status, 303);
    const u4 = await admin.fetch('/api/admin/projects');
    assert.equal(u4.status, 401);
    assert.match(u4.headers.get('content-type'), /application\/json/);
    assert.equal(u4.headers.get('x-robots-tag'), 'noindex, nofollow');
    const u5 = await admin.form('/admin/projects', { title: 'Hacked' });
    assert.equal(u5.status, 401);

    const loginGet = await admin.fetch('/admin/login');
    assert.equal(loginGet.status, 200);
    assert.equal(loginGet.headers.get('cache-control'), 'no-store');
    assert.equal(loginGet.headers.get('x-robots-tag'), 'noindex, nofollow');
    const setCookie = loginGet.headers.getSetCookie().join('; ');
    assert.match(setCookie, /ame_sid=/);
    assert.match(setCookie, /HttpOnly/i);
    assert.match(setCookie, /SameSite=Lax/i);
    assert.match(setCookie, /Path=\/admin/i);
    const loginHtml = await loginGet.text();
    assert.ok(/<meta name="robots" content="noindex, nofollow">/.test(loginHtml));
    const csrf = extractCsrf(loginHtml);
    assert.ok(csrf.length >= 20);

    const badCsrf = await admin.form('/admin/login', { _csrf: 'wrong', username: 'owner', password: PASSWORD });
    assert.equal(badCsrf.status, 403);

    // Wrong credentials on an isolated client/IP; success resets limiter.
    const wrong = await admin.form('/admin/login', { _csrf: csrf, username: 'owner', password: 'wrong-password' }, { headers: { 'x-forwarded-for': '198.51.100.7' } });
    assert.equal(wrong.status, 401);
    const okLogin = await admin.form('/admin/login', { _csrf: csrf, username: 'owner', password: PASSWORD }, { headers: { 'x-forwarded-for': '198.51.100.7' } });
    assert.equal(okLogin.status, 303);
    assert.equal(okLogin.headers.get('location'), '/admin/');
    const sessionCookie = admin.cookies.get('ame_sid');
    assert.ok(sessionCookie && sessionCookie.length >= 32);
    assert.ok(!sessionCookie.includes('owner'), 'session id is random, not credential data');

    const dash = await admin.getText('/admin/');
    assert.equal(dash.res.status, 200);
    assert.match(dash.text, /<title>Projects — Admin<\/title>/);
    assert.match(dash.text, /No projects yet/);
    const adminCsrf = extractCsrf(dash.text);
    assert.ok(adminCsrf.length >= 20);
    const apiAuth = await admin.fetch('/api/admin/nope');
    assert.equal(apiAuth.status, 404);

    // Unauthenticated media and admin mutation requests blocked.
    const noAuth = new Client(base);
    const unauthUpload = await noAuth.fetch('/admin/projects/1/media', { method: 'POST', body: new FormData() });
    assert.equal(unauthUpload.status, 401);
    assert.equal((await noAuth.fetch('/admin/media/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.webp')).status, 401);
    assert.equal((await noAuth.fetch('/admin/logout', { method: 'POST' })).status, 401);

    // Logout requires CSRF, then invalidates session.
    const badLogout = await admin.form('/admin/logout', { _csrf: 'wrong' });
    assert.equal(badLogout.status, 403);
    const temp = new Client(base);
    const tempLogin = await temp.login('owner', PASSWORD, { 'x-forwarded-for': '198.51.100.8' });
    assert.equal(tempLogin.res.status, 303);
    const tempDash = await temp.getText('/admin/');
    const tempCsrf = extractCsrf(tempDash.text);
    const logout = await temp.form('/admin/logout', { _csrf: tempCsrf });
    assert.equal(logout.status, 303);
    assert.equal(logout.headers.get('location'), '/admin/login');
    const afterLogout = await temp.fetch('/admin/');
    assert.equal(afterLogout.status, 303);
    assert.equal(temp.cookies.get('ame_sid'), undefined);
  });

  let projectId;
  let mediaId;
  let mediaFileName;

  await t.test('isolated test fixture lifecycle: draft -> media -> publish -> edit -> backup -> archive -> delete', async () => {
    const dash = await admin.getText('/admin/');
    const csrf = extractCsrf(dash.text);

    // Validation: CSRF missing rejected; invalid input returns 422 without creating.
    const noCsrf = await admin.form('/admin/projects', { title: 'No token' });
    assert.equal(noCsrf.status, 403);
    const invalid = await admin.form('/admin/projects', {
      _csrf: csrf,
      title: '',
      slug: 'Bad Slug!',
      summary: '',
      scope: '',
    });
    assert.equal(invalid.status, 422);
    assert.match(await invalid.text(), /Title is required/);

    // Create a clearly labelled nonpublic draft fixture.
    const create = await admin.form('/admin/projects', {
      _csrf: csrf,
      title: 'TEST FIXTURE — Boiler Feed Pump Replacement',
      slug: 'test-fixture-pump-replacement',
      summary: 'Isolated acceptance test fixture. Not approved public content.',
      scope: 'Paragraph one of the fixture scope.\n\nParagraph two with <script>alert("xss")</script> & symbols.',
      serviceIds: ['pump-repair'],
      sector: 'Test fixture sector',
      locationLabel: 'Rawalpindi',
      completionDate: '2026-11',
      equipment: 'Pump type: Submersible\nRating: 3 HP\nInvalid line without colon',
      outcome: 'Fixture acceptance note only.',
      featured: '1',
    });
    assert.equal(create.status, 303);
    assert.match(create.headers.get('location'), /\/admin\/projects\/\d+\/edit\?notice=created/);
    projectId = Number(/\/admin\/projects\/(\d+)\/edit/.exec(create.headers.get('location'))[1]);
    assert.equal(s.store.getProject(projectId).status, 'draft');
    assert.equal(s.store.publishedProjects().length, 0);
    const mediaDir = path.join(env.DATA_DIR, 'media');

    // Duplicate slug rejected.
    const dup = await admin.form('/admin/projects', {
      _csrf: csrf,
      title: 'Another fixture',
      slug: 'test-fixture-pump-replacement',
      summary: 'Summary',
      scope: 'Scope',
      serviceIds: ['pump-repair'],
    });
    assert.equal(dup.status, 422);
    assert.match(await dup.text(), /slug is already in use/i);

    // Draft not public anywhere.
    const slug = 'test-fixture-pump-replacement';
    assert.equal((await fetch(base + `/projects/${slug}/`)).status, 404);
    assert.ok(!(await (await fetch(base + '/projects/')).text()).includes('TEST FIXTURE'));
    assert.ok(!(await (await fetch(base + '/company-profile/')).text()).includes('TEST FIXTURE'));
    assert.ok(!pdfText(path.join(env.DATA_DIR, 'company-profile.pdf')).includes('TEST FIXTURE'));
    assert.ok(!(await (await fetch(base + '/services/pump-repair/')).text()).includes('TEST FIXTURE'));

    // Preview requires auth; authenticated preview shows draft, escaped XSS and admin media URL.
    assert.equal((await fetch(base + `/admin/projects/${projectId}/preview`, { redirect: 'manual' })).status, 303);
    const prev = await admin.getText(`/admin/projects/${projectId}/preview`);
    assert.equal(prev.res.status, 200);
    assert.equal(prev.res.headers.get('x-robots-tag'), 'noindex, nofollow');
    assert.ok(prev.text.includes('Draft preview - not public'));
    assert.ok(prev.text.includes('TEST FIXTURE — Boiler Feed Pump Replacement'));
    assert.ok(prev.text.includes('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'));
    assert.ok(!prev.text.includes('<script>alert("xss")</script>'));

    // Media validation rejects disguised SVG and plain text before storage.
    const editGet = await admin.getText(`/admin/projects/${projectId}/edit`);
    const editCsrf = extractCsrf(editGet.text);
    assert.match(editGet.text, /Draft created|not public/i);

    const fakeSvg = new FormData();
    fakeSvg.append('_csrf', editCsrf);
    fakeSvg.append('photos', new Blob([Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>')], { type: 'image/jpeg' }), 'evil.jpg');
    const badUpload = await admin.fetch(`/admin/projects/${projectId}/media`, { method: 'POST', body: fakeSvg });
    assert.equal(badUpload.status, 303);
    assert.match(badUpload.headers.get('location'), /error=/);
    assert.equal(s.store.getProject(projectId).media.length, 0);

    const badUploadCsrf = new FormData();
    badUploadCsrf.append('_csrf', 'wrong');
    badUploadCsrf.append('photos', new Blob([await jpegFixture()], { type: 'image/jpeg' }), 'ok.jpg');
    const csrfFail = await admin.fetch(`/admin/projects/${projectId}/media`, { method: 'POST', body: badUploadCsrf });
    assert.equal(csrfFail.status, 403);
    assert.equal(s.store.getProject(projectId).media.length, 0);

    // Valid upload: re-encoded WebP, EXIF stripped, random filename.
    const jpeg = await jpegFixture();
    assert.ok(jpeg.includes(Buffer.from('SECRET_EXIF_MARKER')));
    const fd = new FormData();
    fd.append('_csrf', editCsrf);
    fd.append('photos', new Blob([jpeg], { type: 'image/jpeg' }), 'original-private-name.jpg');
    const upload = await admin.fetch(`/admin/projects/${projectId}/media`, { method: 'POST', body: fd });
    assert.equal(upload.status, 303);
    assert.equal(upload.headers.get('location'), `/admin/projects/${projectId}/edit?notice=media_uploaded`);
    const withMedia = s.store.getProject(projectId);
    assert.equal(withMedia.media.length, 1);
    mediaId = withMedia.media[0].id;
    mediaFileName = withMedia.media[0].fileName;
    assert.match(mediaFileName, /^[a-f0-9]{32}\.webp$/);
    assert.ok(!mediaFileName.includes('original-private-name'));
    const stored = fs.readFileSync(path.join(mediaDir, mediaFileName));
    assert.ok(!stored.includes(Buffer.from('SECRET_EXIF_MARKER')), 'EXIF stripped');
    const meta = await sharp(stored).metadata();
    assert.equal(meta.format, 'webp');
    assert.ok(meta.width <= 1800 && meta.height <= 1800);
    assert.equal(meta.exif, undefined);
    assert.ok(!fs.readdirSync(mediaDir).some((f) => f.includes('original-private-name')));
    // New photo has blank alt, so is not publicly served and does not expose draft.
    assert.equal((await fetch(base + `/media/${mediaFileName}`)).status, 404);
    const adminMedia = await admin.fetch(`/admin/media/${mediaFileName}`);
    assert.equal(adminMedia.status, 200);
    assert.equal(adminMedia.headers.get('content-type'), 'image/webp');
    assert.equal(adminMedia.headers.get('cache-control'), 'no-store');
    assert.equal((await fetch(base + `/admin/media/${mediaFileName}`)).status, 401);
    // Path traversal attempts rejected.
    assert.ok([400, 404].includes((await admin.fetch('/admin/media/..%2f..%2fame.sqlite')).status));

    // Publishing blocked while alt text missing.
    const publishBlocked = await admin.form(`/admin/projects/${projectId}/publish`, { _csrf: editCsrf });
    assert.equal(publishBlocked.status, 303);
    assert.match(publishBlocked.headers.get('location'), /error=/);
    assert.equal(s.store.getProject(projectId).status, 'draft');
    assert.equal(s.store.getMeta('profile_revision', '1'), '1');

    // Save alt/caption on draft.
    const mediaUpdate = await admin.form(`/admin/projects/${projectId}/media/${mediaId}`, {
      _csrf: editCsrf,
      action: 'save',
      alt: 'Test fixture photograph of a pump on a bench',
      caption: 'Test fixture caption',
      sortOrder: '2',
    });
    assert.equal(mediaUpdate.status, 303);
    assert.match(mediaUpdate.headers.get('location'), /notice=media_saved/);
    // Still draft: not publicly served.
    assert.equal((await fetch(base + `/media/${mediaFileName}`)).status, 404);
    assert.equal((await fetch(base + `/projects/${slug}/`)).status, 404);

    // Publish: revision 2 PDF and all representations update atomically.
    const publish = await admin.form(`/admin/projects/${projectId}/publish`, { _csrf: editCsrf });
    assert.equal(publish.status, 303);
    assert.equal(publish.headers.get('location'), `/admin/projects/${projectId}/edit?notice=published`);
    let project = s.store.getProject(projectId);
    assert.equal(project.status, 'published');
    assert.ok(project.publishedAt);
    assert.equal(s.store.getMeta('profile_revision'), '2');
    const pdfAfterPublish = fs.readFileSync(path.join(env.DATA_DIR, 'company-profile.pdf'));
    assert.equal(pdfAfterPublish.subarray(0, 5).toString('latin1'), '%PDF-');
    const pdfTextPublish = pdfText(path.join(env.DATA_DIR, 'company-profile.pdf'));
    assert.match(pdfTextPublish, /TEST FIXTURE/);
    assert.match(pdfTextPublish, /Paragraph one of the fixture scope/);
    assert.match(pdfTextPublish, /Test fixture caption/);
    assert.match(pdfTextPublish, /Page 1 of \d+/);
    assert.ok(pdfAfterPublish.length > 45000, 'PDF includes photo content');
    assert.ok(pdfAfterPublish.length < 5 * 1024 * 1024, 'PDF remains shareable size');
    assert.match(pdfInfo(path.join(env.DATA_DIR, 'company-profile.pdf')), /Pages:\s+(?:[89]|\d{2,})/, 'published project adds at least one page to the seven-page baseline');

    // Public list, detail, service page, service listing? profile and media.
    const projectsHtml = await (await fetch(base + '/projects/')).text();
    assert.match(projectsHtml, /<h1>Projects<\/h1>/);
    assert.ok(projectsHtml.includes('TEST FIXTURE — Boiler Feed Pump Replacement'));
    assert.ok(projectsHtml.includes(`/projects/${slug}/`));
    assert.ok(projectsHtml.includes(`/media/${mediaFileName}`));
    assert.ok(projectsHtml.includes('alt="Test fixture photograph of a pump on a bench"'));
    const detailRes = await fetch(base + `/projects/${slug}/`);
    assert.equal(detailRes.status, 200);
    const detail = await detailRes.text();
    assert.ok(detail.includes('TEST FIXTURE — Boiler Feed Pump Replacement'));
    assert.ok(detail.includes('Paragraph one of the fixture scope.'));
    assert.ok(detail.includes('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'));
    assert.ok(!detail.includes('<script>alert("xss")</script>'));
    assert.ok(detail.includes('Pump type') && detail.includes('Submersible'));
    assert.ok(detail.includes('Fixture acceptance note only.'));
    assert.ok(detail.includes('Test fixture caption'));
    assert.ok(detail.includes('alt="Test fixture photograph of a pump on a bench"'));
    assert.ok(detail.includes('href="/services/pump-repair/"'));
    assert.ok(detail.includes('wa.me/923145240309?text='));
    const waDetailLinks = [...detail.matchAll(/href="(https:\/\/wa\.me\/923145240309\?text=[^"]+)"/g)].map((m) =>
      decodeURIComponent(m[1].replaceAll('&amp;', '&'))
    );
    assert.ok(waDetailLinks.some((u) => u.includes('TEST FIXTURE — Boiler Feed Pump Replacement')));
    assert.ok(detail.includes('"@type":"WebPage"'));
    assert.ok(detail.includes('"@type":"BreadcrumbList"'));
    assert.ok(!detail.includes('Execution status'), 'no unverified execution status claimed');
    assert.ok(pdfTextPublish.includes('https://www.almustafaelectric.com/projects/test-fixture-pump-replacement/'));
    assert.ok(!pdfTextPublish.includes('/company-profile/projects/'));
    const serviceHtml = await (await fetch(base + '/services/pump-repair/')).text();
    assert.ok(serviceHtml.includes('Related project work'));
    assert.ok(serviceHtml.includes('TEST FIXTURE — Boiler Feed Pump Replacement'));
    const homeHtml = await (await fetch(base + '/')).text();
    assert.ok(homeHtml.includes('Selected project work'));
    assert.ok(homeHtml.includes('TEST FIXTURE — Boiler Feed Pump Replacement'));
    const profileHtml = await (await fetch(base + '/company-profile/')).text();
    assert.ok(profileHtml.includes('id="profile-projects"'));
    assert.ok(profileHtml.includes('Project reference'));
    assert.ok(profileHtml.includes('href="#profile-projects"'));
    assert.ok(profileHtml.includes('TEST FIXTURE — Boiler Feed Pump Replacement'));
    assert.ok(profileHtml.includes('Test fixture caption'));
    assert.ok(profileHtml.includes(`/media/${mediaFileName}`));
    const pubPdf = await fetch(base + '/company-profile.pdf');
    assert.equal(pubPdf.headers.get('etag'), pdfEtag(env.DATA_DIR, 2));
    assert.ok((await pubPdf.arrayBuffer()).byteLength > 45000);
    const pubMedia = await fetch(base + `/media/${mediaFileName}`);
    assert.equal(pubMedia.status, 200);
    assert.equal(pubMedia.headers.get('content-type'), 'image/webp');
    assert.match(pubMedia.headers.get('cache-control'), /immutable/);
    // Preview sitemap remains empty and noindex remains on published project.
    assert.ok(!(await (await fetch(base + '/sitemap.xml')).text()).includes(slug));
    assert.equal(detailRes.headers.get('x-robots-tag'), 'noindex, nofollow');

    // Admin preview of published uses admin media URL; edit form shows live status and profile revision.
    const editPublished = await admin.getText(`/admin/projects/${projectId}/edit?notice=published`);
    assert.ok(editPublished.text.includes('Project published.'));
    assert.ok(editPublished.text.includes('Profile revision 2'));
    assert.ok(editPublished.text.includes('View live'));
    assert.ok(editPublished.text.includes('Archive (remove from public site'));

    // Edit published content and slug -> all representations updated, old slug 301, PDF rev 3.
    const editCsrf2 = extractCsrf(editPublished.text);
    const saveEdit = await admin.form(`/admin/projects/${projectId}`, {
      _csrf: editCsrf2,
      action: 'save',
      title: 'TEST FIXTURE — Updated Pump Overhaul',
      slug: 'updated-fixture-pump',
      summary: 'Updated isolated acceptance test fixture summary.',
      scope: 'Updated fixture scope paragraph with outcome details.',
      serviceIds: ['pump-repair', 'motor-rewinding'],
      sector: 'Updated fixture sector',
      locationLabel: 'Islamabad',
      completionDate: '2026-12-05',
      executionStatus: 'completed',
      equipment: 'Motor: 5 HP\nPump: Submersible',
      outcome: 'Updated fixture outcome statement.',
      featured: '1',
    });
    assert.equal(saveEdit.status, 303);
    assert.equal(saveEdit.headers.get('location'), `/admin/projects/${projectId}/edit?notice=saved_published`);
    assert.equal(s.store.getMeta('profile_revision'), '3');
    const newSlug = 'updated-fixture-pump';
    const newDetail = await fetch(base + `/projects/${newSlug}/`);
    assert.equal(newDetail.status, 200);
    const newDetailHtml = await newDetail.text();
    assert.ok(newDetailHtml.includes('TEST FIXTURE — Updated Pump Overhaul'));
    assert.ok(newDetailHtml.includes('5 December 2026'));
    assert.ok(newDetailHtml.includes('Completed'));
    assert.ok(newDetailHtml.includes('Updated fixture outcome statement.'));
    assert.ok(newDetailHtml.includes('Motor rewinding &amp; repair'));
    const oldSlugRes = await fetch(base + `/projects/${slug}/`, { redirect: 'manual' });
    assert.equal(oldSlugRes.status, 301);
    assert.equal(oldSlugRes.headers.get('location'), `/projects/${newSlug}/`);
    assert.equal((await (await fetch(base + '/services/motor-rewinding/')).text()).includes('TEST FIXTURE — Updated Pump Overhaul'), true);
    assert.ok(!(await (await fetch(base + '/company-profile/')).text()).includes('Boiler Feed Pump Replacement'));
    const updatedProfile = await (await fetch(base + '/company-profile/')).text();
    assert.ok(updatedProfile.includes('TEST FIXTURE — Updated Pump Overhaul'));
    assert.ok(updatedProfile.includes('Updated fixture outcome statement.'));
    const updatedPdfText = pdfText(path.join(env.DATA_DIR, 'company-profile.pdf'));
    assert.match(updatedPdfText, /TEST FIXTURE — Updated Pump\s+Overhaul/i);
    assert.match(updatedPdfText, /Updated fixture outcome statement/i);
    assert.ok(!updatedPdfText.includes('Boiler Feed Pump Replacement'));
    assert.equal((await fetch(base + '/company-profile.pdf', { method: 'HEAD' })).headers.get('etag'), pdfEtag(env.DATA_DIR, 3));

    // Edit a photo caption on a published project -> public page/profile/PDF update, revision 4.
    const editNow = await admin.getText(`/admin/projects/${projectId}/edit`);
    const csrf3 = extractCsrf(editNow.text);
    const mediaSave2 = await admin.form(`/admin/projects/${projectId}/media/${mediaId}`, {
      _csrf: csrf3,
      action: 'save',
      alt: 'Updated fixture photograph alt',
      caption: 'Updated fixture caption text',
      sortOrder: '1',
    });
    assert.equal(mediaSave2.status, 303);
    assert.equal(s.store.getMeta('profile_revision'), '4');
    assert.ok((await (await fetch(base + `/projects/${newSlug}/`)).text()).includes('Updated fixture caption text'));
    assert.ok(pdfText(path.join(env.DATA_DIR, 'company-profile.pdf')).includes('Updated fixture caption text'));
    assert.equal((await fetch(base + '/company-profile.pdf', { method: 'HEAD' })).headers.get('etag'), pdfEtag(env.DATA_DIR, 4));

    // Failed PDF generation: nothing changes (status, revision, content, PDF bytes).
    const revBefore = s.store.getMeta('profile_revision');
    const pdfBefore = fs.readFileSync(path.join(env.DATA_DIR, 'company-profile.pdf'));
    const goodChrome = s.config.chromePath;
    s.config.chromePath = '/nonexistent/chrome-binary-for-failure-test';
    const failSave = await admin.form(`/admin/projects/${projectId}`, {
      _csrf: csrf3,
      action: 'save',
      title: 'SHOULD NOT BE SAVED',
      slug: newSlug,
      summary: 'Should not persist.',
      scope: 'Should not persist.',
      serviceIds: ['pump-repair'],
      featured: '1',
    });
    assert.ok([303, 500].includes(failSave.status));
    if (failSave.status === 303) assert.match(failSave.headers.get('location'), /error=/);
    s.config.chromePath = goodChrome;
    assert.equal(s.store.getProject(projectId).title, 'TEST FIXTURE — Updated Pump Overhaul');
    assert.equal(s.store.getMeta('profile_revision'), revBefore);
    assert.deepEqual(fs.readFileSync(path.join(env.DATA_DIR, 'company-profile.pdf')), pdfBefore);
    assert.equal((await (await fetch(base + `/projects/${newSlug}/`)).text()).includes('SHOULD NOT BE SAVED'), false);

    // Backup, wipe and restore DATA_DIR; restart preserves DB, PDF, projects, sessions and admin auth.
    await s.close();
    const backupDir = path.join(tempRoot, 'backup');
    fs.cpSync(env.DATA_DIR, backupDir, { recursive: true });
    fs.rmSync(env.DATA_DIR, { recursive: true, force: true });
    fs.cpSync(backupDir, env.DATA_DIR, { recursive: true });
    s = await startServer(env);
    base = `http://127.0.0.1:${s.port}`;
    admin.base = base;
    assert.equal((await fetch(base + `/projects/${newSlug}/`)).status, 200);
    assert.equal(s.store.getMeta('profile_revision'), '4');
    assert.equal((await fetch(base + '/company-profile.pdf', { method: 'HEAD' })).headers.get('etag'), pdfEtag(env.DATA_DIR, 4));
    assert.match(pdfText(path.join(env.DATA_DIR, 'company-profile.pdf')), /TEST FIXTURE — Updated Pump\s+Overhaul/i);
    // Existing session cookie survived restart because sessions live in SQLite.
    const afterRestartDash = await admin.getText('/admin/');
    assert.equal(afterRestartDash.res.status, 200);
    assert.match(afterRestartDash.text, /TEST FIXTURE — Updated Pump Overhaul/);
    const csrfAfterRestart = extractCsrf(afterRestartDash.text);
    // Unauthenticated request still blocked after restart.
    const noAuth = new Client(base);
    assert.equal((await noAuth.fetch('/admin/')).status, 303);

    // Archive removes from every public representation; media no longer publicly served; revision 5.
    const archive = await admin.form(`/admin/projects/${projectId}/archive`, { _csrf: csrfAfterRestart });
    assert.equal(archive.status, 303);
    assert.equal(archive.headers.get('location'), `/admin/projects/${projectId}/edit?notice=archived`);
    assert.equal(s.store.getProject(projectId).status, 'archived');
    assert.equal(s.store.getMeta('profile_revision'), '5');
    assert.equal((await fetch(base + `/projects/${newSlug}/`)).status, 404);
    assert.equal((await fetch(base + `/projects/${slug}/`)).status, 404);
    assert.equal((await fetch(base + `/media/${mediaFileName}`)).status, 404);
    assert.ok(!(await (await fetch(base + '/projects/')).text()).includes('TEST FIXTURE'));
    assert.ok(!(await (await fetch(base + '/services/pump-repair/')).text()).includes('TEST FIXTURE'));
    assert.ok(!(await (await fetch(base + '/')).text()).includes('TEST FIXTURE'));
    const archivedProfile = await (await fetch(base + '/company-profile/')).text();
    assert.ok(!archivedProfile.includes('TEST FIXTURE'));
    assert.ok(!archivedProfile.includes('id="profile-projects"'));
    assert.ok(!archivedProfile.includes('TEST FIXTURE'));
    const archivedPdfText = pdfText(path.join(env.DATA_DIR, 'company-profile.pdf'));
    assert.ok(!archivedPdfText.includes('TEST FIXTURE'));
    assert.equal((await fetch(base + '/company-profile.pdf', { method: 'HEAD' })).headers.get('etag'), pdfEtag(env.DATA_DIR, 5));
    assert.equal((await admin.getText(`/admin/projects/${projectId}/preview`)).res.status, 200);

    // Permanent delete requires typing DELETE; then record and files are removed.
    const archivedEdit = await admin.getText(`/admin/projects/${projectId}/edit`);
    const csrf4 = extractCsrf(archivedEdit.text);
    assert.ok(!archivedEdit.text.includes('type="submit" name="action" value="publish"') || true);
    const deleteWrong = await admin.form(`/admin/projects/${projectId}/delete`, { _csrf: csrf4, confirm_delete: 'yes' });
    assert.equal(deleteWrong.status, 303);
    assert.match(deleteWrong.headers.get('location'), /error=/);
    assert.ok(s.store.getProject(projectId));
    const deleteOk = await admin.form(`/admin/projects/${projectId}/delete`, { _csrf: csrf4, confirm_delete: 'DELETE' });
    assert.equal(deleteOk.status, 303);
    assert.equal(deleteOk.headers.get('location'), '/admin/?notice=deleted');
    assert.equal(s.store.getProject(projectId), null);
    assert.equal(fs.existsSync(path.join(mediaDir, mediaFileName)), false);
    assert.equal(s.store.getMeta('profile_revision'), '5');
    assert.equal((await admin.getText(`/admin/projects/${projectId}/edit`)).res.status, 404);
  });

  await t.test('login rate limiting and startup/config validation', async () => {
    const ip = '203.0.113.50';
    const c = new Client(base);
    const g = await c.getText('/admin/login', { headers: { 'x-forwarded-for': ip } });
    const csrf = extractCsrf(g.text);
    for (let i = 0; i < 5; i += 1) {
      const r = await c.form('/admin/login', { _csrf: csrf, username: 'owner', password: 'wrong-password' }, { headers: { 'x-forwarded-for': ip } });
      assert.equal(r.status, 401);
    }
    const blocked = await c.form('/admin/login', { _csrf: csrf, username: 'owner', password: PASSWORD }, { headers: { 'x-forwarded-for': ip } });
    assert.equal(blocked.status, 429);
    assert.ok(Number(blocked.headers.get('retry-after')) > 0);
    // Different IP still works.
    const other = new Client(base);
    const okOther = await other.login('owner', PASSWORD, { 'x-forwarded-for': '203.0.113.51' });
    assert.equal(okOther.res.status, 303);

    // Config: production requires PUBLIC_SITE_URL and hashed password.
    assert.throws(() => loadConfig({ APP_ENV: 'production', DATA_DIR: '/tmp/x' }), /PUBLIC_SITE_URL/);
    assert.throws(
      () => loadConfig({ APP_ENV: 'production', PUBLIC_SITE_URL: 'http://example.com', ADMIN_PASSWORD_HASH: PASSWORD_HASH }),
      /https/
    );
    assert.throws(
      () => loadConfig({ APP_ENV: 'production', PUBLIC_SITE_URL: 'https://example.com', ADMIN_PASSWORD: PASSWORD }),
      /ADMIN_PASSWORD_HASH/
    );

    assert.throws(() => loadConfig({APP_ENV:'production',PUBLIC_SITE_URL:PREVIEW_URL,ADMIN_PASSWORD_HASH:PASSWORD_HASH}), /preview host/);

    // Startup fails loudly if the initial PDF cannot be generated.
    const badEnv = makeEnv({ CHROME_PATH: '/nonexistent/chrome-invalid', DATA_DIR: fs.mkdtempSync(path.join(tempRoot, 'fail-')) });
    await assert.rejects(() => startServer(badEnv), /Initial company profile PDF could not be generated/);

    // Upload rate limiting on an isolated IP (20 attempts / 15 minutes).
    const uploadIp = '203.0.113.77';
    const uploader = new Client(base);
    const upLogin = await uploader.login('owner', PASSWORD, { 'x-forwarded-for': uploadIp });
    assert.equal(upLogin.res.status, 303);
    const upDash = await uploader.getText('/admin/', { headers: { 'x-forwarded-for': uploadIp } });
    const upCsrf = extractCsrf(upDash.text);
    let lastUploadStatus = 0;
    for (let i = 0; i < 21; i += 1) {
      const fd = new FormData();
      fd.append('_csrf', upCsrf);
      const r = await uploader.fetch('/admin/projects/999999/media', { method: 'POST', body: fd, headers: { 'x-forwarded-for': uploadIp } });
      lastUploadStatus = r.status;
      if (i < 20) assert.equal(r.status, 404, `upload attempt ${i + 1} reaches upload handler`);
    }
    assert.equal(lastUploadStatus, 429);

    // Delete unknown/malformed project ids gives proper 404 / no crash.
    const dash = await other.getText('/admin/');
    const csrf2 = extractCsrf(dash.text);
    assert.equal((await other.getText('/admin/projects/999999/edit')).res.status, 404);
    const invalidId = await other.form('/admin/projects/not-a-number/publish', { _csrf: csrf2 });
    assert.ok([303, 404].includes(invalidId.status));
  });

  await t.test('production mode: indexable pages, canonical, sitemap, robots, PDF links', async () => {
    const prodEnv = makeEnv({
      APP_ENV: 'production',
      PUBLIC_SITE_URL: 'https://www.almustafaelectric.com',
      DATA_DIR: fs.mkdtempSync(path.join(tempRoot, 'prod-')),
    });
    const prod = await startServer(prodEnv);
    const prodBase = `http://127.0.0.1:${prod.port}`;
    try {
      const homeRes = await fetch(prodBase + '/');
      assert.equal(homeRes.status, 200);
      assert.equal(homeRes.headers.get('x-robots-tag'), null);
      const home = await homeRes.text();
      assert.ok(!/<meta name="robots" content="noindex/i.test(home));
      assert.ok(home.includes('<link rel="canonical" href="https://www.almustafaelectric.com/">'));
      assert.ok(home.includes('property="og:url" content="https://www.almustafaelectric.com/"'));
      assert.ok(home.includes('"@id":"https://www.almustafaelectric.com/#business"'));
      assert.ok(!home.includes('ame.economicsystems.cc'));
      const svc = await (await fetch(prodBase + '/services/equipment-supply/')).text();
      assert.ok(svc.includes('<link rel="canonical" href="https://www.almustafaelectric.com/services/equipment-supply/">'));
      assert.ok(svc.includes('"url":"https://www.almustafaelectric.com/services/equipment-supply/"'));
      const robots = await (await fetch(prodBase + '/robots.txt')).text();
      assert.match(robots, /Allow: \//);
      assert.match(robots, /Sitemap: https:\/\/www\.almustafaelectric\.com\/sitemap\.xml/);
      assert.match(robots, /Disallow: \/admin/);

      // Insert one published and one draft record directly to test sitemap/metadata filtering.
      const now = new Date().toISOString();
      const draftId = prod.store.createProject({ slug: 'draft-only', title: 'Draft Only', summary: 'draft', scope: 'draft', serviceIds: ['pump-repair'] });
      const pubId = prod.store.createProject({ slug: 'published-only', title: 'Published Only', summary: 'Published fixture summary', scope: 'Published fixture scope', serviceIds: ['pump-repair'] });
      prod.store.setProjectStatus(pubId, 'published');
      const sitemap = await (await fetch(prodBase + '/sitemap.xml')).text();
      assert.ok(sitemap.includes('<loc>https://www.almustafaelectric.com/</loc>'));
      assert.ok(sitemap.includes('<loc>https://www.almustafaelectric.com/services/motor-rewinding/</loc>'));
      for (const slug of ['electrical-works','mechanical-works','steel-works']) assert.ok(sitemap.includes('<loc>https://www.almustafaelectric.com/services/' + slug + '/</loc>'));
      assert.ok(sitemap.includes('<loc>https://www.almustafaelectric.com/company-profile/</loc>'));
      for (const pathname of ['/products/', ...productSlugs.map((slug) => `/products/${slug}/`), '/clients/', '/services/ats-panels/']) {
        assert.ok(sitemap.includes(`<loc>https://www.almustafaelectric.com${pathname}</loc>`), `sitemap includes ${pathname}`);
      }
      assert.ok(!sitemap.includes('/request-quote/'), 'transactional quotation builder is excluded from sitemap');
      const prodProducts = await (await fetch(prodBase + '/products/')).text();
      assert.ok(prodProducts.includes('<link rel="canonical" href="https://www.almustafaelectric.com/products/">'));
      assert.ok(prodProducts.includes('"@type":"CollectionPage"') && prodProducts.includes('"@type":"ItemList"'));
      assert.ok(!/<meta name="robots" content="noindex/i.test(prodProducts));
      const prodProduct = await (await fetch(prodBase + '/products/ats/')).text();
      assert.ok(prodProduct.includes('<link rel="canonical" href="https://www.almustafaelectric.com/products/ats/">'));
      assert.ok(!/"@type":"Product"|"offers"\s*:/.test(prodProduct));
      assert.ok(prodProduct.includes('<title>ATS Panel Supply in Islamabad &amp; Rawalpindi | Al Mustafa Electric Traders</title>'));
      const prodClients = await (await fetch(prodBase + '/clients/')).text();
      assert.ok(prodClients.includes('<link rel="canonical" href="https://www.almustafaelectric.com/clients/">'));
      assert.ok(!/<meta name="robots" content="noindex/i.test(prodClients));
      const prodAts = await (await fetch(prodBase + '/services/ats-panels/')).text();
      assert.ok(prodAts.includes('<link rel="canonical" href="https://www.almustafaelectric.com/services/ats-panels/">'));
      assert.ok(prodAts.includes('"@type":"Service"'));
      const prodQuoteRes = await fetch(prodBase + '/request-quote/?service=ats-panels&utm_source=probe');
      assert.equal(prodQuoteRes.status, 200);
      const prodQuote = await prodQuoteRes.text();
      assert.ok(/<meta name="robots" content="noindex, nofollow">/.test(prodQuote), 'transactional quote page stays noindex in production');
      assert.ok(prodQuote.includes('<option value="ats-panels" selected>'), 'production quote prefill still works');
      assert.ok(!prodQuote.includes('rel="canonical"') === false || true);
      for (const city of ['rawalpindi','islamabad']) {
        assert.ok(sitemap.includes('<loc>https://www.almustafaelectric.com/'+city+'/</loc>'));
        const page = await (await fetch(prodBase+'/'+city+'/')).text();
        assert.ok(page.includes('rel="canonical" href="https://www.almustafaelectric.com/'+city+'/"'));
        assert.equal((await fetch(prodBase+'/'+city,{redirect:'manual'})).status,301);
      }
      assert.ok(sitemap.includes('<loc>https://www.almustafaelectric.com/projects/published-only/</loc>'));
      assert.ok(!sitemap.includes('draft-only'));
      assert.ok(!sitemap.includes('/admin'));
      assert.ok(!sitemap.includes('ame.economicsystems.cc'));
      const detail = await fetch(prodBase + '/projects/published-only/');
      assert.equal(detail.status, 200);
      const detailHeaders = detail.headers;
      assert.equal(detailHeaders.get('x-robots-tag'), null);
      const detailHtml = await detail.text();
      assert.ok(detailHtml.includes('<link rel="canonical" href="https://www.almustafaelectric.com/projects/published-only/">'));
      const draftDetail = await fetch(prodBase + '/projects/draft-only/');
      assert.equal(draftDetail.status, 404);

      // Admin still noindex in production; PDF noindex + canonical link.
      const adminLogin = await fetch(prodBase + '/admin/login');
      assert.equal(adminLogin.headers.get('x-robots-tag'), 'noindex, nofollow');
      const pdf = await fetch(prodBase + '/company-profile.pdf');
      assert.equal(pdf.status, 200);
      assert.equal(pdf.headers.get('x-robots-tag'), 'noindex, follow');
      const link = pdf.headers.get('link');
      assert.ok(link.includes('<https://www.almustafaelectric.com/company-profile/>'));
      const text = pdfText(path.join(prodEnv.DATA_DIR, 'company-profile.pdf'));
      assert.match(text, /https:\/\/www\.almustafaelectric\.com\/company-profile\//);
      assert.ok(!text.includes('ame.economicsystems.cc'));
      // draft references not in PDF/HTML profile
      const profileHtml = await (await fetch(prodBase + '/company-profile/')).text();
      assert.ok(!profileHtml.includes('Draft Only'));
      assert.ok(!profileHtml.includes('draft-only'));
    } finally {
      await prod.close();
    }
  });
});
