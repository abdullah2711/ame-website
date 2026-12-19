import { company, telHref, whatsappUrl, generalWhatsappMessage, projectWhatsappMessage, projectEnquiryMessage } from './company.js';
import { services, serviceGroups, relatedServices, getService } from './services.js';

export function esc(value) {
  return String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
}
const icons = {
  phone:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  chat:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg>',
  arrow:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  arrowUpRight:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  pin:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  download:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 21h16"/></svg>',
  file:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M8 13h8M8 17h5"/></svg>',
  check:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  menu:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  chevron:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  plus:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
};
export function icon(name){ return icons[name] || ''; }

export function formatDateHuman(value){
  if(!value) return ''; const s=String(value); if(/^\d{4}$/.test(s)) return s;
  const m=['January','February','March','April','May','June','July','August','September','October','November','December'];
  let x=/^(\d{4})-(\d{2})$/.exec(s); if(x && +x[2]>=1 && +x[2]<=12) return `${m[+x[2]-1]} ${x[1]}`;
  x=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if(x){ const d=new Date(Date.UTC(+x[1],+x[2]-1,+x[3])); if(!Number.isNaN(d.getTime())) return `${d.getUTCDate()} ${m[d.getUTCMonth()]} ${d.getUTCFullYear()}`; }
  return s;
}
export function formatDateTime(value){
  if(!value) return ''; const d=new Date(value); if(Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Karachi'}).format(d);
}
function callButton(label,{phone=company.phones[0],variant='outline',block=false,className=''}={}){
  return `<a class="btn btn-${variant}${block?' btn-block':''} ${className}" href="${telHref(phone)}">${icon('phone')}<span>${esc(label)}</span></a>`;
}
function waButton(label,message,{variant='primary',block=false,className=''}={}){
  return `<a class="btn btn-${variant}${block?' btn-block':''} ${className}" href="${esc(whatsappUrl(message))}" target="_blank" rel="noopener noreferrer">${icon('chat')}<span>${esc(label)}</span></a>`;
}
function linkArrow(label,href,{light=false,external=false}={}){
  return `<a class="link-arrow${light?' link-arrow--light':''}" href="${esc(href)}"${external?' target="_blank" rel="noopener noreferrer"':''}>${esc(label)}${icon('arrow')}</a>`;
}
function breadcrumb(items,light=false){
  return `<nav class="crumbs${light?' crumbs--light':''}" aria-label="Breadcrumb"><ol>${items.map(i=>i.href?`<li><a href="${esc(i.href)}">${esc(i.label)}</a></li>`:`<li aria-current="page">${esc(i.label)}</li>`).join('')}</ol></nav>`;
}
function jsonLdScripts(items){ return items.filter(Boolean).map(o=>`<script type="application/ld+json">${JSON.stringify(o).replaceAll('<','\\u003c')}</script>`).join('\n'); }

export function organizationJsonLd(baseUrl){
  return {'@context':'https://schema.org','@type':'LocalBusiness','@id':`${baseUrl}/#business`,name:company.brandName,
    description:'Electrical, mechanical and steel work services in Rawalpindi and Islamabad: motor rewinding, generator and pump repair, panels, plant installations and equipment supply.',
    url:`${baseUrl}/`,telephone:company.phones.map(p=>p.e164),
    address:{'@type':'PostalAddress',streetAddress:`${company.address.line1}, ${company.address.line2}`,addressLocality:company.address.city,addressCountry:company.address.countryCode},
    areaServed:company.serviceArea.map(n=>({'@type':'City',name:n})),image:`${baseUrl}/assets/og-default.png`,
    employee:company.leadership.map(p=>({'@type':'Person',name:p.name,jobTitle:p.title}))};
}
function serviceJsonLd(service,baseUrl){
  return {'@context':'https://schema.org','@type':'Service',name:service.h1,serviceType:service.name,description:service.summary,url:`${baseUrl}/services/${service.slug}/`,provider:{'@id':`${baseUrl}/#business`},areaServed:company.serviceArea.map(n=>({'@type':'City',name:n}))};
}
function breadcrumbJsonLd(items,baseUrl){
  return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((i,n)=>({'@type':'ListItem',position:n+1,name:i.label,item:`${baseUrl}${i.href||''}`}))};
}
const servicePhotoMap = {
  'motor-rewinding':{file:'motor-winding.webp',alt:'Copper windings on a dismantled electric motor stator'},
  'generator-repair':{file:'generator.webp',alt:'Heavy diesel generator engine in an industrial room'},
  'pump-repair':{file:'pump.webp',alt:'Installed centrifugal water pump and connected pipework'},
  'electrical-panels':{file:'control-panel.webp',alt:'Industrial control panel with electrical components'},
  'firefighting-pump-systems':{file:'plant.webp',alt:'Pumps and pipework inside an industrial plant room'},
  'industrial-hvac-chillers':{file:'chiller.webp',alt:'Industrial water-cooled chiller unit'},
  'equipment-supply':{file:'pump-equipment.webp',alt:'Industrial pump, electric motor and variable frequency drive'},
  'electrical-works':{file:'control-panel.webp',alt:'Electrical control panel and wiring'},
  'mechanical-works':{file:'installation.webp',alt:'Stainless steel industrial equipment and pipework'},
  'steel-works':{file:'steel-work.webp',alt:'Steel sections stacked in an industrial fabrication yard'},
};
function servicePhoto(service,className='',{lazy=true}={}){
  const p=servicePhotoMap[service.slug]; if(!p) return '';
  return `<figure class="${className}"><img src="/assets/photography/${p.file}" alt="${esc(p.alt)}" width="1000" height="700"${lazy?' loading="lazy" decoding="async"':''}></figure>`;
}
function serviceNumber(slug){ return String(services.findIndex(s=>s.slug===slug)+1).padStart(2,'0'); }
function leadershipCards(){
  return company.leadership.map(p=>`<article class="leader-card">
    <figure class="leader-photo"><img src="${esc(p.photo)}" alt="${esc(p.name)}, ${esc(p.title)}" width="720" height="720" loading="lazy" decoding="async"></figure>
    <div class="leader-meta"><h3>${esc(p.name)}</h3><p>${esc(p.title)}</p></div>
  </article>`).join('');
}

