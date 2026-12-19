import {
  company,
  telHref,
  whatsappUrl,
  generalWhatsappMessage,
  projectWhatsappMessage,
  projectEnquiryMessage,
} from './company.js';
import { services, serviceGroups, relatedServices, getService } from './services.js';

export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const icons = {
  phone:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  chat:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg>',
  arrow: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  arrowUpRight:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  arrowDown:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  pin:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  download:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 21h16"/></svg>',
  check: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  menu: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7h17M3.5 12h17M3.5 17h17"/></svg>',
  close: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  chevron: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  plus: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
};

export function icon(name) {
  return icons[name] || '';
}

export function formatDateHuman(value) {
  if (!value) return '';
  const s = String(value);
  if (/^\d{4}$/.test(s)) return s;
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  let m = /^(\d{4})-(\d{2})$/.exec(s);
  if (m) {
    const idx = Number(m[2]) - 1;
    if (idx >= 0 && idx < 12) return `${months[idx]} ${m[1]}`;
  }
  m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (m) {
    const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    if (!Number.isNaN(d.getTime())) return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  }
  return s;
}

export function formatDateTime(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Karachi' }).format(d);
}

function callButton(label, { phone = company.phones[0], variant = 'ink', block = false, className = '' } = {}) {
  return `<a class="btn btn-${variant}${block ? ' btn-block' : ''} ${className}" href="${telHref(phone)}">${icon('phone')}<span>${esc(label)}</span></a>`;
}

function waButton(label, message, { variant = 'signal', block = false, className = '' } = {}) {
  return `<a class="btn btn-${variant}${block ? ' btn-block' : ''} ${className}" href="${esc(whatsappUrl(message))}" target="_blank" rel="noopener noreferrer">${icon('chat')}<span>${esc(label)}</span></a>`;
}

function textLink(label, href, { light = false, external = false } = {}) {
  return `<a class="link-arrow${light ? ' link-arrow--light' : ''}" href="${esc(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}><span>${esc(label)}</span>${icon('arrow')}</a>`;
}

function breadcrumb(items, light = false) {
  return `<nav class="crumbs${light ? ' crumbs--light' : ''}" aria-label="Breadcrumb"><ol>${items
    .map((item) => (item.href ? `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>` : `<li aria-current="page">${esc(item.label)}</li>`))
    .join('')}</ol></nav>`;
}

function jsonLdScripts(items) {
  return items
    .filter(Boolean)
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj).replaceAll('<', '\\u003c')}</script>`)
    .join('\n');
}

export function organizationJsonLd(baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#business`,
    name: company.brandName,
    description:
      'Electrical, mechanical and steel work services in Rawalpindi and Islamabad: motor rewinding, generator and pump repair, panels, plant installations and equipment supply.',
    url: `${baseUrl}/`,
    telephone: company.phones.map((p) => p.e164),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${company.address.line1}, ${company.address.line2}`,
      addressLocality: company.address.city,
      addressCountry: company.address.countryCode,
    },
    areaServed: company.serviceArea.map((name) => ({ '@type': 'City', name })),
    image: `${baseUrl}/assets/og-default.png`,
    employee: company.leadership.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.title })),
  };
}

function serviceJsonLd(service, baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.h1,
    serviceType: service.name,
    description: service.summary,
    url: `${baseUrl}/services/${service.slug}/`,
    provider: { '@id': `${baseUrl}/#business` },
    areaServed: company.serviceArea.map((name) => ({ '@type': 'City', name })),
  };
}

function breadcrumbJsonLd(items, baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: `${baseUrl}${item.href || ''}`,
    })),
  };
}

const servicePhotoMap = {
  'motor-rewinding': { file: 'motor-winding.webp', alt: 'Copper windings on a dismantled electric motor stator' },
  'generator-repair': { file: 'generator.webp', alt: 'Heavy diesel generator engine in an industrial room' },
  'pump-repair': { file: 'pump.webp', alt: 'Installed centrifugal water pump and connected pipework' },
  'electrical-panels': { file: 'control-panel.webp', alt: 'Industrial control panel with electrical components' },
  'firefighting-pump-systems': { file: 'plant.webp', alt: 'Pumps and pipework inside an industrial plant room' },
  'industrial-hvac-chillers': { file: 'chiller.webp', alt: 'Industrial water-cooled chiller unit' },
  'equipment-supply': { file: 'pump-equipment.webp', alt: 'Industrial pump, electric motor and variable frequency drive' },
  'electrical-works': { file: 'control-panel.webp', alt: 'Electrical control panel and wiring' },
  'mechanical-works': { file: 'installation.webp', alt: 'Stainless steel industrial equipment and pipework' },
  'steel-works': { file: 'steel-work.webp', alt: 'Steel sections stacked in an industrial fabrication yard' },
};

function servicePhoto(service, className = '', { lazy = true } = {}) {
  const photo = servicePhotoMap[service.slug];
  if (!photo) return '';
  return `<figure class="${className}"><img src="/assets/photography/${photo.file}" alt="${esc(photo.alt)}" width="1000" height="700"${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}></figure>`;
}

function serviceNumber(slug) {
  return String(services.findIndex((s) => s.slug === slug) + 1).padStart(2, '0');
}

function leadershipCards() {
  return company.leadership
    .map(
      (person) => `<article class="leader-card">
        <figure class="leader-photo"><img src="${esc(person.photo)}" alt="${esc(person.name)}, ${esc(person.title)}" width="720" height="720" loading="lazy" decoding="async"></figure>
        <div class="leader-meta"><h3>${esc(person.name)}</h3><p>${esc(person.title)}</p></div>
      </article>`
    )
    .join('');
}

