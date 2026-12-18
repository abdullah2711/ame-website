import {
  company,
  telHref,
  whatsappUrl,
  generalWhatsappMessage,
  projectWhatsappMessage,
  serviceWhatsappMessage,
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
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.71 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.71A2 2 0 0 1 22 16.92z"/></svg>',
  chat:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  arrow:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  arrowUpRight:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  pin:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  download:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 21h16"/></svg>',
  file:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M8 13h8M8 17h5"/></svg>',
  menu:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  check:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
};

export function icon(name) {
  return icons[name] || '';
}

export function formatDateHuman(value) {
  if (!value) return '';
  const s = String(value);
  if (/^\d{4}$/.test(s)) return s;
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  let m = /^(\d{4})-(\d{2})$/.exec(s);
  if (m) {
    const idx = Number(m[2]) - 1;
    if (idx >= 0 && idx < 12) return `${months[idx]} ${m[1]}`;
  }
  m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (m) {
    const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    if (!Number.isNaN(d.getTime())) {
      return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    }
  }
  return s;
}

export function formatDateTime(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Karachi',
  }).format(d);
}

function callButton(label, { phone = company.phones[0], variant = 'primary', block = false, className = '' } = {}) {
  return `<a class="btn btn-${variant}${block ? ' btn-block' : ''} ${className}" href="${telHref(phone)}">${icon('phone')}<span>${esc(label)}</span></a>`;
}

function waButton(label, message, { variant = 'secondary', block = false, className = '' } = {}) {
  return `<a class="btn btn-${variant}${block ? ' btn-block' : ''} ${className}" href="${esc(whatsappUrl(message))}" target="_blank" rel="noopener noreferrer">${icon('chat')}<span>${esc(label)}</span></a>`;
}

function breadcrumb(items) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${items
    .map((item, i) => {
      if (!item.href) return `<li aria-current="page">${esc(item.label)}</li>`;
      return `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`;
    })
    .join('')}</ol></nav>`;
}

function jsonLdScripts(items) {
  return items
    .filter(Boolean)
    .map(
      (obj) =>
        `<script type="application/ld+json">${JSON.stringify(obj).replaceAll('<', '\\u003c')}</script>`
    )
    .join('\n');
}

export function organizationJsonLd(baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#business`,
    name: company.brandName,
    alternateName: company.formerName || undefined,
    description:
      'Electromechanical services business in Rawalpindi offering motor rewinding, generator and pump repair, electrical panel work, equipment supply and installation enquiries for Islamabad and Rawalpindi.',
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

/** @param {object} opts */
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
  } = opts;
  const fullTitle = title.includes('Al Mustafa Engineering') || title.includes('| AME')
    ? title
    : `${title} | Al Mustafa Engineering`;
  const canonical = isProduction && path ? `${baseUrl}${path}` : null;
  const ogUrl = `${baseUrl}${path || '/'}`;
  const robotsMeta = noindex || !isProduction ? '<meta name="robots" content="noindex, nofollow">' : '';
  const canonicalLink = canonical ? `<link rel="canonical" href="${esc(canonical)}">` : '';
  const navItems = [
    { href: '/services/', label: 'Services' },
    { href: '/projects/', label: 'Projects' },
    { href: '/about/', label: 'About' },
    { href: '/company-profile/', label: 'Company Profile' },
    { href: '/contact-us/', label: 'Contact' },
  ];
  const nav = navItems
    .map((it) => {
      const active = currentPath === it.href || (it.href !== '/' && currentPath.startsWith(it.href));
      return `<a href="${it.href}"${active ? ' aria-current="page"' : ''}>${it.label}</a>`;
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
  <meta name="theme-color" content="#161D22">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/source-sans-3-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css">
  <script src="/site.js" defer></script>
  ${jsonLdScripts(jsonLd)}
</head>
<body class="${esc(bodyClass)}">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="topline">
    <div class="wrap topline-inner">
      <span class="topline-location">${icon('pin')} Based in Rawalpindi · Serving Islamabad &amp; Rawalpindi</span>
      <a class="topline-call" href="${telHref()}">${icon('phone')} ${esc(company.phones[0].display)}</a>
    </div>
  </div>
  <header class="site-header" id="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/" aria-label="Al Mustafa Engineering — home">
        <span class="brand-top">Al Mustafa</span>
        <span class="brand-bottom">Engineering</span>
      </a>
      <nav class="primary-nav" id="primary-nav" aria-label="Primary">
        <div class="nav-links">${nav}</div>
        <div class="nav-mobile-actions">
          ${callButton(`Call ${company.phones[0].display}`, { variant: 'primary', block: true })}
          ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'secondary', block: true })}
        </div>
      </nav>
      <div class="header-actions">
        <a class="btn btn-primary header-call" href="${telHref()}">${icon('phone')}<span>Call ${esc(company.phones[0].display)}</span></a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu" data-nav-toggle>
          <span class="nav-toggle-open">${icon('menu')}</span>
          <span class="nav-toggle-close">${icon('close')}</span>
        </button>
      </div>
    </div>
  </header>

  <main id="main" tabindex="-1">
    ${content}
  </main>

  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a class="brand brand-light" href="/" aria-label="Al Mustafa Engineering — home">
          <span class="brand-top">Al Mustafa</span>
          <span class="brand-bottom">Engineering</span>
        </a>
        <p class="footer-description">Motor, pump and generator services. Electrical and mechanical installations for Islamabad and Rawalpindi.</p>
        <p class="footer-address">${esc(company.address.display)}</p>
      </div>
      <div class="footer-col">
        <h2 class="footer-heading">Services</h2>
        <ul class="footer-links">
          ${services.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.shortName)}</a></li>`).join('')}
        </ul>
      </div>
      <div class="footer-col">
        <h2 class="footer-heading">Company</h2>
        <ul class="footer-links">
          <li><a href="/about/">About</a></li>
          <li><a href="/projects/">Projects</a></li>
          <li><a href="/company-profile/">Company profile</a></li>
          <li><a href="/company-profile.pdf">Download PDF profile</a></li>
          <li><a href="/contact-us/">Contact</a></li>
          <li><a href="/privacy/">Privacy</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h2 class="footer-heading">Contact</h2>
        <ul class="footer-contact">
          <li><a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)} <span class="muted">(primary)</span></a></li>
          <li><a href="${telHref(company.phones[1])}">${esc(company.phones[1].display)} <span class="muted">(secondary)</span></a></li>
          <li><a href="${esc(whatsappUrl(generalWhatsappMessage))}" target="_blank" rel="noopener noreferrer">WhatsApp ${esc(company.whatsapp.display)}</a></li>
        </ul>
      </div>
    </div>
    <div class="wrap footer-bottom">
      <p>© ${new Date().getFullYear()} ${esc(company.brandName)}. All rights reserved.</p>
      <p>Rawalpindi · Islamabad</p>
    </div>
  </footer>

  <div class="mobile-action-bar" aria-label="Quick contact actions">
    <a class="mobile-action mobile-action-call" href="${telHref()}">${icon('phone')}<span>Call us</span></a>
    <a class="mobile-action mobile-action-wa" href="${esc(whatsappUrl(generalWhatsappMessage))}" target="_blank" rel="noopener noreferrer">${icon('chat')}<span>WhatsApp</span></a>
  </div>
</body>
</html>`;
}