export function layout(opts,content){
  const {title,description,path,baseUrl,isProduction,jsonLd=[],bodyClass='',currentPath='',noindex=false,ogType='website',ogImage='/assets/og-default.png',quickMessage=generalWhatsappMessage}=opts;
  const fullTitle=title.includes('Al Mustafa Engineering')||title.includes('| AME')?title:`${title} | Al Mustafa Engineering`;
  const canonical=isProduction&&path?`${baseUrl}${path}`:null;
  const ogUrl=`${baseUrl}${path||'/'}`;
  const robotsMeta=noindex||!isProduction?'<meta name="robots" content="noindex, nofollow">':'';
  const canonicalLink=canonical?`<link rel="canonical" href="${esc(canonical)}">`:'';
  const navItems=[{href:'/services/',label:'Services'},{href:'/projects/',label:'Projects'},{href:'/about/',label:'About'},{href:'/company-profile/',label:'Company profile'},{href:'/contact-us/',label:'Contact'}];
  const nav=navItems.map(it=>{
    const active=currentPath===it.href||(it.href!=='/'&&currentPath.startsWith(it.href));
    const link=`<a href="${it.href}"${active?' aria-current="page"':''}>${it.label}</a>`;
    if(it.href!=='/services/') return link;
    return `<div class="nav-service-group">${link}<button class="service-menu-toggle" type="button" aria-label="Show all service links" aria-controls="service-menu" aria-expanded="false" data-service-toggle><span class="service-chevron">${icon('chevron')}</span></button>
      <div id="service-menu" class="service-menu-panel" hidden><div class="shell dropdown-panel">
        <div class="dropdown-lead"><h2>Find a service</h2><p>Repair, maintenance, installation and equipment supply.</p><a class="link-arrow" href="/services/">All services ${icon('arrow')}</a></div>
        <div class="dropdown-groups">${Object.values(serviceGroups).map(g=>`<div class="dropdown-group"><p class="dropdown-group-title">${esc(g.title)}</p>${services.filter(s=>s.group===g.id).map(s=>`<a class="dropdown-link" href="/services/${s.slug}/"><span>${esc(s.shortName)}</span>${icon('arrow')}</a>`).join('')}</div>`).join('')}</div>
      </div></div></div>`;
  }).join('');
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
  <meta property="og:image" content="${esc(baseUrl+ogImage)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="en_PK">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="preload" href="/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin>
  
  <link rel="stylesheet" href="/site.css?v=20261219-5">
  <link rel="stylesheet" href="/profile.css?v=20261219-5">
  <script src="/site.js?v=20261219-5" defer></script>
  ${jsonLdScripts(jsonLd)}
</head>
<body class="site ${esc(bodyClass)}">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="masthead" id="site-header">
    <div class="shell masthead-inner">
      <a class="wordmark" href="/"><img class="wordmark-mark" src="/assets/ame-mark.webp" alt="" width="58" height="51"><span class="wordmark-copy"><span class="wordmark-top">Al Mustafa</span><span class="wordmark-bottom">Engineering</span></span></a>
      <nav class="primary-nav" id="primary-nav" aria-label="Primary">
        <div class="nav-links">${nav}</div>
        <div class="nav-mobile-actions">${callButton(`Call ${company.phones[0].display}`,{variant:'outline',block:true})}${waButton('WhatsApp us',quickMessage,{variant:'primary',block:true})}<p class="nav-mobile-note">${esc(company.address.line1)}, ${esc(company.address.line2)}, ${esc(company.address.city)}</p></div>
      </nav>
      <div class="masthead-actions">
        <a class="header-phone header-call" href="${telHref()}">${icon('phone')}<span>${esc(company.phones[0].display)}</span></a>
        ${waButton('WhatsApp',quickMessage,{variant:'primary',className:'header-wa'})}
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu" data-nav-toggle><span class="nav-toggle-open">${icon('menu')}</span><span class="nav-toggle-close">${icon('close')}</span></button>
      </div>
    </div>
  </header>
  <main id="main" tabindex="-1">${content}</main>
  <footer class="site-footer">
    <div class="shell footer-cta">
      <div><h2>Discuss your next job.</h2></div>
      <div class="footer-cta-side"><p>Speak to us about the equipment, the fault or your project specification.</p><div class="button-row">${waButton('WhatsApp us',quickMessage,{variant:'light'})}${callButton(company.phones[0].display,{variant:'outline-light'})}</div></div>
    </div>
    <div class="shell footer-grid">
      <div class="footer-brand"><a class="wordmark wordmark--light" href="/"><img class="wordmark-mark" src="/assets/ame-mark.webp" alt="" width="58" height="51"><span class="wordmark-copy"><span class="wordmark-top">Al Mustafa</span><span class="wordmark-bottom">Engineering</span></span></a><p class="footer-desc">Electrical, mechanical and steel work enquiries; motor, pump and generator repair, installation and equipment supply.</p><address>${esc(company.address.line1)}<br>${esc(company.address.line2)}<br>${esc(company.address.city)}, ${esc(company.address.country)}</address></div>
      <div class="footer-col"><p class="footer-heading">Services</p><ul class="footer-links footer-links--split">${services.map(s=>`<li><a href="/services/${s.slug}/">${esc(s.shortName)}</a></li>`).join('')}</ul></div>
      <div class="footer-col"><p class="footer-heading">Company</p><ul class="footer-links"><li><a href="/about/">About</a></li><li><a href="/projects/">Projects</a></li><li><a href="/company-profile/">Company profile</a></li><li><a href="/company-profile.pdf">Download PDF profile</a></li><li><a href="/contact-us/">Contact</a></li><li><a href="/privacy/">Privacy</a></li><li><a href="/assets/photography/credits.html">Photography credits</a></li></ul></div>
      <div class="footer-col"><p class="footer-heading">Contact</p><ul class="footer-contact"><li><a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a><span>Primary</span></li><li><a href="${telHref(company.phones[1])}">${esc(company.phones[1].display)}</a><span>Secondary</span></li><li><a href="${esc(whatsappUrl(quickMessage))}" target="_blank" rel="noopener noreferrer">WhatsApp ${esc(company.whatsapp.display)}</a><span>Messages</span></li></ul></div>
    </div>
    <div class="shell footer-bottom"><p>© ${new Date().getFullYear()} ${esc(company.brandName)}. All rights reserved.</p><p>Rawalpindi · Islamabad</p></div>
  </footer>
  <div class="mobile-action-bar" aria-label="Quick contact actions"><a class="mobile-action mobile-action-call" href="${telHref()}">${icon('phone')}<span>Call us</span></a><a class="mobile-action mobile-action-wa" href="${esc(whatsappUrl(quickMessage))}" target="_blank" rel="noopener noreferrer">${icon('chat')}<span>WhatsApp</span></a></div>
</body>
</html>`;
}

export function projectCard(project,{mediaPrefix='/media/'}={}){
  const cover=project.media[0]; const meta=[project.sector,project.locationLabel,formatDateHuman(project.completionDate)].filter(Boolean).join(' · ');
  return `<article class="case-card"><a class="case-card-link" href="/projects/${esc(project.slug)}/">${cover?`<figure class="case-card-media"><img src="${esc(mediaPrefix+encodeURIComponent(cover.fileName))}" alt="${esc(cover.alt)}" width="900" height="675" loading="lazy" decoding="async"></figure>`:''}<div class="case-card-body"><p class="case-card-kicker">${esc(project.serviceIds.map(id=>getService(id)?.shortName||'').filter(Boolean).join(' · '))}</p><h3>${esc(project.title)}</h3><p>${esc(project.summary)}</p>${meta?`<p class="case-card-meta">${esc(meta)}</p>`:''}<span class="link-arrow">View project ${icon('arrow')}</span></div></a></article>`;
}

// Home
export function homePage({projects,baseUrl,isProduction,profileRevision='1'}){
  const groups=[
    {id:'repairs',label:'Repairs & maintenance',image:'generator.webp',alt:'An industrial generator engine',slugs:['motor-rewinding','generator-repair','pump-repair','electrical-panels']},
    {id:'works',label:'Engineering works',image:'installation.webp',alt:'Industrial stainless steel mechanical plant and pipework',slugs:['electrical-works','mechanical-works','steel-works']},
    {id:'supply',label:'Equipment & systems',image:'plant.webp',alt:'Industrial pumps and connected plant room pipework',slugs:['equipment-supply','firefighting-pump-systems','industrial-hvac-chillers']}
  ];
  const featured=(projects.filter(p=>p.featured).length?projects.filter(p=>p.featured):projects).slice(0,3);
  const quickServices=[['motor-rewinding','Motor rewinding'],['generator-repair','Generator repair'],['pump-repair','Water pump repair'],['electrical-works','Electrician services']];
  const content=`
  <section class="hero" aria-labelledby="home-heading">
    <div class="hero-media"><figure class="hero-image"><picture><source media="(max-width: 760px)" srcset="/assets/photography/industrial-motor-repair-small.webp"><img src="/assets/photography/industrial-motor-repair.webp" width="1800" height="1200" fetchpriority="high" alt="Industrial motor under repair on a workshop bench"></picture></figure></div>
    <div class="shell hero-layout">
      <div class="hero-copy">
        <p class="hero-location">${icon('pin')} Islamabad &amp; Rawalpindi</p>
        <h1 id="home-heading">Electrical &amp;<br class="hero-break"> mechanical services.</h1>
        <p class="hero-lede">Motor rewinding, generator and pump repair, electrical works, plant installations and equipment supply.</p>
        <div class="button-row hero-actions">${waButton('WhatsApp us',generalWhatsappMessage,{variant:'primary',className:'btn-lg'})}${callButton('Call us',{variant:'ghost',className:'btn-lg'})}</div>
      </div>
    </div>
  </section>

  <nav class="quick-services" aria-label="Popular services"><div class="shell quick-services-inner">${quickServices.map(([slug,title])=>`<a href="/services/${slug}/"><span>${esc(title)}</span>${icon('arrowUpRight')}</a>`).join('')}</div></nav>

  <section class="section home-services" id="services" aria-labelledby="services-heading">
    <div class="shell">
      <div class="section-head home-services-head"><div><h2 id="services-heading">Find the right service.</h2><p>For your home, business or industrial facility.</p></div>${linkArrow('View all services','/services/')}</div>
      <div class="service-explorer" data-service-explorer>
        <div class="explorer-tabs" aria-label="Service categories">${groups.map(g=>`<a id="tab-${g.id}" href="#panel-${g.id}" data-explorer-tab="${g.id}">${esc(g.label)}<span>${icon('arrow')}</span></a>`).join('')}</div>
        ${groups.map(g=>`<section class="explorer-panel" id="panel-${g.id}" data-explorer-panel="${g.id}" aria-labelledby="tab-${g.id}">
          <figure class="explorer-photo"><img src="/assets/photography/${g.image}" alt="${esc(g.alt)}" width="1100" height="733" loading="lazy" decoding="async"></figure>
          <div class="explorer-list">${g.slugs.map(slug=>getService(slug)).map(service=>`<a class="explorer-link" href="/services/${service.slug}/"><div><h3>${esc(service.shortName)}</h3><p>${esc(service.summary)}</p></div><span class="service-arrow">${icon('arrowUpRight')}</span></a>`).join('')}</div>
        </section>`).join('')}
      </div>
    </div>
  </section>

  <section class="home-commercial" aria-labelledby="commercial-heading">
    <div class="shell commercial-layout">
      <div class="commercial-copy">
        <h2 id="commercial-heading">From a repair to a plant installation.</h2>
        <p>We work with homeowners, facility managers, contractors and procurement teams. Discuss recurring maintenance, equipment sourcing or a larger electrical and mechanical requirement.</p>
        <div class="commercial-links">${linkArrow('Electrical works','/services/electrical-works/',{light:true})}${linkArrow('Mechanical works','/services/mechanical-works/',{light:true})}${linkArrow('Steel works','/services/steel-works/',{light:true})}</div>
        ${waButton('Discuss a project',projectWhatsappMessage,{variant:'outline-light'})}
      </div>
      <figure class="commercial-photo"><img src="/assets/photography/installation.webp" alt="Industrial mechanical plant equipment" width="1050" height="701" loading="lazy" decoding="async"></figure>
    </div>
  </section>

  ${featured.length?`<section class="section"><div class="shell"><div class="section-head"><h2>Selected projects</h2>${linkArrow('All projects','/projects/')}</div><div class="case-grid">${featured.map(p=>projectCard(p)).join('')}</div></div></section>`:''}

  <section class="section home-company" aria-labelledby="company-heading">
    <div class="shell company-layout">
      <div class="company-intro">
        <h2 id="company-heading">Al Mustafa Engineering</h2>
        <p>Based on City Sadar Road, Rawalpindi, we serve electrical and mechanical requirements across the twin cities.</p>
        <p>Contact our leadership team directly for repairs, equipment supply and project work.</p>
        ${linkArrow('About our company','/about/')}
      </div>
      <div class="leaders-grid">${leadershipCards()}</div>
    </div>
  </section>

  <section class="section profile-feature" aria-labelledby="profile-heading">
    <div class="shell profile-feature-layout">
      <div class="profile-feature-visual"><a class="profile-preview-link" href="/company-profile/" aria-label="View company profile"><img src="/assets/profile-preview.png?v=20261219-5" width="900" height="1273" alt="Al Mustafa Engineering company profile cover" loading="lazy" decoding="async"></a></div>
      <div class="profile-feature-copy">
        <h2 id="profile-heading">Company profile</h2><p>View our engineering capabilities, company information, leadership and published project records in one downloadable document.</p>
        <div class="button-row"><a class="btn btn-primary" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>${linkArrow('View online','/company-profile/')}</div>
        <div class="profile-feature-more"><a href="/projects/"><span>Project references</span>${icon('arrowUpRight')}</a></div>
      </div>
    </div>
  </section>

  <section class="section local-section" aria-labelledby="local-heading">
    <div class="shell local-contact">
      <div><h2 id="local-heading">Visit us in Rawalpindi.</h2><p>Shop # 27, Al-Nafees Market,<br>City Sadar Road, Rawalpindi, Pakistan.</p>${linkArrow('Get directions',company.directionsUrl,{external:true})}</div>
      <div class="local-contacts"><a href="${telHref(company.phones[0])}"><span>Primary line</span><strong>${esc(company.phones[0].display)}</strong>${icon('arrowUpRight')}</a><a href="${telHref(company.phones[1])}"><span>Secondary line</span><strong>${esc(company.phones[1].display)}</strong>${icon('arrowUpRight')}</a></div>
    </div>
  </section>`;
  return layout({title:'Electrical & Mechanical Services in Islamabad & Rawalpindi | Al Mustafa Engineering',description:'Al Mustafa Engineering offers motor rewinding, generator and water pump repair, electrical, mechanical and steel work enquiries in Islamabad and Rawalpindi. Call or WhatsApp.',path:'/',currentPath:'/',baseUrl,isProduction,bodyClass:'page-home',jsonLd:[organizationJsonLd(baseUrl),{'@context':'https://schema.org','@type':'WebSite','@id':`${baseUrl}/#website`,url:`${baseUrl}/`,name:company.brandName,alternateName:'AME',publisher:{'@id':`${baseUrl}/#business`}}]},content);
}