export function layout(opts, content) {
  const {
    title,
    description,
    path,
    baseUrl,
    isProduction,
    jsonLd = [],
    bodyClass = '',
    currentPath = '',
    noindex = false,
    ogType = 'website',
    ogImage = '/assets/og-default.png',
    quickMessage = generalWhatsappMessage,
  } = opts;
  const fullTitle = title.includes('Al Mustafa Engineering') || title.includes('| AME') ? title : `${title} | Al Mustafa Engineering`;
  const canonical = isProduction && path ? `${baseUrl}${path}` : null;
  const ogUrl = `${baseUrl}${path || '/'}`;
  const robotsMeta = noindex || !isProduction ? '<meta name="robots" content="noindex, nofollow">' : '';
  const canonicalLink = canonical ? `<link rel="canonical" href="${esc(canonical)}">` : '';
  const navItems = [
    { href: '/services/', label: 'Services' },
    { href: '/projects/', label: 'Projects' },
    { href: '/about/', label: 'About' },
    { href: '/company-profile/', label: 'Company profile' },
    { href: '/contact-us/', label: 'Contact' },
  ];
  const nav = navItems
    .map((it) => {
      const active = currentPath === it.href || (it.href !== '/' && currentPath.startsWith(it.href));
      const link = `<a href="${it.href}"${active ? ' aria-current="page"' : ''}>${it.label}</a>`;
      if (it.href !== '/services/') return link;
      return `<div class="nav-service-group">
        ${link}<button class="service-menu-toggle" type="button" aria-label="Show all service links" aria-controls="service-menu" aria-expanded="false" data-service-toggle><span class="service-chevron">${icon('chevron')}</span></button>
        <div id="service-menu" class="service-menu-panel" hidden>
          <div class="shell mega-layout">
            <div class="mega-intro">
              <p class="label label--light">Capabilities / 10 services</p>
              <h2>Repairs, works<br>&amp; supply.</h2>
              <a class="link-arrow link-arrow--light" href="/services/"><span>All services</span>${icon('arrow')}</a>
            </div>
            <div class="mega-groups">
              ${Object.values(serviceGroups)
                .map(
                  (group) => `<div class="mega-group"><p class="mega-group-title">${esc(group.title)}</p>${services
                    .filter((s) => s.group === group.id)
                    .map(
                      (s) => `<a class="mega-link" href="/services/${s.slug}/"><span class="mega-num">${serviceNumber(s.slug)}</span><span>${esc(s.shortName)}</span>${icon('arrow')}</a>`
                    )
                    .join('')}</div>`
                )
                .join('')}
            </div>
            <div class="mega-aside">
              <p class="label label--light">Direct line</p>
              <a class="mega-phone" href="${telHref()}">${esc(company.phones[0].display)}</a>
              ${waButton('WhatsApp us', quickMessage, { variant: 'signal', block: true })}
              <p class="mega-note">Rawalpindi · Islamabad<br>Call or WhatsApp directly</p>
            </div>
          </div>
        </div>
      </div>`;
    })
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  ${robotsMeta}
  ${canonicalLink}
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(ogUrl)}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:site_name" content="${esc(company.brandName)}">
  <meta property="og:image" content="${esc(baseUrl + ogImage)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="en_PK">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#111513">
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="preload" href="/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/barlow-condensed-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>
  ${jsonLdScripts(jsonLd)}
</head>
<body class="site ${esc(bodyClass)}">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="masthead" id="site-header">
    <div class="shell masthead-inner">
      <a class="wordmark" href="/">
        <img class="wordmark-mark" src="/assets/ame-mark.webp" alt="" width="58" height="51">
        <span class="wordmark-copy"><span class="wordmark-top">Al Mustafa</span><span class="wordmark-bottom">Engineering</span></span>
      </a>
      <nav class="primary-nav" id="primary-nav" aria-label="Primary">
        <div class="nav-links">${nav}</div>
        <div class="nav-mobile-actions">
          ${callButton(`Call ${company.phones[0].display}`, { variant: 'outline-light', block: true })}
          ${waButton('WhatsApp us', quickMessage, { variant: 'signal', block: true })}
          <p class="nav-mobile-note">Shop # 27, Al-Nafees Market, City Sadar Road, Rawalpindi</p>
        </div>
      </nav>
      <div class="masthead-actions">
        <a class="phone-link header-call" href="${telHref()}">${icon('phone')}<span class="phone-link-copy"><small>Call direct</small><strong>${esc(company.phones[0].display)}</strong></span></a>
        ${waButton('WhatsApp', quickMessage, { variant: 'signal', className: 'header-wa' })}
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu" data-nav-toggle><span class="nav-toggle-open">${icon('menu')}</span><span class="nav-toggle-close">${icon('close')}</span></button>
      </div>
    </div>
  </header>

  <main id="main" tabindex="-1">
    ${content}
  </main>

  <footer class="site-footer">
    <div class="shell footer-cta">
      <div>
        <p class="label label--light">Start a conversation</p>
        <h2>Equipment down,<br>or a project to scope?</h2>
      </div>
      <div class="footer-cta-side">
        <p>Send a nameplate photo, describe the fault or share the requirement. We will discuss the next step directly.</p>
        <div class="button-row">
          ${waButton('WhatsApp us', quickMessage, { variant: 'signal' })}
          ${callButton(company.phones[0].display, { variant: 'outline-light' })}
        </div>
      </div>
    </div>
    <div class="shell footer-grid">
      <div class="footer-brand">
        <a class="wordmark wordmark--light" href="/">
          <img class="wordmark-mark" src="/assets/ame-mark.webp" alt="" width="58" height="51">
          <span class="wordmark-copy"><span class="wordmark-top">Al Mustafa</span><span class="wordmark-bottom">Engineering</span></span>
        </a>
        <p class="footer-desc">Electrical, mechanical and steel work enquiries; motor, pump and generator repair, installation and equipment supply.</p>
        <address>${esc(company.address.line1)}<br>${esc(company.address.line2)}<br>${esc(company.address.city)}, ${esc(company.address.country)}</address>
      </div>
      <div class="footer-col">
        <p class="footer-heading">Services</p>
        <ul class="footer-links footer-links--split">
          ${services.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.shortName)}</a></li>`).join('')}
        </ul>
      </div>
      <div class="footer-col">
        <p class="footer-heading">Company</p>
        <ul class="footer-links">
          <li><a href="/about/">About</a></li>
          <li><a href="/projects/">Projects</a></li>
          <li><a href="/company-profile/">Company profile</a></li>
          <li><a href="/company-profile.pdf">Download PDF profile</a></li>
          <li><a href="/contact-us/">Contact</a></li>
          <li><a href="/privacy/">Privacy</a></li>
          <li><a href="/assets/photography/credits.html">Photography credits</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <p class="footer-heading">Contact</p>
        <ul class="footer-contact">
          <li><a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a><span>Primary</span></li>
          <li><a href="${telHref(company.phones[1])}">${esc(company.phones[1].display)}</a><span>Secondary</span></li>
          <li><a href="${esc(whatsappUrl(quickMessage))}" target="_blank" rel="noopener noreferrer">WhatsApp ${esc(company.whatsapp.display)}</a><span>Messages</span></li>
        </ul>
      </div>
    </div>
    <div class="footer-mega" aria-hidden="true"><span>AL MUSTAFA</span></div>
    <div class="shell footer-legal">
      <p>© ${new Date().getFullYear()} ${esc(company.brandName)}. All rights reserved.</p>
      <p>Rawalpindi · Islamabad</p>
    </div>
  </footer>

  <div class="mobile-action-bar" aria-label="Quick contact actions">
    <a class="mobile-action mobile-action-call" href="${telHref()}">${icon('phone')}<span>Call us</span></a>
    <a class="mobile-action mobile-action-wa" href="${esc(whatsappUrl(quickMessage))}" target="_blank" rel="noopener noreferrer">${icon('chat')}<span>WhatsApp</span></a>
  </div>
</body>
</html>`;
}