function ctaBand() {
  return `<section class="cta-band" aria-labelledby="cta-heading">
    <div class="wrap cta-band-inner">
      <div>
        <h2 id="cta-heading">Need a repair, equipment or installation?</h2>
        <p>Call us with your requirement, or send the equipment and locality details on WhatsApp. We will discuss the next step with you.</p>
      </div>
      <div class="cta-actions">
        ${callButton('Call us', { variant: 'ochre' })}
        ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'outline-light' })}
      </div>
    </div>
  </section>`;
}

function serviceRows(list) {
  return `<ul class="service-index">${list
    .map(
      (s) => `<li class="service-index-row">
        <a href="/services/${s.slug}/" class="service-index-link">
          <span class="service-index-main">
            <span class="service-index-name">${esc(s.name)}</span>
            <span class="service-index-summary">${esc(s.summary)}</span>
          </span>
          <span class="service-index-meta">${esc(s.cardScope)}</span>
          <span class="service-index-arrow">${icon('arrow')}</span>
        </a>
      </li>`
    )
    .join('')}</ul>`;
}

export function projectCard(project, { mediaPrefix = '/media/' } = {}) {
  const cover = project.media[0];
  const meta = [project.sector, project.locationLabel, formatDateHuman(project.completionDate)]
    .filter(Boolean)
    .join(' · ');
  return `<article class="project-card">
    <a class="project-card-link" href="/projects/${esc(project.slug)}/">
      ${
        cover
          ? `<div class="project-card-media"><img src="${esc(mediaPrefix + cover.fileName)}" alt="${esc(cover.alt)}" width="800" height="600" loading="lazy"></div>`
          : ''
      }
      <div class="project-card-body">
        <p class="project-card-kicker">${esc(project.serviceIds.map((id) => getService(id)?.shortName || '').filter(Boolean).join(' · '))}</p>
        <h3>${esc(project.title)}</h3>
        <p class="project-card-summary">${esc(project.summary)}</p>
        ${meta ? `<p class="project-card-meta">${esc(meta)}</p>` : ''}
        <span class="text-link">View project ${icon('arrow')}</span>
      </div>
    </a>
  </article>`;
}

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------
export function homePage({ projects, baseUrl, isProduction }) {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const featuredList = featured.length ? featured : projects.slice(0, 3);
  const projectSection =
    featuredList.length > 0
      ? `<section class="section section-projects" aria-labelledby="projects-heading">
          <div class="wrap">
            <div class="section-head">
              <p class="eyebrow">Project experience</p>
              <h2 id="projects-heading">Explore the equipment and systems we have worked on.</h2>
            </div>
            <div class="project-grid">${featuredList.map((p) => projectCard(p)).join('')}</div>
            <p class="section-foot"><a class="text-link" href="/projects/">View all projects ${icon('arrow')}</a></p>
          </div>
        </section>`
      : `<section class="section section-planning" aria-labelledby="planning-heading">
          <div class="wrap planning-layout">
            <div class="planning-intro">
              <p class="eyebrow">Planning an installation?</p>
              <h2 id="planning-heading">Discuss the scope before the work begins.</h2>
              <p>Pump and control panels, firefighting pump systems and industrial HVAC or chiller installations are planned around the site and specification. Share the requirement or proposed scope so the work can be discussed.</p>
              <div class="button-row">
                ${waButton('Discuss your project', projectWhatsappMessage, { variant: 'primary' })}
                <a class="text-link" href="/company-profile/">View company profile ${icon('arrow')}</a>
              </div>
            </div>
            <div class="planning-scope">
              <div class="scope-block">
                <h3>Installations &amp; equipment</h3>
                <ul class="link-list">
                  <li><a href="/services/firefighting-pump-systems/">Firefighting pump systems ${icon('arrow')}</a></li>
                  <li><a href="/services/industrial-hvac-chillers/">Industrial HVAC &amp; chillers ${icon('arrow')}</a></li>
                  <li><a href="/services/equipment-supply/">Motor, pump &amp; generator supply ${icon('arrow')}</a></li>
                </ul>
              </div>
              <div class="scope-block">
                <h3>Enquiries for facilities &amp; projects</h3>
                <p>Share drawings, a specification or a BOQ through the verified WhatsApp conversation or by phone. No documents are uploaded to this website.</p>
                <a class="text-link" href="/contact-us/">Contact details ${icon('arrow')}</a>
              </div>
            </div>
          </div>
        </section>`;

  const content = `
  <section class="hero" aria-labelledby="hero-heading">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">Al Mustafa Engineering · Rawalpindi</p>
        <h1 id="hero-heading">Motors, pumps, power and industrial systems.</h1>
        <p class="hero-lead">Al Mustafa Engineering provides electric motor rewinding, generator and pump repair, equipment supply and electromechanical installation services in Islamabad and Rawalpindi.</p>
        <div class="button-row hero-actions">
          ${callButton('Call us', { variant: 'primary' })}
          ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'secondary' })}
        </div>
        <p class="hero-location">${icon('pin')} Based on City Sadar Road, Rawalpindi</p>
      </div>
      <aside class="hero-board" aria-label="Scope of work">
        <div class="hero-board-head">
          <span class="hero-board-label">Scope of work</span>
          <span class="hero-board-note">Repair · Supply · Installation</span>
        </div>
        <div class="hero-board-list">
          ${services
            .map(
              (s) => `<a class="hero-board-row" href="/services/${s.slug}/">
                <span class="hero-board-name">${esc(s.name)}</span>
                <span class="hero-board-scope">${esc(s.cardScope)}</span>
                <span class="hero-board-arrow">${icon('arrow')}</span>
              </a>`
            )
            .join('')}
        </div>
        <div class="hero-board-foot">
          <span>Islamabad &amp; Rawalpindi</span>
          <span>${esc(company.phones[0].display)}</span>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section-help" aria-labelledby="help-heading">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">How we can help</p>
        <h2 id="help-heading">Two ways to start a conversation.</h2>
      </div>
      <div class="help-grid">
        <article class="help-block">
          <h3>Repairs and equipment supply</h3>
          <p>Motor rewinding, generator servicing, pump repairs and replacement equipment. Send us the equipment type, its rating or a photo of the nameplate, and the issue you are facing.</p>
          <div class="button-row">
            <a class="text-link" href="/services/#repair">View repair services ${icon('arrow')}</a>
            ${waButton('Send equipment details', 'Assalam-o-Alaikum, I need help with a repair or replacement equipment. Location: __. Equipment type/rating: __. Issue: __.', { variant: 'primary' })}
          </div>
        </article>
        <article class="help-block">
          <h3>Engineering and installation work</h3>
          <p>Pump and control panels, firefighting pump systems and industrial HVAC or chillers. Share your specification or proposed scope so we can discuss the requirement.</p>
          <div class="button-row">
            <a class="text-link" href="/services/#install">View installation services ${icon('arrow')}</a>
            ${waButton('Discuss an installation', projectWhatsappMessage, { variant: 'primary' })}
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-services" aria-labelledby="services-heading">
    <div class="wrap">
      <div class="section-head section-head-row">
        <div>
          <p class="eyebrow">Our services</p>
          <h2 id="services-heading">Electrical and mechanical services for essential equipment.</h2>
        </div>
        <a class="text-link" href="/services/">View all services ${icon('arrow')}</a>
      </div>
      ${serviceRows(services)}
    </div>
  </section>

  ${projectSection}

  <section class="section section-profile" aria-labelledby="profile-heading">
    <div class="wrap profile-preview-grid">
      <div class="profile-cover" aria-hidden="true">
        <div class="profile-cover-top">
          <span class="profile-cover-brand">Al Mustafa<br>Engineering</span>
          <span class="profile-cover-tag">Company Profile</span>
        </div>
        <div class="profile-cover-rule"></div>
        <p class="profile-cover-title">Electrical &amp; mechanical services</p>
        <p class="profile-cover-loc">Islamabad &amp; Rawalpindi</p>
        <ul class="profile-cover-list">
          <li>Repair &amp; maintenance</li>
          <li>Equipment supply</li>
          <li>Installation enquiries</li>
        </ul>
        <div class="profile-cover-foot">
          <span>Rawalpindi, Pakistan</span>
          <span>Company capabilities</span>
        </div>
      </div>
      <div class="profile-copy">
        <p class="eyebrow">Company profile</p>
        <h2 id="profile-heading">Capabilities and published work in one document.</h2>
        <p>A consolidated overview of Al Mustafa Engineering’s service capabilities, company information and published project experience. View it online or download a PDF for vendor evaluation and project discussions.</p>
        <div class="button-row">
          <a class="btn btn-primary" href="/company-profile/">View company profile ${icon('arrow')}</a>
          <a class="btn btn-secondary" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-area" aria-labelledby="area-heading">
    <div class="wrap area-grid">
      <div>
        <p class="eyebrow">Service area</p>
        <h2 id="area-heading">From our Rawalpindi location, we serve Islamabad and Rawalpindi.</h2>
      </div>
      <div class="area-copy">
        <p>Contact us with your equipment or site requirements to discuss the next step.</p>
        <address>
          <strong>${esc(company.brandName)}</strong><br>
          ${esc(company.address.line1)}<br>
          ${esc(company.address.line2)}, ${esc(company.address.city)}
        </address>
        <div class="button-row">
          <a class="text-link" href="${esc(company.directionsUrl)}" target="_blank" rel="noopener noreferrer">${icon('pin')} Get directions</a>
          <a class="text-link" href="/contact-us/">Contact details ${icon('arrow')}</a>
        </div>
      </div>
    </div>
  </section>

  ${ctaBand()}`;

  return layout(
    {
      title: 'Al Mustafa Engineering | Motor, Pump & Generator Services',
      description:
        'Motor rewinding, generator and pump services, equipment supply and installation in Islamabad and Rawalpindi. Call or WhatsApp to discuss your requirement.',
      path: '/',
      currentPath: '/',
      baseUrl,
      isProduction,
      jsonLd: [organizationJsonLd(baseUrl)],
    },
    content
  );
}