// Services overview
export function servicesIndexPage({baseUrl,isProduction}){
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Services'}])}<h1>Electrical &amp; mechanical services</h1><p class="lede">Repair, maintenance, works and equipment supply for homes, businesses and industrial facilities across Islamabad and Rawalpindi. Choose a service to see the scope and what to send for a quotation.</p></div></section>
    <div class="shell section catalog">
      ${Object.values(serviceGroups).map((g,gi)=>`<section class="catalog-group" id="${g.id}" aria-labelledby="group-${g.id}"><div class="catalog-head"><h2 id="group-${g.id}">${esc(g.title)}</h2><p>${esc(g.intro)}</p></div><div class="catalog-grid">${services.filter(s=>s.group===g.id).map(s=>`<article class="catalog-card"><a href="/services/${s.slug}/">${servicePhoto(s,'catalog-photo')}<div class="catalog-body"><h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p><span class="link-arrow">View service ${icon('arrow')}</span></div></a></article>`).join('')}</div></section>`).join('')}
    </div>`;
  return layout({title:'Electrical & Mechanical Services in Islamabad & Rawalpindi | AME',description:'Electrical works, mechanical works, steel work, generator repair, motor rewinding and water pump services in Islamabad and Rawalpindi. Find the right service and contact us directly.',path:'/services/',currentPath:'/services/',baseUrl,isProduction,jsonLd:[breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Services',href:'/services/'}],baseUrl),{'@context':'https://schema.org','@type':'CollectionPage',name:'Electrical and mechanical services',url:`${baseUrl}/services/`,isPartOf:{'@id':`${baseUrl}/#business`}}]},content);
}