export function projectCard(project, { mediaPrefix = '/media/' } = {}) {
  const cover = project.media[0];
  const meta = [project.sector, project.locationLabel, formatDateHuman(project.completionDate)].filter(Boolean).join(' · ');
  return `<article class="case-card">
    <a class="case-card-link" href="/projects/${esc(project.slug)}/">
      ${cover ? `<figure class="case-card-media"><img src="${esc(mediaPrefix + encodeURIComponent(cover.fileName))}" alt="${esc(cover.alt)}" width="900" height="675" loading="lazy" decoding="async"></figure>` : ''}
      <div class="case-card-body">
        <p class="case-card-kicker">${esc(project.serviceIds.map((id) => getService(id)?.shortName || '').filter(Boolean).join(' / '))}</p>
        <h3>${esc(project.title)}</h3>
        <p>${esc(project.summary)}</p>
        ${meta ? `<p class="case-card-meta">${esc(meta)}</p>` : ''}
        <span class="link-arrow"><span>View project</span>${icon('arrow')}</span>
      </div>
    </a>
  </article>`;
}

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------
export function homePage({ projects, baseUrl, isProduction, profileRevision = '1' }) {
  const primary = ['motor-rewinding', 'generator-repair', 'pump-repair', 'electrical-panels'].map(getService);
  const works = ['electrical-works', 'mechanical-works', 'steel-works', 'firefighting-pump-systems', 'industrial-hvac-chillers', 'equipment-supply'].map(getService);
  const featured = (projects.filter((p) => p.featured).length ? projects.filter((p) => p.featured) : projects).slice(0, 3);
  const projectsSection = featured.length
    ? `<section class="section section-cases" aria-labelledby="cases-heading"><div class="shell"><div class="section-head"><div><p class="label">Selected work</p><h2 id="cases-heading">Published project records.</h2></div>${textLink('All projects', '/projects/')}</div><div class="case-grid">${featured.map((p) => projectCard(p)).join('')}</div></div></section>`
    : '';

  const content = `
  <section class="hero" aria-labelledby="hero-heading">
    <div class="shell hero-layout">
      <div class="hero-copy">
        <p class="hero-kicker"><span class="pulse-dot" aria-hidden="true"></span> Rawalpindi · Islamabad <span class="hero-kicker-sep">/</span> Electromechanical works</p>
        <h1 id="hero-heading"><span>Motors, pumps</span><span>&amp; power.</span><em>Kept running.</em></h1>
        <p class="hero-lede">Repair, rewinding and installation for the equipment that keeps homes, businesses and industrial plants moving.</p>
        <div class="button-row hero-actions">
          ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'signal', className: 'btn-lg' })}
          ${callButton(company.phones[0].display, { variant: 'ink', className: 'btn-lg' })}
        </div>
        <dl class="hero-facts">
          <div><dt>10</dt><dd>Service lines</dd></div>
          <div><dt>2</dt><dd>Twin cities served</dd></div>
          <div><dt>1:1</dt><dd>Direct call or WhatsApp</dd></div>
        </dl>
      </div>
      <div class="hero-visual">
        <figure class="hero-image hero-photo-main">
          <picture>
            <source media="(max-width: 760px)" srcset="/assets/photography/industrial-plant-small.webp">
            <img src="/assets/photography/industrial-plant.webp" width="1920" height="1281" fetchpriority="high" alt="Industrial plant machinery with pressure gauges, pipework and drive assemblies">
          </picture>
        </figure>
        <figure class="hero-photo-inset">
          <img src="/assets/photography/hero-motor.webp" width="1600" height="1100" alt="Cutaway industrial electric motor showing copper windings and rotor">
        </figure>
        <a class="hero-scroll" href="#repairs"><span>Explore capabilities</span>${icon('arrowDown')}</a>
      </div>
    </div>
  </section>

  <nav class="capability-rail" aria-label="Primary service groups">
    <div class="shell capability-rail-grid">
      <a href="/services/motor-rewinding/"><span class="rail-num">01</span><span class="rail-name">Motor rewinding</span><span class="rail-note">Rewind &amp; repair</span>${icon('arrow')}</a>
      <a href="/services/generator-repair/"><span class="rail-num">02</span><span class="rail-name">Generators</span><span class="rail-note">Repair &amp; service</span>${icon('arrow')}</a>
      <a href="/services/pump-repair/"><span class="rail-num">03</span><span class="rail-name">Pumps</span><span class="rail-note">Water &amp; submersible</span>${icon('arrow')}</a>
      <a href="/services/steel-works/"><span class="rail-num">04</span><span class="rail-name">Works &amp; supply</span><span class="rail-note">Electrical · mechanical · steel</span>${icon('arrow')}</a>
    </div>
  </nav>

  <section class="section section-repairs" id="repairs" aria-labelledby="repairs-heading">
    <div class="shell">
      <div class="section-head">
        <div>
          <p class="label">01 / Equipment repair</p>
          <h2 id="repairs-heading">When it stops working, we know where to start.</h2>
        </div>
        <div class="section-head-aside">
          <p>From a burnt-out water motor to a generator that will not start. Send the rating, fault and a nameplate photo; we will discuss the repair or replacement.</p>
          ${textLink('All ten services', '/services/')}
        </div>
      </div>
      <div class="repair-grid">
        ${primary
          .map(
            (s, i) => `<article class="repair-card${i === 0 || i === 3 ? ' repair-card--wide' : ''}">
              <a class="repair-card-link" href="/services/${s.slug}/">
                ${servicePhoto(s, 'repair-card-photo')}
                <div class="repair-card-body">
                  <span class="repair-num">${serviceNumber(s.slug)}</span>
                  <div class="repair-card-copy"><h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p></div>
                  <span class="repair-go" aria-hidden="true">${icon('arrowUpRight')}</span>
                </div>
              </a>
            </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-works" aria-labelledby="works-heading">
    <div class="shell works-layout">
      <div class="works-intro">
        <p class="label label--light">02 / Works, supply &amp; technical enquiries</p>
        <h2 id="works-heading">Bigger scopes.<br>One accountable team.</h2>
        <p>Electrical and mechanical works, steel fabrication enquiries, fire pump systems, industrial chillers and equipment supply. Share the specification, BOQ or site requirement and we will scope the work.</p>
        <figure class="works-photo"><img src="/assets/photography/installation.webp" width="1050" height="700" loading="lazy" decoding="async" alt="Stainless steel industrial equipment and connected process pipework"></figure>
        <div class="button-row">
          ${waButton('Discuss a project', projectWhatsappMessage, { variant: 'signal' })}
          ${callButton('Call the team', { variant: 'outline-light' })}
        </div>
      </div>
      <div class="works-list" aria-label="Works and supply services">
        ${works
          .map(
            (s) => `<a class="work-row" href="/services/${s.slug}/">
              <span class="work-row-num">${serviceNumber(s.slug)}</span>
              <span class="work-row-main"><strong>${esc(s.name)}</strong><span>${esc(s.summary)}</span></span>
              <span class="work-row-arrow" aria-hidden="true">${icon('arrow')}</span>
            </a>`
          )
          .join('')}
        ${textLink('Explore all services', '/services/', { light: true })}
      </div>
    </div>
  </section>

  <section class="section section-process" aria-labelledby="process-heading">
    <div class="shell">
      <div class="section-head">
        <div>
          <p class="label">03 / How it works</p>
          <h2 id="process-heading">Straight answers.<br>No runaround.</h2>
        </div>
      </div>
      <div class="process-layout">
        <ol class="process-steps">
          <li><span class="process-num">01</span><div><h3>Tell us what failed</h3><p>Call or send a WhatsApp message with the equipment, observed fault and your locality. A nameplate photo is enough to begin.</p></div></li>
          <li><span class="process-num">02</span><div><h3>We define the scope</h3><p>Share the rating, model or project requirement. We discuss whether a repair, rewinding, replacement or site review is appropriate.</p></div></li>
          <li><span class="process-num">03</span><div><h3>Agree the work</h3><p>Scope, timing and price are confirmed before work begins. We do not publish fixed online prices or response-time promises.</p></div></li>
        </ol>
        <aside class="local-panel">
          <figure><img src="/assets/photography/plant.webp" width="1100" height="733" loading="lazy" decoding="async" alt="Pumps and pipework inside an industrial machinery room"></figure>
          <div class="local-panel-body">
            <p class="label">Rawalpindi base</p>
            <h3>City Sadar Road</h3>
            <address>${esc(company.address.line1)}<br>${esc(company.address.line2)}<br>${esc(company.address.city)}</address>
            ${textLink('Get directions', company.directionsUrl, { external: true })}
          </div>
        </aside>
      </div>
    </div>
  </section>

  ${projectsSection}

  <section class="section section-leadership" aria-labelledby="leaders-heading">
    <div class="shell leadership-layout">
      <div class="leadership-intro">
        <p class="label">04 / Leadership</p>
        <h2 id="leaders-heading">Led from<br>Rawalpindi.</h2>
        <p>Al Mustafa Engineering is led by Umair Mehmood and Waqas Mehmood, serving residential, commercial and industrial customers across Islamabad and Rawalpindi.</p>
        ${textLink('More about the company', '/about/')}
      </div>
      <div class="leaders-grid">${leadershipCards()}</div>
    </div>
  </section>

  <section class="section section-profile" aria-labelledby="profile-heading">
    <div class="shell profile-layout">
      <div class="profile-copy">
        <p class="label label--light">05 / Company profile</p>
        <h2 id="profile-heading">Capabilities,<br>documented.</h2>
        <p>A concise overview of our services, leadership and contact details${projects.length ? ', plus published project experience' : ''}. Download the A4 PDF for your files or review it online before a project discussion.</p>
        <div class="button-row">
          <a class="btn btn-signal" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>
          <a class="btn btn-outline-light" href="/company-profile/">View online ${icon('arrow')}</a>
        </div>
      </div>
      <a class="brochure" href="/company-profile/">
        <span class="brochure-sheet brochure-sheet--back" aria-hidden="true"></span>
        <span class="brochure-sheet brochure-sheet--front">
          <span class="brochure-head"><img src="/assets/ame-mark.webp" alt="" width="42" height="37"><span>Company Profile</span></span>
          <span class="brochure-title">Al Mustafa<br>Engineering</span>
          <span class="brochure-list">
            <span>Motor &amp; generator repair</span>
            <span>Pump &amp; panel services</span>
            <span>Electrical, mechanical &amp; steel works</span>
            <span>Installation &amp; equipment supply</span>
          </span>
          <span class="brochure-foot"><span>Rawalpindi · Islamabad</span><span>Rev ${esc(profileRevision)}</span></span>
        </span>
      </a>
    </div>
  </section>`;

  return layout(
    {
      title: 'Electrical & Mechanical Services in Islamabad & Rawalpindi | Al Mustafa Engineering',
      description:
        'Al Mustafa Engineering offers motor rewinding, generator and water pump repair, electrical, mechanical and steel work enquiries in Islamabad and Rawalpindi. Call or WhatsApp.',
      path: '/',
      currentPath: '/',
      baseUrl,
      isProduction,
      jsonLd: [
        organizationJsonLd(baseUrl),
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          url: `${baseUrl}/`,
          name: company.brandName,
          alternateName: 'AME',
          publisher: { '@id': `${baseUrl}/#business` },
        },
      ],
    },
    content
  );
}