// ---------------------------------------------------------------------------
// Services overview
// ---------------------------------------------------------------------------
export function servicesIndexPage({ baseUrl, isProduction }) {
  const groupSection = (group) => {
    const list = services.filter((s) => s.group === group.id);
    return `<section class="section service-group" id="${group.id}" aria-labelledby="group-${group.id}">
      <div class="wrap">
        <div class="section-head">
          <p class="eyebrow">${esc(group.title)}</p>
          <h2 id="group-${group.id}">${esc(group.intro)}</h2>
        </div>
        ${serviceRows(list)}
      </div>
    </section>`;
  };
  const content = `
    <div class="page-head">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Services' }])}
        <h1>Electrical and mechanical services</h1>
        <p class="page-lead">Repair, servicing, supply and installation for motors, pumps, generators and associated systems. Choose a service below to see the types of work and what to share with us.</p>
      </div>
    </div>
    ${groupSection(serviceGroups.repair)}
    ${groupSection(serviceGroups.install)}
    ${ctaBand()}`;
  return layout(
    {
      title: 'Electrical & Mechanical Services in Islamabad & Rawalpindi | AME',
      description:
        'Browse services for motors, generators, water pumps, electrical panels, firefighting pump systems, HVAC and equipment supply.',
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
  const content = `
    <div class="page-head">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: service.name }])}
        <p class="eyebrow">${esc(serviceGroups[service.group].title)}</p>
        <h1>${esc(service.h1)}</h1>
        <p class="page-lead">${esc(service.lead)}</p>
        <div class="button-row service-head-actions">
          ${callButton('Call us', { variant: 'primary' })}
          ${waButton('WhatsApp us', service.whatsappMessage, { variant: 'secondary' })}
        </div>
      </div>
    </div>
    <div class="wrap service-layout">
      <div class="service-body">
        <section aria-labelledby="scope-heading">
          <h2 id="scope-heading">Scope of work</h2>
          <p>${esc(service.scopeIntro)}</p>
          <ul class="check-list">
            ${service.scopeItems.map((item) => `<li>${icon('check')}<span>${esc(item)}</span></li>`).join('')}
          </ul>
          <p class="note-box">${esc(service.consideration)}</p>
        </section>
        <section aria-labelledby="share-heading">
          <h2 id="share-heading">What to share with us</h2>
          <p>Having these details ready helps us understand the equipment and discuss the next step.</p>
          <ul class="check-list">
            ${service.shareItems.map((item) => `<li>${icon('check')}<span>${esc(item)}</span></li>`).join('')}
          </ul>
          <p class="note-box note-safety">${esc(service.safetyNote)}</p>
        </section>
        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading">Common questions</h2>
          <div class="faq-list">
            ${service.faqs
              .map(
                (f) => `<div class="faq-item">
                  <h3>${esc(f.q)}</h3>
                  <p>${esc(f.a)}</p>
                </div>`
              )
              .join('')}
          </div>
        </section>
        ${
          relatedProjects.length
            ? `<section aria-labelledby="related-projects-heading">
                <h2 id="related-projects-heading">Published project experience</h2>
                <div class="project-grid">${relatedProjects
                  .map((p) => projectCard(p))
                  .join('')}</div>
                <p><a class="text-link" href="/projects/">View all projects ${icon('arrow')}</a></p>
              </section>`
            : ''
        }
      </div>
      <aside class="service-aside">
        <div class="aside-card">
          <h2>Discuss this service</h2>
          <p>Share the equipment details and your locality. We will discuss whether a visit, workshop assessment or supply enquiry is appropriate.</p>
          <div class="aside-actions">
            ${callButton('Call us', { variant: 'primary', block: true })}
            ${waButton('WhatsApp us', service.whatsappMessage, { variant: 'secondary', block: true })}
          </div>
          <dl class="aside-details">
            <div><dt>Primary</dt><dd><a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a></dd></div>
            <div><dt>Secondary</dt><dd><a href="${telHref(company.phones[1])}">${esc(company.phones[1].display)}</a></dd></div>
            <div><dt>Location</dt><dd>${esc(company.address.line1)}, ${esc(company.address.line2)}, ${esc(company.address.city)}</dd></div>
          </dl>
        </div>
        <div class="aside-links">
          <h2>Related services</h2>
          <ul class="link-list">
            ${related
              .map((r) => `<li><a href="/services/${r.slug}/">${esc(r.name)} ${icon('arrow')}</a></li>`)
              .join('')}
          </ul>
        </div>
      </aside>
    </div>
    ${ctaBand()}`;
  const path = `/services/${service.slug}/`;
  return layout(
    {
      title: service.seoTitle,
      description: service.seoDescription,
      path,
      currentPath: '/services/',
      baseUrl,
      isProduction,
      jsonLd: [
        serviceJsonLd(service, baseUrl),
        breadcrumbJsonLd(
          [
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services/' },
            { label: service.name, href: path },
          ],
          baseUrl
        ),
      ],
    },
    content
  );
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
export function projectsIndexPage({ projects, baseUrl, isProduction }) {
  let body;
  if (projects.length > 0) {
    body = `<div class="wrap section">
        <div class="project-grid project-grid-list">${projects.map((p) => projectCard(p)).join('')}</div>
      </div>`;
  } else {
    body = `<div class="wrap section empty-projects">
        <div class="empty-projects-intro">
          <p>For relevant work examples or a project-specific discussion, contact our team. We can talk through the equipment, site and scope directly.</p>
          <div class="button-row">
            ${waButton('Discuss your project', projectWhatsappMessage, { variant: 'primary' })}
            ${callButton('Call us', { variant: 'secondary' })}
          </div>
        </div>
        <div class="capability-groups">
          ${Object.values(serviceGroups)
            .map(
              (g) => `<div class="capability-group">
                <h2>${esc(g.title)}</h2>
                <ul class="link-list">
                  ${services
                    .filter((s) => s.group === g.id)
                    .map((s) => `<li><a href="/services/${s.slug}/">${esc(s.name)} ${icon('arrow')}</a></li>`)
                    .join('')}
                </ul>
              </div>`
            )
            .join('')}
        </div>
        <p class="empty-projects-profile"><a class="text-link" href="/company-profile/">View the company profile ${icon('arrow')}</a></p>
      </div>`;
  }
  const content = `
    <div class="page-head">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Projects' }])}
        ${
          projects.length > 0
            ? `<h1>Projects and completed work</h1>
               <p class="page-lead">Browse published examples of equipment repair, supply and installation work.</p>`
            : `<h1>Project capabilities</h1>
               <p class="page-lead">For relevant work examples or a project-specific discussion, contact our team.</p>`
        }
      </div>
    </div>
    ${body}
    ${ctaBand()}`;
  return layout(
    {
      title: projects.length ? 'Projects & Work Experience | Al Mustafa Engineering' : 'Project Capabilities | Al Mustafa Engineering',
      description: projects.length
        ? 'Explore published examples of our repair, equipment supply and installation work. Contact Al Mustafa Engineering to discuss your requirements.'
        : 'Project capabilities for motors, pumps, generators, electrical panels, firefighting pump systems and industrial HVAC. Contact Al Mustafa Engineering to discuss your requirements.',
      path: '/projects/',
      currentPath: '/projects/',
      baseUrl,
      isProduction,
      jsonLd: [
        breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects/' }], baseUrl),
      ],
    },
    content
  );
}

export function projectPage({ project, baseUrl, isProduction, adminPreview = false }) {
  const mediaPrefix = adminPreview ? '/admin/media/' : '/media/';
  const content = `
    ${
      adminPreview
        ? `<div class="admin-preview-bar">Draft preview — not public. Project #${project.id} · status: ${esc(project.status)}. <a href="/admin/projects/${project.id}/edit">Back to editor</a></div>`
        : ''
    }
    <div class="page-head">
      <div class="wrap">
        ${breadcrumb([
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects/' },
          { label: project.title },
        ])}
        <h1>${esc(project.title)}</h1>
        <p class="page-lead">${esc(project.summary)}</p>
      </div>
    </div>
    <div class="wrap project-layout section">
      <article class="project-body">
        <div class="project-facts">
          <dl>
            ${project.sector ? `<div><dt>Sector / client</dt><dd>${esc(project.sector)}</dd></div>` : ''}
            ${project.locationLabel ? `<div><dt>Location</dt><dd>${esc(project.locationLabel)}</dd></div>` : ''}
            ${project.completionDate ? `<div><dt>Completion date</dt><dd>${esc(formatDateHuman(project.completionDate))}</dd></div>` : ''}
            ${project.executionStatus ? `<div><dt>Execution status</dt><dd>${project.executionStatus === 'completed' ? 'Completed' : 'Ongoing'}</dd></div>` : ''}
            <div><dt>Services</dt><dd>${project.serviceIds
              .map((id) => getService(id))
              .filter(Boolean)
              .map((s) => `<a href="/services/${s.slug}/">${esc(s.shortName)}</a>`)
              .join(', ')}</dd></div>
          </dl>
        </div>
        <section aria-labelledby="project-scope-heading">
          <h2 id="project-scope-heading">Scope and work performed</h2>
          <div class="prose">${project.scope
            .split(/\n{2,}/)
            .filter((p) => p.trim())
            .map((p) => `<p>${esc(p).replaceAll('\n', '<br>')}</p>`)
            .join('')}</div>
        </section>
        ${
          project.equipment.length
            ? `<section aria-labelledby="project-equipment-heading">
                <h2 id="project-equipment-heading">Equipment and details</h2>
                <div class="table-scroll"><table class="data-table">
                  <caption class="visually-hidden">Equipment and verified details for ${esc(project.title)}</caption>
                  <tbody>
                    ${project.equipment
                      .map((row) => `<tr><th scope="row">${esc(row.label)}</th><td>${esc(row.value)}</td></tr>`)
                      .join('')}
                  </tbody>
                </table></div>
              </section>`
            : ''
        }
        ${project.outcome ? `<section aria-labelledby="project-outcome-heading"><h2 id="project-outcome-heading">Outcome</h2><p>${esc(project.outcome)}</p></section>` : ''}
        ${
          project.media.length
            ? `<section aria-labelledby="project-media-heading">
                <h2 id="project-media-heading">Photographs</h2>
                <div class="project-gallery">
                  ${project.media
                    .map(
                      (m) => `<figure class="project-figure">
                        <img src="${esc(mediaPrefix + encodeURIComponent(m.fileName))}" alt="${esc(m.alt)}" width="1200" height="800" loading="lazy">
                        ${m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ''}
                      </figure>`
                    )
                    .join('')}
                </div>
              </section>`
            : ''
        }
      </article>
      <aside class="service-aside">
        <div class="aside-card">
          <h2>Discuss a similar requirement</h2>
          <p>Reference this work when you contact us so the conversation starts with the right context.</p>
          <div class="aside-actions">
            ${waButton('WhatsApp about this work', projectEnquiryMessage(project.title), { variant: 'primary', block: true })}
            ${callButton('Call us', { variant: 'secondary', block: true })}
          </div>
          <dl class="aside-details">
            <div><dt>Primary</dt><dd><a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a></dd></div>
            <div><dt>Location</dt><dd>${esc(company.address.line1)}, ${esc(company.address.line2)}, ${esc(company.address.city)}</dd></div>
          </dl>
        </div>
      </aside>
    </div>
    ${ctaBand()}`;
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
            breadcrumbJsonLd(
              [
                { label: 'Home', href: '/' },
                { label: 'Projects', href: '/projects/' },
                { label: project.title, href: path },
              ],
              baseUrl
            ),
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
    <div class="page-head">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'About' }])}
        <h1>About Al Mustafa Engineering</h1>
        <p class="page-lead">Al Mustafa Engineering is an electromechanical services business based in Rawalpindi, serving customers in Islamabad and Rawalpindi.</p>
      </div>
    </div>
    <div class="wrap section about-layout">
      <div class="prose prose-wide">
        <p>Our work includes the repair and rewinding of motors, maintenance and repair of generators and pumps, equipment supply, and electrical and mechanical installation enquiries.</p>
        <p>From an equipment fault to a larger installation requirement, the starting point is understanding the application and scope. Contact us with the equipment details or project requirements to discuss the work.</p>
      </div>
      <div class="about-panels">
        <section class="info-panel">
          <h2>What we work on</h2>
          <ul class="link-list">
            ${services.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.name)} ${icon('arrow')}</a></li>`).join('')}
          </ul>
        </section>
        <section class="info-panel">
          <h2>Where we are</h2>
          <address>
            ${esc(company.address.line1)}<br>
            ${esc(company.address.line2)}<br>
            ${esc(company.address.city)}, ${esc(company.address.country)}
          </address>
          <p class="muted">Based in Rawalpindi, serving Islamabad and Rawalpindi.</p>
          <div class="button-row">
            ${callButton('Call us', { variant: 'primary' })}
            ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'secondary' })}
          </div>
        </section>
      </div>
      <div class="about-profile-callout">
        <div>
          <h2>Company profile</h2>
          <p>View a consolidated overview of our capabilities and published project experience, or download the PDF for vendor evaluation and project discussions.</p>
        </div>
        <div class="button-row">
          <a class="btn btn-primary" href="/company-profile/">View company profile ${icon('arrow')}</a>
          <a class="btn btn-secondary" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>
        </div>
      </div>
    </div>
    ${ctaBand()}`;
  return layout(
    {
      title: 'About Al Mustafa Engineering | Rawalpindi',
      description:
        'Learn about Al Mustafa Engineering, our electromechanical service capabilities and business location in Rawalpindi.',
      path: '/about/',
      currentPath: '/about/',
      baseUrl,
      isProduction,
      jsonLd: [breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'About', href: '/about/' }], baseUrl)],
    },
    content
  );
}

export function contactPage({ baseUrl, isProduction }) {
  const content = `
    <div class="page-head">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Contact' }])}
        <h1>Contact Al Mustafa Engineering</h1>
        <p class="page-lead">Call or message us with your equipment, location and requirement.</p>
      </div>
    </div>
    <div class="wrap section contact-layout">
      <section class="contact-primary" aria-labelledby="contact-call-heading">
        <h2 id="contact-call-heading">Call or WhatsApp</h2>
        <p class="contact-note">There is no enquiry form on this website. Choose a number to call, or open WhatsApp with a short starter message that you can edit before sending.</p>
        <div class="contact-methods">
          <div class="contact-method">
            <p class="contact-method-label">Primary telephone</p>
            <a class="contact-phone" href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a>
            <p class="contact-method-hint">Call for repairs, equipment and project enquiries.</p>
          </div>
          <div class="contact-method">
            <p class="contact-method-label">Secondary telephone</p>
            <a class="contact-phone" href="${telHref(company.phones[1])}">${esc(company.phones[1].display)}</a>
            <p class="contact-method-hint">Alternative number for enquiries.</p>
          </div>
        </div>
        <div class="contact-wa">
          <div>
            <h3>WhatsApp</h3>
            <p>Use WhatsApp on ${esc(company.whatsapp.display)} to share a nameplate photo, equipment model, fault and locality. The message opens in WhatsApp and is not sent until you choose to send it.</p>
          </div>
          ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'primary' })}
        </div>
        <div class="contact-message-examples">
          <h3>Helpful details to include</h3>
          <ul class="check-list">
            <li>${icon('check')}<span>Equipment type, model or rating if known</span></li>
            <li>${icon('check')}<span>What changed or what you have observed</span></li>
            <li>${icon('check')}<span>Your locality in Islamabad or Rawalpindi</span></li>
            <li>${icon('check')}<span>Whether you need repair, servicing, supply or installation</span></li>
          </ul>
        </div>
        <p class="contact-privacy-note">Please share only the information necessary to discuss your requirement. Do not send identity documents, payment details or confidential tender documents through the website.</p>
      </section>
      <aside class="contact-side">
        <section class="contact-location">
          <h2>Location</h2>
          <address>
            <strong>${esc(company.brandName)}</strong><br>
            ${esc(company.address.line1)}<br>
            ${esc(company.address.line2)}<br>
            ${esc(company.address.city)}, ${esc(company.address.country)}
          </address>
          <p>Based in Rawalpindi, serving Islamabad and Rawalpindi.</p>
          <a class="btn btn-secondary btn-block" href="${esc(company.directionsUrl)}" target="_blank" rel="noopener noreferrer">${icon('pin')}<span>Get directions</span></a>
        </section>
        <section class="contact-side-block">
          <h2>For larger projects</h2>
          <p>If you are preparing a quotation request, BOQ or site review, call to discuss the scope or send the non-confidential specification through the verified WhatsApp conversation.</p>
          <a class="text-link" href="/company-profile/">View company profile ${icon('arrow')}</a>
        </section>
        <section class="contact-side-block">
          <h2>Before you call</h2>
          <p>Please do not open or touch live electrical equipment. External photos and nameplate details are enough to start the discussion safely.</p>
        </section>
      </aside>
    </div>
    ${ctaBand()}`;
  return layout(
    {
      title: 'Contact Al Mustafa Engineering | Islamabad & Rawalpindi',
      description:
        'Find our phone, WhatsApp contact and Rawalpindi location. Discuss motor, pump, generator and engineering requirements.',
      path: '/contact-us/',
      currentPath: '/contact-us/',
      baseUrl,
      isProduction,
      jsonLd: [
        organizationJsonLd(baseUrl),
        breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact-us/' }], baseUrl),
      ],
    },
    content
  );
}

// ---------------------------------------------------------------------------
// Company profile document (shared by web view and PDF renderer)
// ---------------------------------------------------------------------------
export function profileDocument({
  projects,
  revision,
  updatedAt,
  baseUrl,
  isProduction,
  forPdf = false,
  mediaOrigin = baseUrl,
  profileUrl = `${baseUrl}/company-profile/`,
}) {
  const updated = formatDateTime(updatedAt) || 'Current edition';
  const projectSection =
    projects.length > 0
      ? `<section class="doc-section doc-projects" aria-labelledby="doc-projects-heading">
          <h2 id="doc-projects-heading">Published project experience</h2>
          <div class="doc-projects-list">
            ${projects
              .map((project) => {
                const meta = [
                  project.sector,
                  project.locationLabel,
                  formatDateHuman(project.completionDate),
                  project.executionStatus === 'completed' ? 'Completed' : project.executionStatus === 'ongoing' ? 'Ongoing' : '',
                ]
                  .filter(Boolean)
                  .join(' · ');
                return `<article class="doc-project">
                  <div class="doc-project-head">
                    <h3>${esc(project.title)}</h3>
                    ${meta ? `<p class="doc-project-meta">${esc(meta)}</p>` : ''}
                  </div>
                  <p class="doc-project-summary">${esc(project.summary)}</p>
                  <div class="doc-project-scope">${esc(project.scope).replaceAll('\n', '<br>')}</div>
                  ${
                    project.equipment.length
                      ? `<table class="doc-table doc-equipment">
                          <caption>Equipment and details</caption>
                          <tbody>
                            ${project.equipment
                              .map((row) => `<tr><th scope="row">${esc(row.label)}</th><td>${esc(row.value)}</td></tr>`)
                              .join('')}
                          </tbody>
                        </table>`
                      : ''
                  }
                  ${project.outcome ? `<p class="doc-outcome"><strong>Outcome:</strong> ${esc(project.outcome)}</p>` : ''}
                  <p class="doc-project-services"><strong>Services:</strong> ${project.serviceIds
                    .map((id) => getService(id)?.name)
                    .filter(Boolean)
                    .map(esc)
                    .join(' · ')}</p>
                  ${
                    project.media.length
                      ? `<div class="doc-project-media">${project.media
                          .map(
                            (m) => `<figure class="doc-figure">
                              <img src="${forPdf ? (m.dataUri || `${mediaOrigin}${forPdfMediaPrefix}${encodeURIComponent(m.fileName)}`) : `/media/${encodeURIComponent(m.fileName)}`}" alt="${esc(m.alt)}">
                              ${m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ''}
                            </figure>`
                          )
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
    <header class="doc-cover">
      <div class="doc-cover-top">
        <div class="doc-wordmark"><span class="doc-wordmark-top">Al Mustafa</span><span class="doc-wordmark-bottom">Engineering</span></div>
        <p class="doc-type">Company Profile</p>
      </div>
      <p class="doc-kicker">Electrical &amp; mechanical services · Islamabad &amp; Rawalpindi</p>
      ${forPdf ? `<h1 class="doc-cover-heading">Capabilities, company information and published project experience.</h1>` : `<p class="doc-cover-heading">Capabilities, company information and published project experience.</p>`}
      <div class="doc-cover-bottom">
        <div>
          <p class="doc-cover-label">Prepared for</p>
          <p>Customers, contractors, facilities and procurement teams reviewing Al Mustafa Engineering.</p>
        </div>
        <div>
          <p class="doc-cover-label">Edition</p>
          <p>Revision ${esc(revision)} · ${esc(updated)}</p>
        </div>
      </div>
    </header>

    <section class="doc-section" aria-labelledby="doc-overview-heading">
      <h2 id="doc-overview-heading">Company overview</h2>
      <p>Al Mustafa Engineering is an electromechanical services business based on City Sadar Road in Rawalpindi. We serve customers in Islamabad and Rawalpindi, from individual equipment repairs to equipment supply and larger installation enquiries.</p>
      <p>Our work covers electric motor rewinding and repair, generator repair and servicing, water and submersible pump services, electrical panel and starter work, firefighting pump systems, industrial HVAC and chillers, and the supply of motors, pumps and generators.</p>
      <div class="doc-facts">
        <div><span class="doc-fact-label">Based in</span><span>${esc(company.address.city)}, ${esc(company.address.country)}</span></div>
        <div><span class="doc-fact-label">Service area</span><span>${esc(company.serviceArea.join(' & '))}</span></div>
        <div><span class="doc-fact-label">Location</span><span>${esc(company.address.line1)}, ${esc(company.address.line2)}</span></div>
        <div><span class="doc-fact-label">Primary telephone</span><span><a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a></span></div>
        <div><span class="doc-fact-label">Secondary telephone</span><span><a href="${telHref(company.phones[1])}">${esc(company.phones[1].display)}</a></span></div>
        <div><span class="doc-fact-label">WhatsApp</span><span><a href="${esc(whatsappUrl(generalWhatsappMessage))}">${esc(company.whatsapp.display)}</a></span></div>
      </div>
    </section>

    <section class="doc-section" aria-labelledby="doc-capabilities-heading">
      <h2 id="doc-capabilities-heading">Service capabilities</h2>
      <p>Repair, servicing, supply and installation enquiries for motors, pumps, generators and associated systems.</p>
      <table class="doc-table doc-capability-table">
        <caption>Services and scope of enquiries</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Scope of enquiries</th></tr></thead>
        <tbody>
          ${services
            .map(
              (s) => `<tr>
                <th scope="row">${esc(s.name)}</th>
                <td><span class="doc-cap-summary">${esc(s.summary)}</span><br>${s.scopeItems.map(esc).join(' · ')}</td>
              </tr>`
            )
            .join('')}
        </tbody>
      </table>
      <p class="doc-small">Scope, suitability and pricing are confirmed after the equipment, site and requirement are discussed. Regulated or life-safety work remains subject to project-specific design, approvals and acceptance requirements.</p>
    </section>

    ${projectSection}

    <section class="doc-section doc-contact" aria-labelledby="doc-contact-heading">
      <h2 id="doc-contact-heading">Discuss a requirement</h2>
      <p>Call or message with the equipment details, location and scope. For quotation requests, share the relevant non-confidential specification or BOQ through the verified WhatsApp conversation or by phone.</p>
      <div class="doc-contact-grid">
        <div>
          <h3>Telephone</h3>
          <p><a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a> (primary)<br><a href="${telHref(company.phones[1])}">${esc(company.phones[1].display)}</a> (secondary)</p>
        </div>
        <div>
          <h3>WhatsApp</h3>
          <p><a href="${esc(whatsappUrl(generalWhatsappMessage))}">${esc(company.whatsapp.display)}</a></p>
        </div>
        <div>
          <h3>Location</h3>
          <p>${esc(company.address.line1)},<br>${esc(company.address.line2)},<br>${esc(company.address.city)}, ${esc(company.address.country)}</p>
        </div>
        <div>
          <h3>Online profile</h3>
          <p><a href="${esc(profileUrl)}">Al Mustafa Engineering company profile</a><br><span class="doc-url">${esc(profileUrl)}</span></p>
        </div>
      </div>
      <p class="doc-disclaimer">This profile is a summary of service capabilities and published project information. It is not evidence of licensing, vendor registration or compliance with tender-specific requirements, which are confirmed separately for each project or procurement.</p>
    </section>

    <footer class="doc-footer">
      <span>${esc(company.brandName)} · ${esc(company.shortLocation)}</span>
      <span>Profile revision ${esc(revision)} · ${esc(updated)}</span>
    </footer>
  </article>`;
}

const forPdfMediaPrefix = '/media/';

export function companyProfilePage({ projects, revision, updatedAt, baseUrl, isProduction }) {
  const content = `
    <div class="page-head profile-head">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Company Profile' }])}
        <div class="profile-head-row">
          <div>
            <h1>Company profile</h1>
            <p class="page-lead">View Al Mustafa Engineering’s capabilities and published project experience in a document prepared for sharing and review.</p>
          </div>
          <div class="profile-toolbar">
            <a class="btn btn-primary" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>
            ${callButton('Call us', { variant: 'secondary' })}
            ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'secondary' })}
          </div>
        </div>
        <p class="profile-revision">Revision ${esc(revision)} · Updated ${esc(formatDateTime(updatedAt) || 'current edition')}</p>
      </div>
    </div>
    <div class="wrap profile-doc-wrap">
      ${profileDocument({ projects, revision, updatedAt, baseUrl, isProduction, forPdf: false })}
    </div>
    ${ctaBand()}`;
  return layout(
    {
      title: 'Company Profile & Capabilities | Al Mustafa Engineering',
      description:
        'View our company profile and download a PDF of verified company information, capabilities and published project experience.',
      path: '/company-profile/',
      currentPath: '/company-profile/',
      baseUrl,
      isProduction,
      bodyClass: 'page-profile',
      jsonLd: [
        breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Company Profile', href: '/company-profile/' }], baseUrl),
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'Company Profile — Al Mustafa Engineering',
          url: `${baseUrl}/company-profile/`,
          about: { '@id': `${baseUrl}/#business` },
        },
      ],
    },
    content
  );
}