// Service detail
export function servicePage({service,projects,baseUrl,isProduction}){
  const related=relatedServices(service); const relatedProjects=projects.filter(p=>p.serviceIds.includes(service.slug)).slice(0,3);
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Services',href:'/services/'},{label:service.name}])}<p class="eyebrow">${esc(serviceGroups[service.group].title)}</p><div class="service-head-grid"><div><h1>${esc(service.h1)}</h1><p class="lede">${esc(service.lead)}</p><div class="button-row service-actions">${waButton('WhatsApp us',service.whatsappMessage,{variant:'primary'})}${callButton(company.phones[0].display,{variant:'outline'})}</div></div>${servicePhoto(service,'service-head-photo',{lazy:false})}</div></div></section>
    <div class="shell section service-layout">
      <div class="service-main">
        <section aria-labelledby="help-heading"><h2 id="help-heading">How we can help</h2><div class="problem-grid">${(service.problems||[]).map(([t,d],i)=>`<article class="problem-card"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('')}</div></section>
        <section aria-labelledby="scope-heading"><h2 id="scope-heading">Scope of work</h2><ul class="check-list check-list--cols">${service.scopeItems.map(i=>`<li>${icon('check')}<span>${esc(i)}</span></li>`).join('')}</ul></section>
        <section aria-labelledby="faq-heading"><h2 id="faq-heading">Common questions</h2><div class="faq-list">${service.faqs.map((f,i)=>`<details class="faq-item"${i===0?' open':''}><summary><span>${esc(f.q)}</span><span class="faq-icon" aria-hidden="true">${icon('plus')}</span></summary><div class="faq-answer"><p>${esc(f.a)}</p></div></details>`).join('')}</div></section>
        ${relatedProjects.length?`<section aria-labelledby="related-projects-heading"><h2 id="related-projects-heading">Related project work</h2><div class="case-grid">${relatedProjects.map(p=>projectCard(p)).join('')}</div></section>`:''}
      </div>
      <aside class="service-aside">
        <section class="inquiry-card" aria-labelledby="quote-heading"><h2 id="quote-heading">For a quotation</h2><p>${esc(service.quotePrompt)}</p><div class="inquiry-actions">${waButton('Send details on WhatsApp',service.whatsappMessage,{variant:'primary',block:true})}${callButton(company.phones[0].display,{variant:'outline',block:true})}</div>${service.safetyNote?`<p class="safety-note">${esc(service.safetyNote)}</p>`:''}</section>
        <section class="aside-related"><p class="eyebrow">Related services</p><ul class="aside-links">${related.map(r=>`<li><a href="/services/${r.slug}/"><span>${esc(r.name)}</span>${icon('arrow')}</a></li>`).join('')}</ul></section>
      </aside>
    </div>`;
  const path=`/services/${service.slug}/`;
  return layout({title:service.seoTitle,description:service.seoDescription,quickMessage:service.whatsappMessage,path,currentPath:'/services/',baseUrl,isProduction,jsonLd:[serviceJsonLd(service,baseUrl),organizationJsonLd(baseUrl),breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Services',href:'/services/'},{label:service.name,href:path}],baseUrl)]},content);
}

// Projects
export function projectsIndexPage({projects,baseUrl,isProduction}){
  const has=projects.length>0;
  const content=has?`<section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Projects'}])}<p class="eyebrow">Selected work</p><h1>Projects &amp; completed work</h1><p class="lede">Published examples of equipment repair, supply and installation work. Every record here has been approved for publication.</p></div></section><div class="shell section"><div class="case-grid">${projects.map(p=>projectCard(p)).join('')}</div></div>`:`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Projects'}])}<h1>Project references</h1><p class="lede">Contact us for references relevant to your equipment, site or tender.</p></div></section>
    <div class="shell section projects-empty"><div class="projects-empty-copy"><h2>Ask us for relevant references.</h2><p>Tell us the equipment, site type and scope you are evaluating. We can discuss comparable work, share the company profile and answer project-specific questions directly.</p><div class="button-row">${waButton('Request project references',projectWhatsappMessage,{variant:'primary'})}${callButton(company.phones[0].display,{variant:'outline'})}</div><div class="inline-links">${linkArrow('Explore services','/services/')}${linkArrow('Company profile','/company-profile/')}${linkArrow('Download PDF','/company-profile.pdf')}</div></div><figure class="projects-empty-photo"><img src="/assets/photography/installation.webp" width="1200" height="900" loading="lazy" decoding="async" alt="Stainless steel industrial plant equipment and pipework"></figure></div>`;
  return layout({title:has?'Projects & Work Experience | Al Mustafa Engineering':'Project References | Al Mustafa Engineering',description:has?'Explore published examples of repair, equipment supply and installation work. Contact Al Mustafa Engineering to discuss your requirements.':'For project references, contact Al Mustafa Engineering to discuss your equipment or installation requirement.',path:'/projects/',currentPath:'/projects/',baseUrl,isProduction,jsonLd:[breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Projects',href:'/projects/'}],baseUrl)]},content);
}

export function projectPage({project,baseUrl,isProduction,adminPreview=false}){
  const mediaPrefix=adminPreview?'/admin/media/':'/media/'; const cover=project.media[0]; const extra=project.media.slice(1);
  const metaParts=[project.locationLabel,formatDateHuman(project.completionDate),project.executionStatus==='completed'?'Completed':project.executionStatus==='ongoing'?'Ongoing':''].filter(Boolean);
  const related=project.serviceIds.map(id=>getService(id)).filter(Boolean);
  const content=`
    ${adminPreview?`<div class="admin-preview-bar">Draft preview - not public. Project #${project.id} / status: ${esc(project.status)}. <a href="/admin/projects/${project.id}/edit">Back to editor</a></div>`:''}
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Projects',href:'/projects/'},{label:project.title}])}<p class="eyebrow">${esc(related.map(s=>s.shortName).join(' · ')||'Project record')}</p><h1>${esc(project.title)}</h1><p class="lede">${esc(project.summary)}</p>${metaParts.length||related.length?`<p class="project-meta-line">${esc(metaParts.join(' · '))}${metaParts.length&&related.length?' · ':''}${related.map(s=>`<a href="/services/${s.slug}/">${esc(s.shortName)}</a>`).join(', ')}</p>`:''}</div></section>
    ${cover?`<div class="shell project-cover-wrap"><figure class="project-cover"><img src="${esc(mediaPrefix+encodeURIComponent(cover.fileName))}" alt="${esc(cover.alt)}" width="1200" height="800">${cover.caption?`<figcaption>${esc(cover.caption)}</figcaption>`:''}</figure></div>`:''}
    <div class="shell section service-layout">
      <div class="service-main">
        <section><h2>Scope &amp; work performed</h2><div class="prose">${project.scope.split(/\n{2,}/).filter(p=>p.trim()).map(p=>`<p>${esc(p).replaceAll('\n','<br>')}</p>`).join('')}</div></section>
        ${project.equipment.length?`<section><h2>Equipment &amp; details</h2><dl class="spec-list">${project.equipment.map(r=>`<div><dt>${esc(r.label)}</dt><dd>${esc(r.value)}</dd></div>`).join('')}</dl></section>`:''}
        ${project.outcome?`<section><h2>Outcome</h2><p class="prose">${esc(project.outcome)}</p></section>`:''}
        ${extra.length?`<section><h2>Photographs</h2><div class="project-gallery">${extra.map(m=>`<figure><img src="${esc(mediaPrefix+encodeURIComponent(m.fileName))}" alt="${esc(m.alt)}" width="1200" height="900" loading="lazy">${m.caption?`<figcaption>${esc(m.caption)}</figcaption>`:''}</figure>`).join('')}</div></section>`:''}
      </div>
      <aside class="service-aside"><section class="inquiry-card"><p class="eyebrow">Similar requirement?</p><h2>Discuss your project</h2><p>Reference this work when you call or message so the conversation starts with the right context.</p><div class="inquiry-actions">${waButton('WhatsApp us',projectEnquiryMessage(project.title),{variant:'primary',block:true})}${callButton(company.phones[0].display,{variant:'outline',block:true})}</div></section>${related.length?`<section class="aside-related"><p class="eyebrow">Services in this project</p><ul class="aside-links">${related.map(s=>`<li><a href="/services/${s.slug}/"><span>${esc(s.name)}</span>${icon('arrow')}</a></li>`).join('')}</ul></section>`:''}</aside>
    </div>`;
  const path=`/projects/${project.slug}/`; const ogImage=project.media[0]?`/media/${encodeURIComponent(project.media[0].fileName)}`:'/assets/og-default.png';
  return layout({title:`${project.title} | Al Mustafa Engineering`,description:project.summary||`Published work by Al Mustafa Engineering: ${project.title}.`,path,currentPath:'/projects/',baseUrl,isProduction:isProduction&&!adminPreview,noindex:adminPreview||project.status!=='published',ogType:'article',ogImage,jsonLd:adminPreview?[]:[{'@context':'https://schema.org','@type':'WebPage',name:project.title,description:project.summary,url:`${baseUrl}${path}`,about:{'@id':`${baseUrl}/#business`}},breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Projects',href:'/projects/'},{label:project.title,href:path}],baseUrl)]},content);
}

// About
export function aboutPage({baseUrl,isProduction}){
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'About'}])}<h1>About Al Mustafa Engineering</h1><p class="lede">Electrical and mechanical services for homes, businesses and industrial facilities across Islamabad and Rawalpindi.</p></div></section>
    <section class="shell section about-intro"><figure class="about-photo"><img src="/assets/photography/installation.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Stainless steel industrial equipment and pipework"></figure><div class="about-copy"><h2>Engineering for homes, businesses and industry.</h2><p>Al Mustafa Engineering operates from City Sadar Road, Rawalpindi. We handle electrical and mechanical requirements ranging from motor rewinding, water pump and generator repairs to electrical panels, equipment supply, plant installations and steel work enquiries.</p><p>Our customers include households looking for a practical repair, businesses maintaining essential equipment, and contractors and procurement teams specifying larger works. Each enquiry starts with the equipment, site and scope.</p></div></section>
    <section class="section section-soft" id="leadership"><div class="shell"><div class="section-head"><div><h2>Our leadership</h2></div><div class="section-head-aside"><p>Al Mustafa Engineering is led by Umair Mehmood and Waqas Mehmood, serving residential, commercial and industrial customers across the twin cities.</p></div></div><div class="leaders-grid">${leadershipCards()}</div></div></section>
    <section class="section"><div class="shell"><div class="section-head"><div><h2>Who we work with</h2></div></div><div class="audience-grid"><article><h3>Homes &amp; residential</h3><p>Water motors, submersible pumps, generators and electric motor repair enquiries for everyday equipment.</p>${linkArrow('Pump repair','/services/pump-repair/')}</article><article><h3>Commercial &amp; industrial</h3><p>Generator servicing, electrical panels, mechanical systems, fire pump maintenance and chiller services.</p>${linkArrow('Mechanical works','/services/mechanical-works/')}</article><article><h3>Contractors &amp; procurement</h3><p>Installation, equipment sourcing and steel work enquiries. Share specifications, drawings or a bill of quantities.</p>${linkArrow('Company profile','/company-profile/')}</article></div></div></section>
    <section class="profile-band"><div class="shell profile-band-grid"><div><p class="eyebrow eyebrow--light">Capability statement</p><h2>Services, leadership and contact details in one document.</h2><div class="button-row"><a class="btn btn-light" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>${linkArrow('View online','/company-profile/',{light:true})}</div></div><figure><img src="/assets/photography/plant.webp" width="1100" height="733" loading="lazy" decoding="async" alt="Industrial plant pumps and pipework"></figure></div></section>`;
  return layout({title:'About Al Mustafa Engineering | Islamabad & Rawalpindi',description:'Meet Al Mustafa Engineering and its leadership, based on City Sadar Road, Rawalpindi. Electrical, mechanical and steel work enquiries, repairs, installations and equipment supply.',path:'/about/',currentPath:'/about/',baseUrl,isProduction,jsonLd:[organizationJsonLd(baseUrl),breadcrumbJsonLd([{label:'Home',href:'/'},{label:'About',href:'/about/'}],baseUrl)]},content);
}

// Contact
export function contactPage({baseUrl,isProduction}){
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Contact'}])}<h1>Contact us</h1><p class="lede">For equipment repairs or project enquiries, call or send the details on WhatsApp. A nameplate photo, model or rating helps us understand the equipment.</p></div></section>
    <div class="shell section contact-layout">
      <section class="contact-panel"><h2>Call or WhatsApp</h2><div class="contact-lines"><a href="${telHref(company.phones[0])}"><span><small>Primary line</small><strong>${esc(company.phones[0].display)}</strong></span>${icon('arrowUpRight')}</a><a href="${telHref(company.phones[1])}"><span><small>Secondary line</small><strong>${esc(company.phones[1].display)}</strong></span>${icon('arrowUpRight')}</a></div><div class="contact-wa">${waButton('WhatsApp us',generalWhatsappMessage,{variant:'primary'})}<span>${esc(company.whatsapp.display)}</span></div></section>
      <aside class="location-card"><figure><img src="/assets/photography/plant.webp" width="1100" height="733" loading="lazy" decoding="async" alt="Industrial plant pumps and pipework"></figure><div class="location-body"><h2>City Sadar Road</h2><address>${esc(company.address.line1)}<br>${esc(company.address.line2)}<br>${esc(company.address.city)}, ${esc(company.address.country)}</address><p>Serving customers across Islamabad and Rawalpindi.</p><a class="btn btn-outline btn-block" href="${esc(company.directionsUrl)}" target="_blank" rel="noopener noreferrer">${icon('pin')}<span>Get directions</span></a></div></aside>
    </div>
    <div class="shell section contact-guide"><div><h2>What to send us</h2></div><ul class="contact-list"><li><h3>Equipment details</h3><p>Motor, pump or generator type, rating and a clear photo of the nameplate.</p></li><li><h3>The problem</h3><p>What changed, when it started and whether the equipment runs or is completely dead.</p></li><li><h3>Location &amp; scope</h3><p>Your area in Islamabad or Rawalpindi, and whether you need repair, replacement or installation.</p></li></ul></div>`;
  return layout({title:'Contact Al Mustafa Engineering | Islamabad & Rawalpindi',description:'Find our phone, WhatsApp contact and Rawalpindi location. Discuss motor, pump, generator and engineering requirements.',path:'/contact-us/',currentPath:'/contact-us/',baseUrl,isProduction,jsonLd:[organizationJsonLd(baseUrl),breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Contact',href:'/contact-us/'}],baseUrl)]},content);
}

// Profile document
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
      ? `<section class="brochure-projects" aria-label="Published project experience">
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
                return `<article class="brochure-page brochure-project">
                  <div class="brochure-page-header"><span>Al Mustafa Engineering</span><span>Published project experience</span></div>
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
        </section>`
      : '';

  return `<article class="profile-doc brochure" aria-label="Al Mustafa Engineering company profile">
    <section class="brochure-page brochure-cover">
      <div class="brochure-brand"><img src="/assets/ame-mark.webp" alt="" width="58" height="51"><div><strong>Al Mustafa</strong><span>Engineering</span></div></div>
      <div class="brochure-cover-heading">
        <h2>Company<br>profile</h2>
        <p>Electrical &amp; mechanical engineering</p>
      </div>
      <img class="brochure-cover-photo" src="/assets/photography/installation.webp" alt="Industrial steel piping and process equipment" width="1050" height="701">
      <div class="brochure-cover-bottom"><div><strong>Islamabad &amp; Rawalpindi</strong><p>Repairs · Installations · Equipment supply</p></div><span>Revision ${esc(revision)}</span></div>
    </section>

    <section class="brochure-page brochure-capabilities" aria-labelledby="doc-capabilities-heading">
      <div class="brochure-page-header"><span>Al Mustafa Engineering</span><span>Engineering capabilities</span></div>
      <h2 id="doc-capabilities-heading">Service capabilities</h2>
      <p class="brochure-intro">Repair, maintenance and project work for residential properties, commercial buildings and industrial facilities.</p>
      <div class="brochure-photo-duo"><img src="/assets/photography/generator.webp" alt="Industrial diesel engine" width="1000" height="670"><img src="/assets/photography/motor-winding.webp" alt="Electric motor winding" width="1000" height="667"></div>
      <div class="brochure-cap-groups">
        ${Object.values(serviceGroups).map(group => `<section class="brochure-cap-group"><h3>${esc(group.title)}</h3><div class="brochure-services">${services.filter(s => s.group === group.id).map(s => `<div class="brochure-service"><h4>${esc(s.name)}</h4><p>${esc(s.summary)}</p></div>`).join('')}</div></section>`).join('')}
      </div>
      <p class="brochure-note">Scope and equipment suitability are confirmed against the requirement. Work is subject to the agreed scope, applicable approvals and acceptance requirements.</p>
    </section>

    ${projectSection}

    <section class="brochure-page brochure-company" aria-labelledby="doc-overview-heading">
      <div class="brochure-page-header"><span>Al Mustafa Engineering</span><span>Company information</span></div>
      <h2 id="doc-overview-heading">Company overview</h2>
      <p class="brochure-intro">Al Mustafa Engineering is based on City Sadar Road, Rawalpindi, serving Islamabad and Rawalpindi. Our work spans equipment repairs, electrical and mechanical work, steel work enquiries, supply and installation.</p>
      <h3>Leadership</h3>
      <div class="brochure-leadership">${company.leadership.map(person => `<div><img src="${esc(person.photo)}" alt="${esc(person.name)}" width="720" height="720"><h4>${esc(person.name)}</h4><p>${esc(person.title)}</p></div>`).join('')}</div>
      <div class="brochure-procurement">
        <h3>Discuss a requirement</h3>
        <p>For repairs, share the equipment rating, fault and location. For project or procurement enquiries, provide the specification, drawings or relevant bill of quantities so scope and pricing can be discussed.</p>
      </div>
      <div class="brochure-contact">
        <div><h4>Telephone / WhatsApp</h4><p><a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a><br><a href="${telHref(company.phones[1])}">${esc(company.phones[1].display)}</a><br><a href="${esc(whatsappUrl(generalWhatsappMessage))}">Message on WhatsApp</a></p></div>
        <div><h4>Address</h4><p>${esc(company.address.line1)}<br>${esc(company.address.line2)}<br>${esc(company.address.city)}, ${esc(company.address.country)}</p></div>
      </div>
      <p class="brochure-online"><strong>Current company profile</strong><br><a href="${esc(baseUrl)}/company-profile/">${esc(baseUrl)}/company-profile/</a></p>
      <p class="brochure-note">For procurement, confirm registration, statutory approvals and tender-specific eligibility separately. Equipment photographs: <a href="${esc(baseUrl)}/assets/photography/credits.html">sources and credits</a>.</p>
      <div class="brochure-version">Revision ${esc(revision)} · ${esc(updated)}</div>
    </section>
  </article>`;
}

export function companyProfilePage({projects,revision,updatedAt,baseUrl,isProduction}){
  const has=projects.length>0;
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Company profile'}])}<div class="profile-head-row"><div><h1>Company profile</h1><p class="lede">${has?'Our services, business details and published project experience in one shareable A4 document.':'Our services, leadership and business details in one shareable A4 document.'}</p></div><div class="profile-actions"><a class="btn btn-primary" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>${linkArrow('Contact us','/contact-us/')}<p class="profile-revision">Revision ${esc(revision)} · Updated ${esc(formatDateTime(updatedAt)||'current edition')}</p></div></div></div></section>
    <div class="shell profile-stage"><div class="profile-doc-frame">${profileDocument({projects,revision,updatedAt,baseUrl,isProduction,forPdf:false})}</div></div>`;
  return layout({title:'Company Profile & Capabilities | Al Mustafa Engineering',description:'View our company profile and download a PDF with Al Mustafa Engineering’s services, business details and published project experience.',path:'/company-profile/',currentPath:'/company-profile/',baseUrl,isProduction,bodyClass:'page-profile',jsonLd:[breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Company Profile',href:'/company-profile/'}],baseUrl),{'@context':'https://schema.org','@type':'AboutPage',name:'Company Profile — Al Mustafa Engineering',url:`${baseUrl}/company-profile/`,about:{'@id':`${baseUrl}/#business`}}]},content);
}

export function privacyPage({baseUrl,isProduction}){
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Privacy'}])}<h1>Privacy notice</h1><p class="lede">How this website handles information.</p></div></section>
    <div class="shell section legal-body">
      <h2>No enquiry forms or accounts</h2><p>This website does not provide customer enquiry forms, quotation forms, file uploads, email capture or customer accounts. It does not collect or store lead information. Customer contact is initiated by you through your own telephone or WhatsApp application using the links shown on the site.</p>
      <h2>Telephone and WhatsApp</h2><p>Calling a telephone link opens your phone application. Opening a WhatsApp link takes you to WhatsApp, which is a separate service with its own privacy policy. Pre-filled text contains general service wording; you can edit it and choose whether to send it.</p>
      <h2>Server logs</h2><p>The hosting server may record basic technical logs such as requested page, time, browser type and network address for security and reliability. Logs are not used to identify visitors or build marketing profiles.</p>
      <h2>Cookies and analytics</h2><p>Public pages do not set marketing cookies and do not load third-party analytics or tracking scripts. The private administration area uses a strictly necessary session cookie for login.</p>
      <h2>Project photographs and content</h2><p>Only content approved for publication is shown. If you are a customer or project contact and want a photograph, caption or reference reviewed or removed, contact us by telephone or WhatsApp.</p>
      <h2>Contact for privacy requests</h2><p>${esc(company.brandName)}<br>${esc(company.address.display)}<br>Primary: <a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a><br>WhatsApp: <a href="${esc(whatsappUrl(generalWhatsappMessage))}">${esc(company.whatsapp.display)}</a></p><p class="legal-updated">Last updated: December 2026. This notice should be reviewed by the business owner before production launch.</p>
    </div>`;
  return layout({title:'Privacy Notice | Al Mustafa Engineering',description:'Privacy notice for the Al Mustafa Engineering website.',path:'/privacy/',currentPath:'/privacy/',baseUrl,isProduction,jsonLd:[]},content);
}

export function notFoundPage({baseUrl,isProduction}){
  const content=`<section class="not-found"><div class="shell"><p class="eyebrow">404</p><h1>Page not found</h1><p class="lede">The page you requested is not available. These links should get you back on track.</p><div class="button-row"><a class="btn btn-primary" href="/">Back to home ${icon('arrow')}</a><a class="btn btn-outline" href="/services/">View services</a><a class="btn btn-outline" href="/contact-us/">Contact</a></div></div></section>`;
  return layout({title:'Page not found | Al Mustafa Engineering',description:'Page not found.',path:'',currentPath:'',baseUrl,isProduction:false,noindex:true,bodyClass:'page-404'},content);
}