// ---------------------------------------------------------------------------
// Services overview
// ---------------------------------------------------------------------------
export function servicesIndexPage({ baseUrl, isProduction }) {
  const content = `
    <section class="page-intro">
      <div class="shell">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Services' }])}
        <p class="label">Services / 10 capabilities</p>
        <h1>Electrical &amp;<br>mechanical services</h1>
        <div class="page-intro-row">
          <p class="lede">Repair, maintenance, works and equipment supply for homes, businesses and industrial facilities across Islamabad and Rawalpindi. Choose a service to see the scope and what to send for a quotation.</p>
          <div class="page-intro-aside"><span>Not sure which service fits?</span>${waButton('Send us the fault', generalWhatsappMessage, { variant: 'signal' })}</div>
        </div>
      </div>
    </section>
    <nav class="directory-jump" aria-label="Service groups">
      <div class="shell directory-jump-inner">
        <a href="#repair"><span>01</span> Repair &amp; maintenance <em>${String(services.filter((s) => s.group === 'repair').length).padStart(2, '0')}</em></a>
        <a href="#install"><span>02</span> Works, supply &amp; technical <em>${String(services.filter((s) => s.group === 'install').length).padStart(2, '0')}</em></a>
      </div>
    </nav>
    <div class="shell section catalog">
      ${Object.values(serviceGroups)
        .map(
          (group, gi) => `<section class="catalog-group" id="${group.id}" aria-labelledby="group-${group.id}">
            <div class="catalog-group-head">
              <span class="catalog-index">${String(gi + 1).padStart(2, '0')}</span>
              <div><h2 id="group-${group.id}">${esc(group.title)}</h2><p>${esc(group.intro)}</p></div>
            </div>
            <div class="catalog-grid">
              ${services
                .filter((s) => s.group === group.id)
                .map(
                  (s) => `<article class="catalog-card">
                    <a href="/services/${s.slug}/">
                      ${servicePhoto(s, 'catalog-photo')}
                      <div class="catalog-card-body">
                        <span class="catalog-num">${serviceNumber(s.slug)}</span>
                        <h3>${esc(s.name)}</h3>
                        <p>${esc(s.summary)}</p>
                        <span class="link-arrow"><span>View service</span>${icon('arrow')}</span>
                      </div>
                    </a>
                  </article>`
                )
                .join('')}
            </div>
          </section>`
        )
        .join('')}
    </div>`;

  return layout(
    {
      title: 'Electrical & Mechanical Services in Islamabad & Rawalpindi | AME',
      description:
        'Electrical works, mechanical works, steel work, generator repair, motor rewinding and water pump services in Islamabad and Rawalpindi. Find the right service and contact us directly.',
      path: '/services/',
      currentPath: '/services/',
      baseUrl,
      isProduction,
      jsonLd: [
        breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }], baseUrl),
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Electrical and mechanical services',
          url: `${baseUrl}/services/`,
          isPartOf: { '@id': `${baseUrl}/#business` },
        },
      ],
    },
    content
  );
}

