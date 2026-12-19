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
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.71 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.71A2 2 0 0 1 22 16.92z"/></svg>',
  chat:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  arrow:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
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

function inlineCall(label = 'Call') {
  return `<a class="inline-call" href="${telHref()}">${icon('phone')}<span>${esc(label)} ${esc(company.phones[0].display)}</span></a>`;
}

function breadcrumb(items) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${items
    .map((item) =>
      item.href
        ? `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`
        : `<li aria-current="page">${esc(item.label)}</li>`
    )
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
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="preload" href="/fonts/source-sans-3-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css">
  <script src="/site.js" defer></script>
  ${jsonLdScripts(jsonLd)}
</head>
<body class="${esc(bodyClass)}">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header" id="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/" aria-label="Al Mustafa Engineering — home">
        <img class="brand-mark" src="/assets/ame-mark.webp" alt="" width="58" height="51">
        <span class="brand-name"><span class="brand-top">Al Mustafa</span><span class="brand-bottom">Engineering</span></span>
      </a>
      <nav class="primary-nav" id="primary-nav" aria-label="Primary">
        <div class="nav-links">${nav}</div>
        <div class="nav-mobile-actions">
          ${callButton('Call us', { variant: 'primary', block: true })}
          ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'accent', block: true })}
        </div>
      </nav>
      <div class="header-actions">
        <a class="header-phone header-call" href="${telHref()}">${icon('phone')}<span>${esc(company.phones[0].display)}</span></a>
        ${waButton('WhatsApp', generalWhatsappMessage, { variant: 'accent', className: 'header-wa' })}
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
          <img class="brand-mark" src="/assets/ame-mark.webp" alt="" width="58" height="51">
          <span class="brand-name"><span class="brand-top">Al Mustafa</span><span class="brand-bottom">Engineering</span></span>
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
          <li><a href="/assets/photography/credits.html">Photography credits</a></li>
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

const photography = {
  'motor-rewinding': { file: 'motor-winding.webp', alt: 'Copper windings on a dismantled electric motor stator' },
  'generator-repair': { file: 'generator.webp', alt: 'Heavy diesel engine in an industrial generator room' },
  'pump-repair': { file: 'pump.webp', alt: 'Large centrifugal pump and its drive assembly' },
  'firefighting-pump-systems': { file: 'plant.webp', alt: 'Pumps and pipework inside a machinery room' },
  'equipment-supply': { file: 'hero-motor.webp', alt: 'Cross-section of an industrial electric motor showing its windings and rotor' },
};

function servicePhoto(service, cssClass = 'service-photo') {
  const photo = photography[service.slug];
  return photo ? `<figure class="${cssClass}"><img src="/assets/photography/${photo.file}" alt="${esc(photo.alt)}" width="1000" height="670" loading="lazy" decoding="async"></figure>` : '';
}

function closingBand() {
  return `<section class="closing-band" aria-labelledby="closing-heading">
    <div class="wrap closing-inner">
      <h2 id="closing-heading">Have an equipment or project requirement?</h2>
      <div class="closing-actions">
        ${callButton('Call us', { variant: 'ochre' })}
        ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'outline-light' })}
      </div>
    </div>
  </section>`;
}