export function privacyPage({ baseUrl, isProduction }) {
  const content = `
    <div class="page-head">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Privacy' }])}
        <h1>Privacy notice</h1>
        <p class="page-lead">How this website handles information.</p>
      </div>
    </div>
    <div class="wrap section prose prose-wide privacy-body">
      <h2>No enquiry forms or accounts</h2>
      <p>This website does not provide customer enquiry forms, quotation forms, file uploads, email capture or customer accounts. It does not collect or store lead information. All customer contact is initiated by you through your own telephone or WhatsApp application using the links shown on the site.</p>
      <h2>Telephone and WhatsApp</h2>
      <p>Calling a telephone link opens your phone application. Opening a WhatsApp link takes you to WhatsApp, which is a separate service with its own privacy policy. Pre-filled text contains only general service wording; you can edit it and choose whether to send it. Messages and calls are handled outside this website.</p>
      <h2>Server logs</h2>
      <p>Like most websites, the hosting server may record basic technical logs such as the requested page, time, browser type and network address for security and reliability. Logs are not used to identify visitors or to build marketing profiles, and are not shared publicly.</p>
      <h2>Cookies and analytics</h2>
      <p>This website does not set marketing cookies and does not load third-party analytics or tracking scripts. The private administration area uses a strictly necessary session cookie for login; it is not used on public pages.</p>
      <h2>Project photographs and content</h2>
      <p>Only content approved for publication is shown. If you are a customer or project contact and want a photograph, caption or reference reviewed or removed, contact us by telephone or WhatsApp using the details below and we will review the request.</p>
      <h2>Contact for privacy requests</h2>
      <p>${esc(company.brandName)}<br>${esc(company.address.display)}<br>Primary: <a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a><br>WhatsApp: <a href="${esc(whatsappUrl(generalWhatsappMessage))}">${esc(company.whatsapp.display)}</a></p>
      <p class="muted">Last updated: December 2026. This notice should be reviewed by the business owner before production launch.</p>
    </div>`;
  return layout(
    {
      title: 'Privacy Notice | Al Mustafa Engineering',
      description: 'Privacy notice for the Al Mustafa Engineering website.',
      path: '/privacy/',
      currentPath: '/privacy/',
      baseUrl,
      isProduction,
      jsonLd: [],
    },
    content
  );
}

export function notFoundPage({ baseUrl, isProduction }) {
  const content = `
    <div class="wrap section not-found">
      <p class="eyebrow">404</p>
      <h1>Page not found</h1>
      <p class="page-lead">The page you requested is not available. These links may help you find what you need.</p>
      <div class="button-row">
        <a class="btn btn-primary" href="/">Home ${icon('arrow')}</a>
        <a class="btn btn-secondary" href="/services/">Services</a>
        <a class="btn btn-secondary" href="/contact-us/">Contact</a>
      </div>
    </div>`;
  return layout(
    {
      title: 'Page not found | Al Mustafa Engineering',
      description: 'Page not found.',
      path: '',
      currentPath: '',
      baseUrl,
      isProduction: false,
      noindex: true,
      bodyClass: 'page-404',
    },
    content
  );
}