// ---------------------------------------------------------------------------
// Service detail
// ---------------------------------------------------------------------------
export function servicePage({ service, projects, baseUrl, isProduction }) {
  const related = relatedServices(service);
  const relatedProjects = projects.filter((p) => p.serviceIds.includes(service.slug)).slice(0, 3);
  const photo = servicePhotoMap[service.slug];
  const poster = photo ? `/assets/photography/${photo.file}` : '/assets/photography/installation.webp';
  const posterAlt = photo ? photo.alt : 'Industrial plant equipment and pipework';
  const content = `
    <section class="service-hero">
      <div class="shell">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: service.name }], true)}
        <div class="service-hero-grid">
          <div class="service-hero-copy">
            <p class="label label--light">${esc(serviceGroups[service.group].title)} / ${serviceNumber(service.slug)}</p>
            <h1>${esc(service.h1)}</h1>
            <p class="lede">${esc(service.lead)}</p>
            <div class="button-row service-actions">
              ${waButton('WhatsApp us', service.whatsappMessage, { variant: 'signal' })}
              ${callButton(company.phones[0].display, { variant: 'outline-light' })}
            </div>
          </div>
          <figure class="service-hero-photo"><img src="${esc(poster)}" alt="${esc(posterAlt)}" width="1000" height="760" fetchpriority="high"></figure>
        </div>
      </div>
    </section>
    <div class="shell section service-body">
      <div class="service-main">
        <section aria-labelledby="help-heading">
          <p class="label">Practical scope</p>
          <h2 id="help-heading">How we can help</h2>
          <div class="problem-grid">
            ${(service.problems || [])
              .map(([title, detail], i) => `<article class="problem-card"><span class="problem-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(title)}</h3><p>${esc(detail)}</p></article>`)
              .join('')}
          </div>
        </section>
        <section aria-labelledby="scope-heading">
          <h2 id="scope-heading">Scope of work</h2>
          <ul class="scope-list">
            ${service.scopeItems.map((item) => `<li>${icon('check')}<span>${esc(item)}</span></li>`).join('')}
          </ul>
        </section>
        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading">Common questions</h2>
          <div class="faq-list">
            ${service.faqs
              .map(
                (f, i) => `<details class="faq-item"${i === 0 ? ' open' : ''}><summary><span>${esc(f.q)}</span><span class="faq-icon" aria-hidden="true">${icon('plus')}</span></summary><div class="faq-answer"><p>${esc(f.a)}</p></div></details>`
              )
              .join('')}
          </div>
        </section>
        ${
          relatedProjects.length
            ? `<section aria-labelledby="related-projects-heading"><h2 id="related-projects-heading">Related project work</h2><div class="case-grid">${relatedProjects.map((p) => projectCard(p)).join('')}</div></section>`
            : ''
        }
      </div>
      <aside class="service-aside">
        <section class="inquiry-card" aria-labelledby="quote-heading">
          <p class="label label--light">Direct enquiry</p>
          <h2 id="quote-heading">For a quotation</h2>
          <p>${esc(service.quotePrompt)}</p>
          <div class="inquiry-actions">
            ${waButton('Send details on WhatsApp', service.whatsappMessage, { variant: 'signal', block: true })}
            ${callButton(`Call ${company.phones[0].display}`, { variant: 'outline-light', block: true })}
          </div>
          ${service.safetyNote ? `<p class="safety-note">${esc(service.safetyNote)}</p>` : ''}
        </section>
        <section class="aside-related" aria-labelledby="related-heading">
          <p class="label">Related services</p>
          <ul class="aside-links">
            ${related.map((r) => `<li><a href="/services/${r.slug}/"><span>${esc(r.name)}</span>${icon('arrow')}</a></li>`).join('')}
          </ul>
        </section>
        <section class="aside-address">
          <p class="label">Rawalpindi location</p>
          <address>${esc(company.address.line1)}<br>${esc(company.address.line2)}<br>${esc(company.address.city)}</address>
          ${textLink('Contact & directions', '/contact-us/')}
        </section>
      </aside>
    </div>`;

  const path = `/services/${service.slug}/`;
  return layout(
    {
      title: service.seoTitle,
      description: service.seoDescription,
      quickMessage: service.whatsappMessage,
      path,
      currentPath: '/services/',
      baseUrl,
      isProduction,
      jsonLd: [
        serviceJsonLd(service, baseUrl),
        organizationJsonLd(baseUrl),
        breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: service.name, href: path }], baseUrl),
      ],
    },
    content
  );
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
export function projectsIndexPage({ projects, baseUrl, isProduction }) {
  const hasProjects = projects.length > 0;
  const content = hasProjects
    ? `
    <section class="page-intro">
      <div class="shell">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Projects' }])}
        <p class="label">Selected work</p>
        <h1>Projects &amp;<br>completed work</h1>
        <div class="page-intro-row"><p class="lede">Published examples of equipment repair, supply and installation work. Every record here has been approved for publication.</p></div>
      </div>
    </section>
    <div class="shell section"><div class="case-grid">${projects.map((p) => projectCard(p)).join('')}</div></div>`
    : `
    <section class="project-empty">
      <div class="shell project-empty-grid">
        <div class="project-empty-copy">
          ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Projects' }])}
          <p class="label label--light">Project references</p>
          <h1>Real work.<br>Shared privately,<br>on request.</h1>
          <p class="lede">Published case studies are added here as verified project records are approved. For references relevant to your equipment, site or tender, contact us directly and share the scope.</p>
          <div class="button-row">
            ${waButton('Request project references', projectWhatsappMessage, { variant: 'signal' })}
            ${callButton(company.phones[0].display, { variant: 'outline-light' })}
          </div>
          <div class="project-empty-links">
            ${textLink('Explore services', '/services/', { light: true })}
            ${textLink('Company profile', '/company-profile/', { light: true })}
            <a class="link-arrow link-arrow--light" href="/company-profile.pdf"><span>Download PDF profile</span>${icon('download')}</a>
          </div>
        </div>
        <figure class="project-empty-photo">
          <img src="/assets/photography/installation.webp" width="1200" height="900" loading="lazy" decoding="async" alt="Stainless steel industrial plant equipment and pipework">
        </figure>
      </div>
    </section>`;

  return layout(
    {
      title: hasProjects ? 'Projects & Work Experience | Al Mustafa Engineering' : 'Project References | Al Mustafa Engineering',
      description: hasProjects
        ? 'Explore published examples of repair, equipment supply and installation work. Contact Al Mustafa Engineering to discuss your requirements.'
        : 'For project references, contact Al Mustafa Engineering to discuss your equipment or installation requirement.',
      path: '/projects/',
      currentPath: '/projects/',
      baseUrl,
      isProduction,
      jsonLd: [breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects/' }], baseUrl)],
    },
    content
  );
}

export function projectPage({ project, baseUrl, isProduction, adminPreview = false }) {
  const mediaPrefix = adminPreview ? '/admin/media/' : '/media/';
  const cover = project.media[0];
  const extraMedia = project.media.slice(1);
  const metaParts = [
    project.locationLabel,
    formatDateHuman(project.completionDate),
    project.executionStatus === 'completed' ? 'Completed' : project.executionStatus === 'ongoing' ? 'Ongoing' : '',
  ].filter(Boolean);
  const related = project.serviceIds.map((id) => getService(id)).filter(Boolean);
  const content = `
    ${adminPreview ? `<div class="admin-preview-bar">Draft preview - not public. Project #${project.id} / status: ${esc(project.status)}. <a href="/admin/projects/${project.id}/edit">Back to editor</a></div>` : ''}
    <section class="project-head">
      <div class="shell">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects/' }, { label: project.title }])}
        <div class="project-head-copy">
          <p class="label">${esc(related.map((s) => s.shortName).join(' / ') || 'Project record')}</p>
          <h1>${esc(project.title)}</h1>
          <p class="lede">${esc(project.summary)}</p>
          ${
            metaParts.length
              ? `<dl class="project-meta">${project.locationLabel ? `<div><dt>Location</dt><dd>${esc(project.locationLabel)}</dd></div>` : ''}${project.sector ? `<div><dt>Sector</dt><dd>${esc(project.sector)}</dd></div>` : ''}${project.completionDate ? `<div><dt>Date</dt><dd>${esc(formatDateHuman(project.completionDate))}</dd></div>` : ''}${project.executionStatus ? `<div><dt>Status</dt><dd>${project.executionStatus === 'completed' ? 'Completed' : 'Ongoing'}</dd></div>` : ''}</dl>`
              : ''
          }
        </div>
      </div>
    </section>
    ${cover ? `<figure class="project-cover"><img src="${esc(mediaPrefix + encodeURIComponent(cover.fileName))}" alt="${esc(cover.alt)}" width="1600" height="1000" fetchpriority="high">${cover.caption ? `<figcaption>${esc(cover.caption)}</figcaption>` : ''}</figure>` : ''}
    <div class="shell section project-body">
      <div class="project-main">
        <section aria-labelledby="project-scope-heading">
          <p class="label">Scope &amp; delivery</p>
          <h2 id="project-scope-heading">Work performed</h2>
          <div class="prose">${project.scope
            .split(/\n{2,}/)
            .filter((p) => p.trim())
            .map((p) => `<p>${esc(p).replaceAll('\n', '<br>')}</p>`)
            .join('')}</div>
        </section>
        ${
          project.equipment.length
            ? `<section aria-labelledby="project-equipment-heading"><h2 id="project-equipment-heading">Equipment &amp; details</h2><dl class="spec-list">${project.equipment.map((row) => `<div><dt>${esc(row.label)}</dt><dd>${esc(row.value)}</dd></div>`).join('')}</dl></section>`
            : ''
        }
        ${project.outcome ? `<section aria-labelledby="project-outcome-heading"><h2 id="project-outcome-heading">Outcome</h2><p class="prose">${esc(project.outcome)}</p></section>` : ''}
        ${
          extraMedia.length
            ? `<section aria-labelledby="project-media-heading"><h2 id="project-media-heading">Photographs</h2><div class="project-gallery">${extraMedia
                .map(
                  (m) => `<figure><img src="${esc(mediaPrefix + encodeURIComponent(m.fileName))}" alt="${esc(m.alt)}" width="1200" height="900" loading="lazy" decoding="async">${m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ''}</figure>`
                )
                .join('')}</div></section>`
            : ''
        }
      </div>
      <aside class="project-aside">
        <div class="inquiry-card">
          <p class="label label--light">Similar requirement?</p>
          <h2>Discuss your project</h2>
          <p>Reference this work when you call or message so the conversation starts with the right context.</p>
          <div class="inquiry-actions">${waButton('WhatsApp us', projectEnquiryMessage(project.title), { variant: 'signal', block: true })}${callButton(company.phones[0].display, { variant: 'outline-light', block: true })}</div>
        </div>
        ${related.length ? `<div class="aside-related"><p class="label">Services in this project</p><ul class="aside-links">${related.map((s) => `<li><a href="/services/${s.slug}/"><span>${esc(s.name)}</span>${icon('arrow')}</a></li>`).join('')}</ul></div>` : ''}
      </aside>
    </div>`;

  const path = `/projects/${project.slug}/`;
  const ogImage = project.media[0] ? `/media/${encodeURIComponent(project.media[0].fileName)}` : '/assets/og-default.png';
  return layout(
    {
      title: `${project.title} | Al Mustafa Engineering`,
      description: project.summary || `Published work by Al Mustafa Engineering: ${project.title}.`,
      path,
      currentPath: '/projects/',
      baseUrl,
      isProduction: isProduction && !adminPreview,
      noindex: adminPreview || project.status !== 'published',
      ogType: 'article',
      ogImage,
      jsonLd: adminPreview
        ? []
        : [
            {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: project.title,
              description: project.summary,
              url: `${baseUrl}${path}`,
              about: { '@id': `${baseUrl}/#business` },
            },
            breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects/' }, { label: project.title, href: path }], baseUrl),
          ],
    },
    content
  );
}