export function projectCard(project, { mediaPrefix = '/media/' } = {}) {
  const cover = project.media[0];
  const meta = [project.sector, project.locationLabel, formatDateHuman(project.completionDate)]
    .filter(Boolean)
    .join(' · ');
  return `<article class="project-card">
    <a class="project-card-link" href="/projects/${esc(project.slug)}/">
      ${cover ? `<div class="project-card-media"><img src="${esc(mediaPrefix + cover.fileName)}" alt="${esc(cover.alt)}" width="800" height="600" loading="lazy"></div>` : ''}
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
export function homePage({ projects, baseUrl, isProduction, profileRevision = '1' }) {
  const primary = ['motor-rewinding', 'generator-repair', 'pump-repair'].map(getService);
  const secondary = ['electrical-panels', 'firefighting-pump-systems', 'industrial-hvac-chillers', 'equipment-supply'].map(getService);
  const featuredList = (projects.filter((p) => p.featured).length ? projects.filter((p) => p.featured) : projects).slice(0, 3);
  const projectsSection = featuredList.length
    ? `<section class="section section-projects" aria-labelledby="projects-heading">
        <div class="wrap">
          <div class="section-head section-head-row">
            <div><h2 id="projects-heading">Project work</h2></div>
            <a class="text-link" href="/projects/">View all projects ${icon('arrow')}</a>
          </div>
          <div class="project-grid">${featuredList.map((p) => projectCard(p)).join('')}</div>
        </div>
      </section>`
    : '';
  const profileCopy = projects.length
    ? 'Our services, business details and project experience in one shareable PDF.'
    : 'Our services and business details in one shareable PDF.';

  const content = `
  <section class="hero industrial-hero" aria-labelledby="hero-heading">
    <div class="hero-copy">
      <p class="hero-location">${icon('pin')} Islamabad &amp; Rawalpindi</p>
      <h1 id="hero-heading">Electrical &amp; mechanical services</h1>
      <p class="hero-lead">Motor rewinding, generator and pump repair, equipment supply and industrial installations.</p>
      <div class="button-row hero-actions">
        ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'ochre' })}
        ${callButton('Call us', { variant: 'outline-light' })}
      </div>
      <a class="hero-service-link" href="/services/">Explore services ${icon('arrow')}</a>
    </div>
    <figure class="hero-image">
      <img src="/assets/photography/hero-motor.webp" width="1600" height="1100" fetchpriority="high" alt="Cutaway of a large industrial electric motor with visible copper windings and rotor">
      <figcaption><a href="/assets/photography/credits.html">Illustrative equipment photography</a></figcaption>
    </figure>
  </section>
  <section class="section section-services" aria-labelledby="services-heading">
    <div class="wrap">
      <div class="section-head section-head-row">
        <div><h2 id="services-heading">Our services</h2><p class="section-intro">Repair, maintenance, supply and installation for homes, businesses and industrial facilities.</p></div>
        <a class="text-link" href="/services/">View all services ${icon('arrow')}</a>
      </div>
      <div class="primary-services">
        ${primary.map((s) => `<article class="primary-service">
          <a class="service-tile" href="/services/${s.slug}/">
            ${servicePhoto(s)}
            <div class="service-tile-body">
              <h3>${esc(s.name)}</h3>
              <p>${esc(s.summary)}</p>
              <span class="tile-arrow">${icon('arrow')}</span>
            </div>
          </a>
        </article>`).join('')}
      </div>
      <div class="more-services">
        <h3>Installations &amp; supply</h3>
        <ul class="more-services-list">
          ${secondary.map((s) => `<li><a href="/services/${s.slug}/">
            <span class="more-service-text"><strong>${esc(s.name)}</strong><span>${esc(s.summary)}</span></span>${icon('arrow')}
          </a></li>`).join('')}
        </ul>
      </div>
    </div>
  </section>

  ${projectsSection}
  
  <section class="section section-local" aria-labelledby="local-heading">
    <div class="wrap local-grid">
      <figure class="local-photo">
        <img src="/assets/photography/plant.webp" alt="Industrial pump room with fitted pipework and machinery" width="1100" height="720" loading="lazy" decoding="async">
        <figcaption>Illustrative equipment photograph · <a href="/assets/photography/credits.html">Photo credits</a></figcaption>
      </figure>
      <div class="local-copy">
        <h2 id="local-heading">Based in Rawalpindi. Serving Islamabad and Rawalpindi.</h2>
        <p>From an individual motor repair to a larger equipment or installation requirement, contact us with your equipment details, site location and scope.</p>
        <address><strong>Al Mustafa Engineering</strong><br>${esc(company.address.line1)}<br>${esc(company.address.line2)}, ${esc(company.address.city)}</address>
        <div class="inline-links">
          <a class="text-link" href="${esc(company.directionsUrl)}" target="_blank" rel="noopener noreferrer">${icon('pin')} Get directions</a>
          <a class="text-link" href="/about/">About us ${icon('arrow')}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-profile" aria-labelledby="profile-heading">
    <div class="wrap profile-strip">
      <div class="profile-strip-copy">
        <h2 id="profile-heading">Company profile</h2>
        <p>${esc(profileCopy)} Use it for supplier introductions, quotations and procurement enquiries.</p>
        <div class="button-row">
          <a class="btn btn-primary" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>
          <a class="text-link" href="/company-profile/">View online ${icon('arrow')}</a>
        </div>
      </div>
      <a class="profile-preview" href="/company-profile/" aria-label="View company profile">
        <div class="profile-preview-head"><img src="/assets/ame-mark.webp" alt="" width="45" height="39"><div><strong>AL MUSTAFA</strong><span>ENGINEERING</span></div></div>
        <div class="profile-preview-body"><strong>Company Profile</strong><span>Electrical &amp; mechanical engineering services</span><small>Islamabad &amp; Rawalpindi</small></div>
        <div class="profile-preview-content" aria-hidden="true">
          <strong>Company overview</strong><p>Motor, pump and generator services. Electrical and mechanical installations.</p>
          <strong>Service capabilities</strong>
          <div class="profile-preview-services">${primary.map(s => `<span>${esc(s.shortName)}</span>`).join('')}</div>
        </div>
      </a>
    </div>
  </section>
  ${closingBand()}`;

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
  const content = `
    <div class="page-head">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Services' }])}
        <h1>Electrical &amp; mechanical services</h1>
        <p class="page-lead">Repair, maintenance, equipment supply and installation for motors, pumps, generators and industrial systems in Islamabad and Rawalpindi.</p>
      </div>
    </div>
    <div class="wrap section services-overview">
      ${Object.values(serviceGroups)
        .map(
          (group) => `<section class="service-group" id="${group.id}" aria-labelledby="group-${group.id}">
            <h2 id="group-${group.id}">${esc(group.title)}</h2>
            <div class="service-entry-grid">
              ${services
                .filter((s) => s.group === group.id)
                .map(
                  (s) => `<a class="service-entry" href="/services/${s.slug}/">
                    ${servicePhoto(s, 'service-entry-photo')}
                    <span class="service-entry-copy">
                      <strong>${esc(s.name)}</strong>
                      <span>${esc(s.summary)}</span>
                    </span>
                    ${icon('arrow')}
                  </a>`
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
    <div class="page-head service-head ${photography[service.slug] ? 'service-head-photographic' : ''}">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: service.name }])}
        <div class="service-head-grid">
          <div class="service-head-copy"><h1>${esc(service.h1)}</h1>
          <p class="page-lead">${esc(service.lead)}</p>
          <div class="service-actions">
            ${waButton('WhatsApp us', service.whatsappMessage, { variant: 'primary' })}
            ${inlineCall()}
          </div></div>
          ${servicePhoto(service, 'service-detail-photo')}
        </div>
      </div>
    </div>
    <div class="wrap section service-detail">
      <section aria-labelledby="scope-heading">
        <h2 id="scope-heading">Scope of work</h2>
        <ul class="scope-list">
          ${service.scopeItems.map((item) => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </section>
      <section class="quote-section" aria-labelledby="quote-heading">
        <h2 id="quote-heading">For a quotation</h2>
        <p>${esc(service.quotePrompt)}</p>
        ${service.safetyNote ? `<p class="safety-line">${esc(service.safetyNote)}</p>` : ''}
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
              <h2 id="related-projects-heading">Related project work</h2>
              <div class="project-grid">${relatedProjects.map((p) => projectCard(p)).join('')}</div>
            </section>`
          : ''
      }
      <section class="related-services" aria-labelledby="related-heading">
        <h2 id="related-heading">Related services</h2>
        <ul class="related-links">
          ${related.map((r) => `<li><a class="text-link" href="/services/${r.slug}/">${esc(r.name)} ${icon('arrow')}</a></li>`).join('')}
        </ul>
      </section>
    </div>`;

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
  const hasProjects = projects.length > 0;
  const content = `
    <div class="page-head">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Projects' }])}
        ${
          hasProjects
            ? `<h1>Projects and completed work</h1>
               <p class="page-lead">Published examples of equipment repair, supply and installation work.</p>`
            : `<h1>Project references</h1>
               <p class="page-lead">For project references, contact our team.</p>`
        }
      </div>
    </div>
    <div class="wrap section projects-body">
      ${
        hasProjects
          ? `<div class="project-grid project-grid-list">${projects.map((p) => projectCard(p)).join('')}</div>`
          : `<div class="project-empty-simple">
              <div class="button-row">
                ${waButton('Discuss a project', projectWhatsappMessage, { variant: 'primary' })}
                ${inlineCall()}
              </div>
              <div class="inline-links">
                <a class="text-link" href="/services/">View services ${icon('arrow')}</a>
                <a class="text-link" href="/company-profile/">View company profile ${icon('arrow')}</a>
              </div>
            </div>`
      }
    </div>`;

  return layout(
    {
      title: hasProjects
        ? 'Projects & Work Experience | Al Mustafa Engineering'
        : 'Project References | Al Mustafa Engineering',
      description: hasProjects
        ? 'Explore published examples of repair, equipment supply and installation work. Contact Al Mustafa Engineering to discuss your requirements.'
        : 'For project references, contact Al Mustafa Engineering to discuss your equipment or installation requirement.',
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
  const cover = project.media[0];
  const extraMedia = project.media.slice(1);
  const metaParts = [
    project.locationLabel,
    formatDateHuman(project.completionDate),
    project.executionStatus === 'completed' ? 'Completed' : project.executionStatus === 'ongoing' ? 'Ongoing' : '',
  ].filter(Boolean);
  const related = project.serviceIds.map((id) => getService(id)).filter(Boolean);
  const content = `
    ${adminPreview ? `<div class="admin-preview-bar">Draft preview — not public. Project #${project.id} · status: ${esc(project.status)}. <a href="/admin/projects/${project.id}/edit">Back to editor</a></div>` : ''}
    <section class="project-hero">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects/' }, { label: project.title }])}
        ${cover ? `<figure class="project-hero-figure"><img src="${esc(mediaPrefix + encodeURIComponent(cover.fileName))}" alt="${esc(cover.alt)}" width="1200" height="800">${cover.caption ? `<figcaption>${esc(cover.caption)}</figcaption>` : ''}</figure>` : ''}
        <div class="project-hero-copy">
          <h1>${esc(project.title)}</h1>
          <p class="page-lead">${esc(project.summary)}</p>
          ${
            metaParts.length || related.length
              ? `<p class="project-meta-line">${esc(metaParts.join(' · '))}${metaParts.length && related.length ? ' · ' : ''}${related
                  .map((s) => `<a href="/services/${s.slug}/">${esc(s.shortName)}</a>`)
                  .join(', ')}</p>`
              : ''
          }
        </div>
      </div>
    </section>
    <div class="wrap section project-detail-body">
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
              <dl class="equipment-list">
                ${project.equipment.map((row) => `<div><dt>${esc(row.label)}</dt><dd>${esc(row.value)}</dd></div>`).join('')}
              </dl>
            </section>`
          : ''
      }
      ${project.outcome ? `<section aria-labelledby="project-outcome-heading"><h2 id="project-outcome-heading">Outcome</h2><p>${esc(project.outcome)}</p></section>` : ''}
      ${
        extraMedia.length
          ? `<section aria-labelledby="project-media-heading">
              <h2 id="project-media-heading">Further photographs</h2>
              <div class="project-gallery">
                ${extraMedia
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
      ${
        related.length
          ? `<section class="related-services" aria-labelledby="project-services-heading">
              <h2 id="project-services-heading">Related services</h2>
              <ul class="related-links">
                ${related.map((s) => `<li><a class="text-link" href="/services/${s.slug}/">${esc(s.name)} ${icon('arrow')}</a></li>`).join('')}
              </ul>
            </section>`
          : ''
      }
      <section class="project-contact" aria-labelledby="project-contact-heading">
        <h2 id="project-contact-heading">Discuss a similar requirement</h2>
        ${waButton('WhatsApp us', projectEnquiryMessage(project.title), { variant: 'primary' })}
        ${inlineCall()}
      </section>
    </div>`;

  const path = `/projects/${project.slug}/`;
  const ogImage = project.media[0]
    ? `/media/${encodeURIComponent(project.media[0].fileName)}`
    : '/assets/og-default.png';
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
      <div class="prose">
        <p>Our work covers electric motor rewinding and repair, generator and pump services, electrical panels and starters, equipment supply, and installation enquiries for firefighting pump systems and industrial HVAC and chillers.</p>
        <p>Customers can contact us directly for an equipment repair, replacement or installation enquiry. For larger commercial requirements, share the relevant specification or bill of quantities for discussion.</p>
      </div>
      <aside class="about-local">
        <h2>Location</h2>
        <address>
          ${esc(company.address.line1)}<br>
          ${esc(company.address.line2)}<br>
          ${esc(company.address.city)}, ${esc(company.address.country)}
        </address>
        <p>Based in Rawalpindi, serving Islamabad and Rawalpindi.</p>
        <div class="inline-links">
          <a class="text-link" href="${esc(company.directionsUrl)}" target="_blank" rel="noopener noreferrer">${icon('pin')} Get directions</a>
          <a class="text-link" href="/company-profile/">Company profile ${icon('arrow')}</a>
        </div>
      </aside>
    </div>`;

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
        <p class="page-lead">For equipment repairs or project enquiries, call or send us the details on WhatsApp.</p>
      </div>
    </div>
    <div class="wrap section contact-layout">
      <section class="contact-primary" aria-labelledby="contact-call-heading">
        <h2 id="contact-call-heading">Call or WhatsApp</h2>
        <div class="contact-numbers">
          <div class="contact-method">
            <span class="contact-method-label">Primary</span>
            <a class="contact-phone" href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a>
          </div>
          <div class="contact-method">
            <span class="contact-method-label">Secondary</span>
            <a class="contact-phone" href="${telHref(company.phones[1])}">${esc(company.phones[1].display)}</a>
          </div>
        </div>
        <div class="contact-wa-row">
          ${waButton('WhatsApp us', generalWhatsappMessage, { variant: 'primary' })}
          <span class="contact-wa-number">${esc(company.whatsapp.display)}</span>
        </div>
        <p class="contact-hint">A nameplate photo, model or rating helps us understand the equipment.</p>
      </section>
      <aside class="contact-location">
        <h2>Location</h2>
        <address>
          <strong>${esc(company.brandName)}</strong><br>
          ${esc(company.address.line1)}<br>
          ${esc(company.address.line2)}<br>
          ${esc(company.address.city)}, ${esc(company.address.country)}
        </address>
        <p>Based in Rawalpindi, serving Islamabad and Rawalpindi.</p>
        <a class="btn btn-secondary" href="${esc(company.directionsUrl)}" target="_blank" rel="noopener noreferrer">${icon('pin')}<span>Get directions</span></a>
      </aside>
    </div>`;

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
  forPdf = false,
  mediaOrigin = baseUrl,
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
                          <tbody>${project.equipment
                            .map((row) => `<tr><th scope="row">${esc(row.label)}</th><td>${esc(row.value)}</td></tr>`)
                            .join('')}</tbody>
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
                              <img src="${forPdf ? (m.dataUri || `${mediaOrigin}/media/${encodeURIComponent(m.fileName)}`) : `/media/${encodeURIComponent(m.fileName)}`}" alt="${esc(m.alt)}">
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
    <header class="doc-masthead">
      <div class="doc-masthead-row">
        <div class="doc-wordmark"><img class="doc-mark" src="/assets/ame-mark.webp" alt="" width="58" height="51"><div class="doc-wordmark-name"><span class="doc-wordmark-top">Al Mustafa</span><span class="doc-wordmark-bottom">Engineering</span></div></div>
        <p class="doc-type">Company Profile</p>
      </div>
      <p class="doc-subline">Electrical &amp; mechanical engineering services · Islamabad &amp; Rawalpindi</p>
    </header>

    <section class="doc-section doc-overview" aria-labelledby="doc-overview-heading">
      <h2 id="doc-overview-heading">Company overview</h2>
      <p class="doc-lead">Al Mustafa Engineering is an electromechanical services business based on City Sadar Road, Rawalpindi, serving customers in Islamabad and Rawalpindi.</p>
      <p>Our work covers electric motor rewinding and repair, generator and pump services, electrical panels and starters, equipment supply, and installation enquiries for firefighting pump systems and industrial HVAC and chillers.</p>
    </section>

    <section class="doc-section doc-capabilities" aria-labelledby="doc-capabilities-heading">
      <h2 id="doc-capabilities-heading">Service capabilities</h2>
      <div class="doc-cap-grid">
        ${Object.values(serviceGroups)
          .map(
            (group) => `<div class="doc-cap-group">
              <h3>${esc(group.title)}</h3>
              ${services
                .filter((s) => s.group === group.id)
                .map(
                  (s) => `<div class="doc-service">
                    <h4>${esc(s.name)}</h4>
                    <p>${esc(s.summary)}</p>
                    <p class="doc-service-scope">${s.scopeItems.map(esc).join(' · ')}</p>
                  </div>`
                )
                .join('')}
            </div>`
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
          <p><a href="${esc(baseUrl)}/company-profile/">Al Mustafa Engineering company profile</a><br><span class="doc-url">${esc(baseUrl)}/company-profile/</span></p>
        </div>
      </div>
      <p class="doc-disclaimer">This profile summarises our services and published project details. It is not evidence of licensing, vendor registration or compliance with tender-specific requirements, which are confirmed separately for each project or procurement.</p>
    </section>

    <footer class="doc-footer">
      <span>${esc(company.brandName)} · ${esc(company.shortLocation)}</span>
      <span>Revision ${esc(revision)} · ${esc(updated)}</span>
    </footer>
  </article>`;
}

export function companyProfilePage({ projects, revision, updatedAt, baseUrl, isProduction }) {
  const hasProjects = projects.length > 0;
  const content = `
    <div class="page-head profile-head">
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Company Profile' }])}
        <div class="profile-head-row">
          <div>
            <h1>Company profile</h1>
            <p class="page-lead">${hasProjects ? 'Our services, business details and published project experience in one shareable PDF.' : 'Our services and business details in one shareable PDF.'}</p>
          </div>
          <div class="profile-toolbar">
            <a class="btn btn-primary" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>
          </div>
        </div>
        <p class="profile-revision">Revision ${esc(revision)} · Updated ${esc(formatDateTime(updatedAt) || 'current edition')}</p>
      </div>
    </div>
    <div class="wrap profile-doc-wrap">
      ${profileDocument({ projects, revision, updatedAt, baseUrl, isProduction, forPdf: false })}
    </div>`;
  return layout(
    {
      title: 'Company Profile & Capabilities | Al Mustafa Engineering',
      description:
        'View our company profile and download a PDF with Al Mustafa Engineering’s services, business details and published project experience.',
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
    <div class="wrap section prose privacy-body">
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
      <p class="not-found-code">404</p>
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