// ---------------------------------------------------------------------------
// About, contact, privacy, 404
// ---------------------------------------------------------------------------
export function aboutPage({ baseUrl, isProduction }) {
  const content = `
    <section class="page-intro">
      <div class="shell">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'About' }])}
        <p class="label">About / Al Mustafa Engineering</p>
        <h1>Engineering grounded<br>in Rawalpindi.</h1>
        <div class="page-intro-row"><p class="lede">Electrical and mechanical services for homes, businesses and industrial facilities across Islamabad and Rawalpindi.</p></div>
      </div>
    </section>
    <section class="about-visual">
      <div class="shell about-visual-grid">
        <figure><img src="/assets/photography/installation.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Stainless steel industrial equipment and pipework"></figure>
        <div class="about-statement">
          <p class="label">Who we are</p>
          <h2>From a failed motor to a plant installation.</h2>
          <p>Al Mustafa Engineering operates from City Sadar Road, Rawalpindi. We handle electrical and mechanical requirements ranging from motor rewinding, water pump and generator repairs to electrical panels, equipment supply, plant installations and steel work enquiries.</p>
          <p>Our customers include households looking for a practical repair, businesses maintaining essential equipment, and contractors and procurement teams specifying larger works. Each enquiry starts with the equipment, site and scope.</p>
        </div>
      </div>
    </section>
    <section class="section about-leadership" id="leadership" aria-labelledby="leadership-heading">
      <div class="shell">
        <div class="section-head"><div><p class="label">Leadership</p><h2 id="leadership-heading">The people behind the work.</h2></div><div class="section-head-aside"><p>Al Mustafa Engineering is led by Umair Mehmood and Waqas Mehmood, serving residential, commercial and industrial customers across the twin cities.</p></div></div>
        <div class="leaders-grid leaders-grid--about">${leadershipCards()}</div>
      </div>
    </section>
    <section class="section section-audiences" aria-labelledby="audience-heading">
      <div class="shell">
        <div class="section-head"><div><p class="label">Who we work with</p><h2 id="audience-heading">Three kinds of requirement.</h2></div></div>
        <div class="audience-grid">
          <article><span class="audience-num">01</span><h3>Homes &amp; residential</h3><p>Water motors, submersible pumps, generators and electric motor repair enquiries for everyday equipment.</p>${textLink('Pump repair', '/services/pump-repair/')}</article>
          <article><span class="audience-num">02</span><h3>Commercial &amp; industrial</h3><p>Generator servicing, electrical panels, mechanical systems, fire pump maintenance and chiller services.</p>${textLink('Mechanical works', '/services/mechanical-works/')}</article>
          <article><span class="audience-num">03</span><h3>Contractors &amp; procurement</h3><p>Installation, equipment sourcing and steel work enquiries. Share specifications, drawings or a bill of quantities.</p>${textLink('Company profile', '/company-profile/')}</article>
        </div>
      </div>
    </section>
    <section class="about-profile-band">
      <div class="shell about-profile-grid">
        <div><p class="label label--light">Capability statement</p><h2>Services, leadership and contact details in one document.</h2><div class="button-row"><a class="btn btn-signal" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>${textLink('View online', '/company-profile/', { light: true })}</div></div>
        <figure><img src="/assets/photography/plant.webp" width="1100" height="733" loading="lazy" decoding="async" alt="Industrial plant pumps and pipework"></figure>
      </div>
    </section>`;

  return layout(
    {
      title: 'About Al Mustafa Engineering | Islamabad & Rawalpindi',
      description:
        'Meet Al Mustafa Engineering and its leadership, based on City Sadar Road, Rawalpindi. Electrical, mechanical and steel work enquiries, repairs, installations and equipment supply.',
      path: '/about/',
      currentPath: '/about/',
      baseUrl,
      isProduction,
      jsonLd: [organizationJsonLd(baseUrl), breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'About', href: '/about/' }], baseUrl)],
    },
    content
  );
}

export function contactPage({ baseUrl, isProduction }) {
  const content = `
    <section class="contact-hero">
      <div class="shell">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Contact' }], true)}
        <div class="contact-hero-grid">
          <div class="contact-hero-copy">
            <p class="label label--light">Contact / Direct line</p>
            <h1>Tell us what<br>needs fixing.</h1>
            <p class="lede">For equipment repairs or project enquiries, call or send the details on WhatsApp. A nameplate photo, model or rating helps us understand the equipment.</p>
            <div class="contact-call-list">
              <a href="${telHref(company.phones[0])}"><span>Primary line</span><strong>${esc(company.phones[0].display)}</strong>${icon('arrowUpRight')}</a>
              <a href="${telHref(company.phones[1])}"><span>Secondary line</span><strong>${esc(company.phones[1].display)}</strong>${icon('arrowUpRight')}</a>
            </div>
            <div class="button-row contact-wa-row">
              ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'signal', className: 'btn-lg' })}
              <span class="contact-wa-number">${esc(company.whatsapp.display)}</span>
            </div>
          </div>
          <aside class="location-card">
            <div class="location-card-photo"><img src="/assets/photography/plant.webp" width="1100" height="733" loading="lazy" decoding="async" alt="Industrial plant room with pumps and pipework"></div>
            <div class="location-card-body">
              <p class="label label--light">Rawalpindi location</p>
              <h2>City Sadar Road</h2>
              <address>${esc(company.address.line1)}<br>${esc(company.address.line2)}<br>${esc(company.address.city)}, ${esc(company.address.country)}</address>
              <p>Serving customers across Islamabad and Rawalpindi from our Rawalpindi location.</p>
              <a class="btn btn-outline-light btn-block" href="${esc(company.directionsUrl)}" target="_blank" rel="noopener noreferrer">${icon('pin')}<span>Get directions</span></a>
            </div>
          </aside>
        </div>
      </div>
    </section>
    <section class="section contact-next">
      <div class="shell contact-next-grid">
        <div><p class="label">Preparation</p><h2>What to send us.</h2></div>
        <ul class="contact-list">
          <li><span>01</span><div><h3>Equipment details</h3><p>Motor, pump or generator type, rating and a clear photo of the nameplate.</p></div></li>
          <li><span>02</span><div><h3>The problem</h3><p>What changed, when it started and whether the equipment runs or is completely dead.</p></div></li>
          <li><span>03</span><div><h3>Location &amp; scope</h3><p>Your area in Islamabad or Rawalpindi, and whether you need repair, replacement or installation.</p></div></li>
        </ul>
      </div>
    </section>`;

  return layout(
    {
      title: 'Contact Al Mustafa Engineering | Islamabad & Rawalpindi',
      description: 'Find our phone, WhatsApp contact and Rawalpindi location. Discuss motor, pump, generator and engineering requirements.',
      path: '/contact-us/',
      currentPath: '/contact-us/',
      baseUrl,
      isProduction,
      jsonLd: [organizationJsonLd(baseUrl), breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact-us/' }], baseUrl)],
    },
    content
  );
}

// ---------------------------------------------------------------------------
// Company profile document (shared by web view and PDF renderer)
// ---------------------------------------------------------------------------
export function profileDocument({ projects, revision, updatedAt, baseUrl, forPdf = false, mediaOrigin = baseUrl }) {
  const updated = formatDateTime(updatedAt) || 'Current edition';
  const projectSection =
    projects.length > 0
      ? `<section class="doc-section doc-projects" aria-labelledby="doc-projects-heading">
          <h2 id="doc-projects-heading">Published project experience</h2>
          <div class="doc-projects-list">
            ${projects
              .map((project) => {
                const meta = [project.sector, project.locationLabel, formatDateHuman(project.completionDate), project.executionStatus === 'completed' ? 'Completed' : project.executionStatus === 'ongoing' ? 'Ongoing' : ''].filter(Boolean).join(' · ');
                return `<article class="doc-project">
                  <div class="doc-project-head"><h3>${esc(project.title)}</h3>${meta ? `<p class="doc-project-meta">${esc(meta)}</p>` : ''}</div>
                  <p class="doc-project-summary">${esc(project.summary)}</p>
                  <div class="doc-project-scope">${esc(project.scope).replaceAll('\n', '<br>')}</div>
                  ${
                    project.equipment.length
                      ? `<table class="doc-table doc-equipment"><caption>Equipment and details</caption><tbody>${project.equipment.map((row) => `<tr><th scope="row">${esc(row.label)}</th><td>${esc(row.value)}</td></tr>`).join('')}</tbody></table>`
                      : ''
                  }
                  ${project.outcome ? `<p class="doc-outcome"><strong>Outcome:</strong> ${esc(project.outcome)}</p>` : ''}
                  <p class="doc-project-services"><strong>Services:</strong> ${project.serviceIds.map((id) => getService(id)?.name).filter(Boolean).map(esc).join(' · ')}</p>
                  ${
                    project.media.length
                      ? `<div class="doc-project-media">${project.media
                          .map((m) => `<figure class="doc-figure"><img src="${forPdf ? (m.dataUri || `${mediaOrigin}/media/${encodeURIComponent(m.fileName)}`) : `/media/${encodeURIComponent(m.fileName)}`}" alt="${esc(m.alt)}">${m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ''}</figure>`)
                          .join('')}</div>`
                      : ''
                  }
                  <p class="doc-project-link"><a href="${baseUrl}/projects/${esc(project.slug)}/">${baseUrl}/projects/${esc(project.slug)}/</a></p>
                </article>`;
              })
              .join('')}
          </div>
        </section>`
      : '';

  return `<article class="profile-doc" aria-label="Al Mustafa Engineering company profile">
    <header class="doc-masthead">
      <div class="doc-masthead-row">
        <div class="doc-wordmark"><img class="doc-mark" src="/assets/ame-mark.webp" alt="" width="58" height="51"><div class="doc-wordmark-name"><span class="doc-wordmark-top">Al Mustafa</span><span class="doc-wordmark-bottom">Engineering</span></div></div>
        <p class="doc-type">Company Profile</p>
      </div>
      <p class="doc-subline">Electrical &amp; mechanical engineering services<br><span>Islamabad &amp; Rawalpindi</span></p>
    </header>
    <section class="doc-section doc-overview" aria-labelledby="doc-overview-heading">
      <h2 id="doc-overview-heading">Company overview</h2>
      <p class="doc-lead">Al Mustafa Engineering is an electromechanical services business based on City Sadar Road, Rawalpindi, serving customers in Islamabad and Rawalpindi.</p>
      <p>Our work covers electric motor rewinding, generator and pump repair, electrical, mechanical and steel work enquiries, equipment supply and plant installations.</p>
      <p class="doc-leadership"><strong>Leadership:</strong> ${company.leadership.map((person) => `${esc(person.name)} (${esc(person.shortTitle)})`).join(' · ')}</p>
    </section>
    <section class="doc-section doc-capabilities" aria-labelledby="doc-capabilities-heading">
      <h2 id="doc-capabilities-heading">Service capabilities</h2>
      <div class="doc-cap-grid">
        ${Object.values(serviceGroups)
          .map(
            (group) => `<div class="doc-cap-group"><h3>${esc(group.title)}</h3>${services
              .filter((s) => s.group === group.id)
              .map((s) => `<div class="doc-service"><h4>${esc(s.name)}</h4><p>${esc(s.summary)}</p></div>`)
              .join('')}</div>`
          )
          .join('')}
      </div>
      <p class="doc-small">Scope, suitability and pricing are confirmed after the equipment, site and requirement are discussed. Regulated or life-safety work remains subject to project-specific design, approvals and acceptance requirements.</p>
    </section>
    ${projectSection}
    <section class="doc-section doc-contact" aria-labelledby="doc-contact-heading">
      <h2 id="doc-contact-heading">Discuss a requirement</h2>
      <p>Call or message with the equipment details, location and scope. For quotation requests, share the relevant non-confidential specification or BOQ through WhatsApp or by phone.</p>
      <div class="doc-contact-grid">
        <div><h3>Telephone</h3><p><a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a> (primary)<br><a href="${telHref(company.phones[1])}">${esc(company.phones[1].display)}</a> (secondary)</p></div>
        <div><h3>WhatsApp</h3><p><a href="${esc(whatsappUrl(generalWhatsappMessage))}">${esc(company.whatsapp.display)}</a></p></div>
        <div><h3>Location</h3><p>${esc(company.address.line1)},<br>${esc(company.address.line2)},<br>${esc(company.address.city)}, ${esc(company.address.country)}</p></div>
        <div><h3>Online profile</h3><p><a href="${esc(baseUrl)}/company-profile/">Al Mustafa Engineering company profile</a><br><span class="doc-url">${esc(baseUrl)}/company-profile/</span></p></div>
      </div>
      <p class="doc-disclaimer">This profile summarises our services and published project details. It is not evidence of licensing, vendor registration or compliance with tender-specific requirements, which are confirmed separately for each project or procurement.</p>
    </section>
    <footer class="doc-footer"><span>${esc(company.brandName)} · ${esc(company.shortLocation)}</span><span>Revision ${esc(revision)} · ${esc(updated)}</span></footer>
  </article>`;
}

export function companyProfilePage({ projects, revision, updatedAt, baseUrl, isProduction }) {
  const hasProjects = projects.length > 0;
  const content = `
    <section class="page-intro page-intro--profile">
      <div class="shell">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Company Profile' }])}
        <p class="label">Capability statement</p>
        <div class="profile-head-row">
          <div><h1>Company<br>profile</h1></div>
          <div class="profile-head-side">
            <p class="lede">${hasProjects ? 'Our services, business details and published project experience in one shareable document.' : 'Our services, leadership and business details in one shareable A4 document.'}</p>
            <div class="button-row">
              <a class="btn btn-signal" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>
              <a class="btn btn-ink" href="/contact-us/">Contact us ${icon('arrow')}</a>
            </div>
            <p class="profile-revision">Revision ${esc(revision)} · Updated ${esc(formatDateTime(updatedAt) || 'current edition')}</p>
          </div>
        </div>
      </div>
    </section>
    <div class="shell profile-stage">
      <div class="profile-doc-frame">${profileDocument({ projects, revision, updatedAt, baseUrl, isProduction, forPdf: false })}</div>
    </div>`;
  return layout(
    {
      title: 'Company Profile & Capabilities | Al Mustafa Engineering',
      description: 'View our company profile and download a PDF with Al Mustafa Engineering’s services, business details and published project experience.',
      path: '/company-profile/',
      currentPath: '/company-profile/',
      baseUrl,
      isProduction,
      bodyClass: 'page-profile',
      jsonLd: [
        breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Company Profile', href: '/company-profile/' }], baseUrl),
        { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Company Profile — Al Mustafa Engineering', url: `${baseUrl}/company-profile/`, about: { '@id': `${baseUrl}/#business` } },
      ],
    },
    content
  );
}

export function privacyPage({ baseUrl, isProduction }) {
  const content = `
    <section class="page-intro page-intro--narrow">
      <div class="shell">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Privacy' }])}
        <p class="label">Legal</p>
        <h1>Privacy notice</h1>
        <p class="lede">How this website handles information.</p>
      </div>
    </section>
    <div class="shell section legal-body">
      <h2>No enquiry forms or accounts</h2>
      <p>This website does not provide customer enquiry forms, quotation forms, file uploads, email capture or customer accounts. It does not collect or store lead information. Customer contact is initiated by you through your own telephone or WhatsApp application using the links shown on the site.</p>
      <h2>Telephone and WhatsApp</h2>
      <p>Calling a telephone link opens your phone application. Opening a WhatsApp link takes you to WhatsApp, which is a separate service with its own privacy policy. Pre-filled text contains general service wording; you can edit it and choose whether to send it.</p>
      <h2>Server logs</h2>
      <p>The hosting server may record basic technical logs such as requested page, time, browser type and network address for security and reliability. Logs are not used to identify visitors or build marketing profiles.</p>
      <h2>Cookies and analytics</h2>
      <p>Public pages do not set marketing cookies and do not load third-party analytics or tracking scripts. The private administration area uses a strictly necessary session cookie for login.</p>
      <h2>Project photographs and content</h2>
      <p>Only content approved for publication is shown. If you are a customer or project contact and want a photograph, caption or reference reviewed or removed, contact us by telephone or WhatsApp.</p>
      <h2>Contact for privacy requests</h2>
      <p>${esc(company.brandName)}<br>${esc(company.address.display)}<br>Primary: <a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a><br>WhatsApp: <a href="${esc(whatsappUrl(generalWhatsappMessage))}">${esc(company.whatsapp.display)}</a></p>
      <p class="legal-updated">Last updated: December 2026. This notice should be reviewed by the business owner before production launch.</p>
    </div>`;
  return layout(
    { title: 'Privacy Notice | Al Mustafa Engineering', description: 'Privacy notice for the Al Mustafa Engineering website.', path: '/privacy/', currentPath: '/privacy/', baseUrl, isProduction, jsonLd: [] },
    content
  );
}

export function notFoundPage({ baseUrl, isProduction }) {
  const content = `
    <section class="not-found">
      <div class="shell">
        <p class="not-found-code">404</p>
        <h1>Page not<br>found.</h1>
        <p class="lede">The page you requested is not available. These links should get you back on track.</p>
        <div class="button-row"><a class="btn btn-signal" href="/">Back to home ${icon('arrow')}</a><a class="btn btn-outline-light" href="/services/">View services</a><a class="btn btn-outline-light" href="/contact-us/">Contact</a></div>
      </div>
    </section>`;
  return layout({ title: 'Page not found | Al Mustafa Engineering', description: 'Page not found.', path: '', currentPath: '', baseUrl, isProduction: false, noindex: true, bodyClass: 'page-404' }, content);
}
