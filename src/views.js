import { company, brandTop, brandBottom, telHref, whatsappUrl, generalWhatsappMessage, projectWhatsappMessage, projectEnquiryMessage } from './company.js';
import { services, serviceGroups, relatedServices, getService } from './services.js';
import { products, getProduct } from './products.js';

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
    address:{'@type':'PostalAddress',streetAddress:`${company.address.line1}, ${company.address.line2}`,addressLocality:company.address.city,addressRegion:'Punjab',addressCountry:company.address.countryCode},
    areaServed:company.serviceArea.map(n=>({'@type':'City',name:n})),image:`${baseUrl}/assets/og-default.png`,
    logo:`${baseUrl}/assets/ame-mark.webp`,hasMap:company.directionsUrl,contactPoint:{'@type':'ContactPoint',telephone:company.phones[0].e164,contactType:'customer service',areaServed:'PK'},hasOfferCatalog:{'@type':'OfferCatalog',name:'Engineering services',itemListElement:services.map(s=>({'@type':'Offer',itemOffered:{'@type':'Service',name:s.name,url:`${baseUrl}/services/${s.slug}/`}}))},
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
  'generator-repair':{file:'generator.webp',alt:'Mobile industrial generator set'},
  'pump-repair':{file:'pump.webp',alt:'Water pump and coiled hose equipment'},
  'electrical-panels':{file:'control-panel.webp',alt:'Industrial electrical switchgear cabinets'},
  'ats-panels':{file:'switchgear-hero.webp',alt:'Electrical switchgear and control room with automatic transfer equipment'},
  'mep-engineering':{file:'industrial-plant.webp',alt:'Industrial mechanical and electrical plant room'},
  'maintenance-contracts':{file:'generator-engine.webp',alt:'Industrial generator engine under maintenance'},
  'procurement-supply':{file:'pump-equipment.webp',alt:'Industrial equipment prepared for supply'},
  'installation-commissioning':{file:'installation.webp',alt:'Industrial mechanical installation and pipework'},
  'firefighting-pump-systems':{file:'plant.webp',alt:'Industrial pipe installations'},
  'industrial-hvac-chillers':{file:'chiller.webp',alt:'Industrial water-cooled chiller unit'},
  'equipment-supply':{file:'pump-equipment.webp',alt:'Industrial centrifugal pumps and their electric motors'},
  'electrical-works':{file:'electrical-wiring.webp',alt:'Electrical distribution panel and circuit wiring'},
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
  const fullTitle=title.includes(company.brandName)||title.includes('| Al Mustafa Electric Traders')?title:`${title} | ${company.brandName}`;
  const canonical=isProduction&&path?`${baseUrl}${path}`:null;
  const ogUrl=`${baseUrl}${path||'/'}`;
  const robotsMeta=noindex||!isProduction?'<meta name="robots" content="noindex, nofollow">':'';
  const canonicalLink=canonical?`<link rel="canonical" href="${esc(canonical)}">`:'';
  const navItems=[{href:'/',label:'Home'},{href:'/about/',label:'About'},{href:'/services/',label:'Services'},{href:'/products/',label:'Products'},{href:'/projects/',label:'Projects'},{href:'/clients/',label:'Clients'},{href:'/contact-us/',label:'Contact'}];
  const serviceMenu=`<div class="nav-service-group"><a href="/services/"${currentPath==='/services/'?' aria-current="page"':''}>Services</a><button class="service-menu-toggle" type="button" aria-label="Show service links" aria-controls="service-menu" aria-expanded="false" data-dropdown-toggle="service-menu"><span class="service-chevron">${icon('chevron')}</span></button><div id="service-menu" class="service-menu-panel" hidden><div class="shell dropdown-panel"><div class="dropdown-lead"><h2>Engineering services</h2><p>Repairs, power and control, works, plant systems and equipment supply.</p><a class="link-arrow" href="/services/">All services ${icon('arrow')}</a></div><div class="dropdown-groups dropdown-groups--four">${Object.values(serviceGroups).map(g=>`<div class="dropdown-group"><p class="dropdown-group-title">${esc(g.title)}</p>${services.filter(s=>s.group===g.id).map(s=>`<a class="dropdown-link" href="/services/${s.slug}/"><span>${esc(s.shortName)}</span>${icon('arrow')}</a>`).join('')}</div>`).join('')}</div></div></div></div>`;
  const productMenu=`<div class="nav-product-group nav-dropdown-group"><a href="/products/"${currentPath==='/products/'?' aria-current="page"':''}>Products</a><button class="service-menu-toggle" type="button" aria-label="Show product links" aria-controls="product-menu" aria-expanded="false" data-dropdown-toggle="product-menu"><span class="service-chevron">${icon('chevron')}</span></button><div id="product-menu" class="service-menu-panel product-menu-panel" hidden><div class="shell dropdown-panel dropdown-panel--products"><div class="dropdown-lead"><h2>Equipment supply</h2><p>Send the rating, application and quantity for an equipment quotation.</p><a class="link-arrow" href="/products/">All products ${icon('arrow')}</a></div><div class="dropdown-groups dropdown-groups--one">${products.map(p=>`<a class="dropdown-link dropdown-link--rich" href="/products/${p.slug}/"><span><strong>${esc(p.shortName)}</strong><small>${esc(p.summary)}</small></span>${icon('arrow')}</a>`).join('')}</div></div></div></div>`;
  const nav=navItems.map(it=>{
    if(it.href==='/services/') return serviceMenu;
    if(it.href==='/products/') return productMenu;
    const active=currentPath===it.href||(it.href!=='/'&&currentPath.startsWith(it.href));
    return `<a href="${it.href}"${active?' aria-current="page"':''}>${it.label}</a>`;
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
  <meta property="og:image:alt" content="${esc(company.brandName)} — electrical equipment repair, supply and installation">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(fullTitle)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(baseUrl+ogImage)}">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="preload" href="/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/site.css?v=20261220-v8">
  <link rel="stylesheet" href="/profile.css?v=20261220-v8">
  <script src="/site.js?v=20261220-v8" defer></script>
  ${jsonLdScripts(jsonLd)}
</head>
<body class="site ${esc(bodyClass)}">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="contact-utility"><div class="shell contact-utility-inner"><p>${icon('pin')} Rawalpindi · Serving Islamabad &amp; Rawalpindi</p><div><a href="${telHref(company.phones[0])}">${icon('phone')} ${esc(company.phones[0].display)}</a><a href="/company-profile/">Company profile</a><a href="/contact-us/">Location &amp; contact</a></div></div></div>
  <header class="masthead" id="site-header">
    <div class="shell masthead-inner">
      <a class="wordmark" href="/" aria-label="${esc(company.brandName)} — home"><img class="wordmark-mark" src="/assets/ame-mark.webp" alt="" width="58" height="51"><span class="wordmark-copy"><span class="wordmark-top">${esc(brandTop)}</span><span class="wordmark-bottom">${esc(brandBottom)}</span></span></a>
      <nav class="primary-nav" id="primary-nav" aria-label="Primary">
        <div class="nav-links">${nav}</div>
        <div class="nav-mobile-actions">${callButton(`Call ${company.phones[0].display}`,{variant:'outline',block:true})}${waButton('WhatsApp us',quickMessage,{variant:'primary',block:true})}<a class="btn btn-outline btn-block" href="/request-quote/">Request a quote</a><a class="nav-mobile-profile" href="/company-profile/">Company profile &amp; PDF ${icon('arrow')}</a><p class="nav-mobile-note">${esc(company.address.line1)}, ${esc(company.address.line2)}, ${esc(company.address.city)}</p></div>
      </nav>
      <div class="masthead-actions">
        <a class="header-phone header-call" href="${telHref(company.phones[0])}">${icon('phone')}<span>${esc(company.phones[0].display)}</span></a>
        <a class="header-quote btn btn-primary" href="/request-quote/">Request a quote</a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu" data-nav-toggle><span class="nav-toggle-open">${icon('menu')}</span><span class="nav-toggle-close">${icon('close')}</span></button>
      </div>
    </div>
  </header>
  <main id="main" tabindex="-1">${content}</main>
  <footer class="site-footer">
    ${currentPath!=='/'&&currentPath!=='/contact-us/'?`<div class="shell footer-cta">
      <div><p class="footer-kicker">Start a conversation</p><h2>Need a repair, equipment or a project scope?</h2></div>
      <div class="footer-cta-side"><p>Call or message with the equipment details, fault or requirement. For a structured enquiry, use the quotation builder.</p><div class="button-row">${waButton('WhatsApp us',quickMessage,{variant:'light'})}${callButton(company.phones[0].display,{variant:'outline-light'})}<a class="btn btn-outline-light" href="/request-quote/">Request a quote ${icon('arrow')}</a></div></div>
    </div>`:''}
    <div class="shell footer-grid footer-grid--v8">
      <div class="footer-brand"><a class="wordmark wordmark--light" href="/"><img class="wordmark-mark" src="/assets/ame-mark.webp" alt="" width="58" height="51"><span class="wordmark-copy"><span class="wordmark-top">${esc(brandTop)}</span><span class="wordmark-bottom">${esc(brandBottom)}</span></span></a><p class="footer-desc">Electrical equipment repair, supply and installation for homes, businesses and industrial facilities across Islamabad and Rawalpindi.</p><address>${esc(company.address.line1)}<br>${esc(company.address.line2)}<br>${esc(company.address.city)}, ${esc(company.address.country)}</address></div>
      <div class="footer-col"><p class="footer-heading">Services</p><ul class="footer-links footer-links--split">${services.map(s=>`<li><a href="/services/${s.slug}/">${esc(s.shortName)}</a></li>`).join('')}</ul></div>
      <div class="footer-col"><p class="footer-heading">Products</p><ul class="footer-links">${products.map(p=>`<li><a href="/products/${p.slug}/">${esc(p.shortName)}</a></li>`).join('')}</ul></div>
      <div class="footer-col"><p class="footer-heading">Company</p><ul class="footer-links"><li><a href="/about/">About</a></li><li><a href="/projects/">Projects</a></li><li><a href="/clients/">Clients</a></li><li><a href="/company-profile/">Company profile</a></li><li><a href="/company-profile.pdf">Download PDF profile</a></li><li><a href="/request-quote/">Request a quote</a></li><li><a href="/contact-us/">Contact</a></li><li><a href="/rawalpindi/">Rawalpindi</a></li><li><a href="/islamabad/">Islamabad</a></li><li><a href="/privacy/">Privacy</a></li></ul></div>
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
// Home
export function homePage({projects,baseUrl,isProduction,profileRevision='1'}){
  const groupVisuals={repair:['motor-winding.webp','Electric motor stator winding assembly'],power:['control-panel.webp','Electrical control panels and switchgear'],works:['installation.webp','Industrial mechanical installation and pipework'],plant:['plant.webp','Industrial pumps and plant pipework']};
  const featured=(projects.filter(p=>p.featured).length?projects.filter(p=>p.featured):projects).slice(0,3);
  const quickServices=[['motor-rewinding','Motor rewinding'],['generator-repair','Generator repair'],['pump-repair','Water pumps'],['electrical-panels','Electrical panels'],['ats-panels','ATS panels'],['electrical-works','Electrical works']];
  const content=`
  <section class="hero" aria-labelledby="home-heading">
    <div class="shell hero-layout">
      <div class="hero-copy">
        <p class="hero-location">${icon('pin')} Islamabad &amp; Rawalpindi</p>
        <h1 id="home-heading">Electrical equipment repair, supply <span class="hero-amp">&amp;</span> installation.</h1>
        <p class="hero-lede">Motor rewinding, generator servicing, pumps, electrical panels and ATS, with mechanical and steel works for homes, businesses and industrial facilities.</p>
        <div class="button-row hero-actions"><a class="btn btn-primary btn-lg" href="/request-quote/">Request a quote ${icon('arrow')}</a>${waButton('WhatsApp us',generalWhatsappMessage,{variant:'outline',className:'btn-lg'})}</div>
        <div class="hero-assurance"><span>${icon('check')} Local Rawalpindi team</span><span>${icon('check')} Repair, supply &amp; installation</span><span>${icon('check')} Direct call &amp; WhatsApp</span></div>
        <a class="hero-service-link" href="#services">Explore services ${icon('arrow')}</a>
      </div>
      <div class="hero-media"><figure class="hero-image"><picture><source media="(max-width: 760px)" srcset="/assets/photography/switchgear-hero-small.webp"><img src="/assets/photography/switchgear-hero.webp" width="1800" height="1009" fetchpriority="high" alt="Industrial electrical switchgear and control room"></picture></figure></div>
    </div>
  </section>
  <nav class="quick-services" aria-label="Popular services"><div class="shell quick-services-inner"><p class="quick-label">Popular services</p>${quickServices.map(([slug,title])=>`<a href="/services/${slug}/"><span>${esc(title)}</span>${icon('arrowUpRight')}</a>`).join('')}</div></nav>

  <section class="section home-services" id="services" aria-labelledby="services-heading">
    <div class="shell">
      <div class="section-head home-services-head"><div><p class="eyebrow">Services</p><h2 id="services-heading">Repair, engineering &amp; technical services</h2></div>${linkArrow('All 11 services','/services/')}</div>
      <div class="service-directory service-directory--four">
        ${Object.values(serviceGroups).map(g=>`<section class="service-directory-group" id="panel-${g.id}" aria-labelledby="group-${g.id}">
          <figure class="directory-photo"><img src="/assets/photography/${groupVisuals[g.id][0]}" alt="${esc(groupVisuals[g.id][1])}" width="1100" height="733" loading="lazy" decoding="async"></figure>
          <div class="directory-content"><h3 id="group-${g.id}">${esc(g.title)}</h3><p class="directory-intro">${esc(g.intro)}</p>
          <ul>${services.filter(x=>x.group===g.id).map(service=>`<li><a href="/services/${service.slug}/"><span>${esc(service.shortName)}</span>${icon('arrowUpRight')}</a></li>`).join('')}</ul></div>
        </section>`).join('')}
      </div>
    </div>
  </section>

  <section class="section home-products" id="products" aria-labelledby="products-heading">
    <div class="shell">
      <div class="section-head"><div><p class="eyebrow">Equipment supply</p><h2 id="products-heading">Products we can source for you</h2></div>${linkArrow('All products','/products/')}</div>
      <p class="section-lede">Share the rating, application and quantity. Equipment availability, make and quotation are confirmed after the requirement is reviewed.</p>
      <div class="product-grid product-grid--home">
        ${products.map((p,i)=>`<article class="product-card"><a href="/products/${p.slug}/"><figure class="product-card-photo"><img src="/assets/photography/${p.image}" alt="${esc(p.alt)}" width="1000" height="700" loading="lazy" decoding="async"><span class="product-card-index">0${i+1}</span></figure><div class="product-card-body"><h3>${esc(p.shortName)}</h3><p>${esc(p.summary)}</p><span class="link-arrow">View supply details ${icon('arrow')}</span></div></a></article>`).join('')}
      </div>
      <div class="product-supply-band"><div><h3>Not sure which equipment fits?</h3><p>Send a nameplate photo, duty details or the project specification. We will help you identify what information is needed for a quotation.</p></div><div class="button-row">${waButton('Send equipment details',generalWhatsappMessage,{variant:'primary'})}<a class="btn btn-outline" href="/request-quote/">Request a quote</a></div></div>
    </div>
  </section>

  <section class="home-commercial" aria-labelledby="commercial-heading">
    <div class="shell commercial-layout">
      <div class="commercial-copy">
        <p class="eyebrow eyebrow--light">Commercial &amp; industrial</p>
        <h2 id="commercial-heading">Plant, panels, ATS and project supply</h2>
        <p>For plant installations, maintenance contracts, panel or ATS work and equipment procurement, send your specifications, drawings or bill of quantities for a scope review.</p>
        <div class="commercial-links">${linkArrow('Company profile','/company-profile/',{light:true})}${linkArrow('Project references','/projects/',{light:true})}${linkArrow('Clients & sectors','/clients/',{light:true})}</div>
        <div class="button-row"><a class="btn btn-primary" href="/request-quote/">Discuss a project ${icon('arrow')}</a>${callButton(company.phones[0].display,{variant:'outline-light'})}</div>
      </div>
      <figure class="commercial-photo"><img src="/assets/photography/pump-infrastructure.webp" alt="Industrial pump and water infrastructure" width="1050" height="701" loading="lazy" decoding="async"></figure>
    </div>
  </section>

  <section class="sector-strip" aria-labelledby="sectors-heading"><div class="shell"><div class="sector-strip-head"><h2 id="sectors-heading">Built for everyday repairs and serious project enquiries</h2>${linkArrow('Clients & sectors','/clients/')}</div><div class="sector-list"><a href="/clients/"><strong>Homes &amp; residential</strong><span>Water motors, pumps, generators and electrical faults</span>${icon('arrow')}</a><a href="/clients/"><strong>Commercial premises</strong><span>Backup power, panels, ATS, pumps and maintenance</span>${icon('arrow')}</a><a href="/clients/"><strong>Industrial facilities</strong><span>Motors, plant systems, controls and repair work</span>${icon('arrow')}</a><a href="/clients/"><strong>Contractors &amp; procurement</strong><span>Specifications, BOQs, equipment supply and installations</span>${icon('arrow')}</a></div></div></section>

  ${featured.length?`<section class="section"><div class="shell"><div class="section-head"><div><p class="eyebrow">Projects</p><h2>Selected published work</h2></div>${linkArrow('All projects','/projects/')}</div><div class="case-grid">${featured.map(p=>projectCard(p)).join('')}</div></div></section>`:''}

  <section class="section home-company" aria-labelledby="company-heading">
    <div class="shell company-layout">
      <div class="company-intro">
        <p class="eyebrow">About us</p>
        <h2 id="company-heading">${esc(company.brandName)}</h2>
        <p>Based on City Sadar Road in Rawalpindi, we serve both cities with electrical equipment repair, engineering works, and the supply of motors, generators, pumps, panels and ATS equipment.</p>
        ${linkArrow('About our company','/about/')}
      </div>
      <div class="leaders-grid">${leadershipCards()}</div>
    </div>
  </section>

  <section class="section profile-feature" aria-labelledby="profile-heading">
    <div class="shell profile-feature-layout">
      <div class="profile-feature-visual"><a class="profile-preview-link" href="/company-profile/" aria-label="View company profile"><img src="/assets/profile-preview.png?v=20261220-v8" width="900" height="1273" alt="${esc(company.brandName)} company profile cover" loading="lazy" decoding="async"></a></div>
      <div class="profile-feature-copy">
        <p class="eyebrow eyebrow--light">Company profile</p>
        <h2 id="profile-heading">Capabilities, documented.</h2>
        <p>A downloadable overview of our services, equipment range, leadership and contact details for customers, consultants and procurement teams.</p>
        <div class="button-row"><a class="btn btn-primary" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>${linkArrow('View online','/company-profile/',{light:true})}</div>
        <ul class="profile-feature-points"><li>Service, products and plant capabilities</li><li>Commercial and procurement information</li><li>Permanent online profile and PDF</li></ul>
      </div>
    </div>
  </section>

  <section class="section local-section" aria-labelledby="local-heading">
    <div class="shell local-contact">
      <div><p class="eyebrow">Visit or contact</p><h2 id="local-heading">Rawalpindi base. Serving Islamabad &amp; Rawalpindi.</h2><p>${esc(company.address.line1)},<br>${esc(company.address.line2)}, ${esc(company.address.city)}, ${esc(company.address.country)}.</p>${linkArrow('Get directions',company.directionsUrl,{external:true})}<div class="area-links"><a href="/rawalpindi/">Rawalpindi services</a><a href="/islamabad/">Islamabad services</a></div></div>
      <div class="local-contacts"><a href="${telHref(company.phones[0])}"><span>Primary line</span><strong>${esc(company.phones[0].display)}</strong>${icon('arrowUpRight')}</a><a href="${telHref(company.phones[1])}"><span>Secondary line</span><strong>${esc(company.phones[1].display)}</strong>${icon('arrowUpRight')}</a><a href="/request-quote/"><span>Have a specification or list?</span><strong>Request a quotation ${icon('arrow')}</strong></a></div>
    </div>
  </section>`;
  return layout({title:'Electrical Equipment Repair, Supply & Installation in Islamabad & Rawalpindi | Al Mustafa Electric Traders',description:'Al Mustafa Electric Traders provides motor rewinding, generator and pump repair, electrical panels, ATS, engineering works and equipment supply in Islamabad and Rawalpindi. Request a quote, call or WhatsApp.',path:'/',currentPath:'/',baseUrl,isProduction,bodyClass:'page-home',jsonLd:[organizationJsonLd(baseUrl),{'@context':'https://schema.org','@type':'WebSite','@id':`${baseUrl}/#website`,url:`${baseUrl}/`,name:company.brandName,publisher:{'@id':`${baseUrl}/#business`}}]},content);
}

// Services overview
export function servicesIndexPage({baseUrl,isProduction}){
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Services'}])}<h1>Repair, power &amp; engineering services</h1><p class="lede">Motor rewinding, generator and pump repair, electrical panels and ATS, electrical, mechanical and steel works, plus equipment supply across Islamabad and Rawalpindi.</p></div></section>
    <div class="shell section catalog">
      ${Object.values(serviceGroups).map((g,gi)=>`<section class="catalog-group" id="${g.id}" aria-labelledby="group-${g.id}"><div class="catalog-head"><h2 id="group-${g.id}">${esc(g.title)}</h2><p>${esc(g.intro)}</p></div><div class="catalog-grid">${services.filter(s=>s.group===g.id).map(s=>`<article class="catalog-card"><a href="/services/${s.slug}/">${servicePhoto(s,'catalog-photo')}<div class="catalog-body"><h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p><span class="link-arrow">View service ${icon('arrow')}</span></div></a></article>`).join('')}</div></section>`).join('')}
    </div>`;
  return layout({title:'Engineering Services in Islamabad & Rawalpindi | Al Mustafa Electric Traders',description:'Motor rewinding, generator and pump repair, electrical panels, ATS, electrical, mechanical and steel works, and equipment supply across Islamabad and Rawalpindi.',path:'/services/',currentPath:'/services/',baseUrl,isProduction,jsonLd:[breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Services',href:'/services/'}],baseUrl),{'@context':'https://schema.org','@type':'CollectionPage',name:'Engineering services',url:`${baseUrl}/services/`,isPartOf:{'@id':`${baseUrl}/#business`}}]},content);
}

// Service detail
export function servicePage({service,projects,baseUrl,isProduction}){
  const related=relatedServices(service); const relatedProjects=projects.filter(p=>p.serviceIds.includes(service.slug)).slice(0,3);
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Services',href:'/services/'},{label:service.name}])}<p class="eyebrow">${esc(serviceGroups[service.group].title)}</p><div class="service-head-grid"><div><h1>${esc(service.h1)}</h1><p class="lede">${esc(service.lead)}</p><div class="button-row service-actions"><a class="btn btn-primary" href="/request-quote/?service=${service.slug}">Request a quote ${icon('arrow')}</a>${waButton('WhatsApp us',service.whatsappMessage,{variant:'outline'})}</div></div>${servicePhoto(service,'service-head-photo',{lazy:false})}</div></div></section>
    <div class="shell section service-layout">
      <div class="service-main">
        <section aria-labelledby="help-heading"><h2 id="help-heading">How we can help</h2><div class="problem-grid">${(service.problems||[]).map(([t,d],i)=>`<article class="problem-card"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('')}</div></section>
        <section aria-labelledby="scope-heading"><h2 id="scope-heading">Scope of work</h2><ul class="check-list check-list--cols">${service.scopeItems.map(i=>`<li>${icon('check')}<span>${esc(i)}</span></li>`).join('')}</ul></section>
        <section aria-labelledby="faq-heading"><h2 id="faq-heading">Common questions</h2><div class="faq-list">${service.faqs.map((f,i)=>`<details class="faq-item"${i===0?' open':''}><summary><span>${esc(f.q)}</span><span class="faq-icon" aria-hidden="true">${icon('plus')}</span></summary><div class="faq-answer"><p>${esc(f.a)}</p></div></details>`).join('')}</div></section>
        ${relatedProjects.length?`<section aria-labelledby="related-projects-heading"><h2 id="related-projects-heading">Related project work</h2><div class="case-grid">${relatedProjects.map(p=>projectCard(p)).join('')}</div></section>`:''}
      </div>
      <aside class="service-aside">
        <section class="inquiry-card" aria-labelledby="quote-heading"><h2 id="quote-heading">For a quotation</h2><p>${esc(service.quotePrompt)}</p><div class="inquiry-actions"><a class="btn btn-primary btn-block" href="/request-quote/?service=${service.slug}">Request a quote ${icon('arrow')}</a>${waButton('Send details on WhatsApp',service.whatsappMessage,{variant:'outline',block:true})}${callButton(company.phones[0].display,{variant:'outline',block:true})}</div>${service.safetyNote?`<p class="safety-note">${esc(service.safetyNote)}</p>`:''}</section>
        <section class="aside-related"><p class="eyebrow">Related services</p><ul class="aside-links">${related.map(r=>`<li><a href="/services/${r.slug}/"><span>${esc(r.name)}</span>${icon('arrow')}</a></li>`).join('')}</ul></section>
        <section class="aside-related"><h2 class="area-aside-heading">Service areas</h2><p>Based in Rawalpindi, serving both cities. Call to discuss visit or equipment delivery arrangements.</p><ul class="aside-links"><li><a href="/rawalpindi/">Rawalpindi ${icon('arrow')}</a></li><li><a href="/islamabad/">Islamabad ${icon('arrow')}</a></li></ul></section>
      </aside>
    </div>`;
  const path=`/services/${service.slug}/`;
  return layout({title:service.seoTitle,description:service.seoDescription,quickMessage:service.whatsappMessage,path,currentPath:'/services/',baseUrl,isProduction,jsonLd:[serviceJsonLd(service,baseUrl),organizationJsonLd(baseUrl),breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Services',href:'/services/'},{label:service.name,href:path}],baseUrl)]},content);
}

// Distinct city guides: one real Rawalpindi location, not two fictional branches.
export function serviceAreaPage({city,baseUrl,isProduction}){
  const raw=city==='Rawalpindi';
  const path=raw?'/rawalpindi/':'/islamabad/';
  const title=raw?'Electrical, Motor, Pump & Generator Repair in Rawalpindi':'Electrical & Mechanical Engineering Services in Islamabad';
  const description=raw?'Visit Al Mustafa Electric Traders on City Sadar Road, Rawalpindi for electric motor, water pump, generator and panel repair enquiries, works and equipment supply.':'Discuss electrical works, mechanical plant, steel fabrication, generator and water pump repair or equipment supply in Islamabad with Al Mustafa Electric Traders.';
  const lead=raw?'Our business is located at Al-Nafees Market on City Sadar Road. Enquire about motor rewinding, generator repairs, water motors, electrical panels or larger works before bringing equipment in.':'From residential power and water equipment to commercial buildings and industrial plant, we handle enquiries in Islamabad from our Rawalpindi base. Send your sector, equipment details or project specification.';
  const topics=raw?[
    ['motor-rewinding','Motor repair & rewinding','Tell us the motor type, horsepower, voltage and symptoms. Share a nameplate photo before transporting heavy equipment.'],
    ['pump-repair','Water motor & pump repair','For a weak water supply, a pump that trips or a submersible pump fault, identify the pump model and application.'],
    ['generator-repair','Generator repair','Share your generator size (kVA), make and fault symptoms to discuss whether assessment or transport is appropriate.'],
    ['electrical-panels','Starter & control panels','Send the panel rating, equipment it serves and a description of the issue.']
  ]:[
    ['electrical-works','Electrician & electrical works','For a wiring, distribution or power problem, describe the installation and location. Discuss availability and the appropriate scope by phone.'],
    ['mechanical-works','Mechanical & installation works','For building systems, motors, equipment and pipework, share the application and drawings or equipment list.'],
    ['steel-works','Steel fabrication & works','Share drawings, dimensions, quantities and the intended use so the scope and material requirements can be reviewed.'],
    ['generator-repair','Generators & backup power','Share equipment rating, fault or maintenance requirement and the site location before arranging an assessment.'],
    ['pump-repair','Pumps & water motors','For a household, building or other water system, send the pump nameplate, symptoms and access details.'],
    ['equipment-supply','Equipment supply','For a quotation, specify ratings, quantities, duty and any approved makes, drawings or procurement specifications.']
  ];
  const faqs=raw?[
    ['Where is Al Mustafa Electric Traders in Rawalpindi?',company.address.display+'. Call before visiting to confirm availability and equipment arrangements.'],
    ['Can I bring a water motor or generator to the shop?','Contact us first with the rating, model and approximate size. Some equipment needs different handling or an assessment.'],
    ['Can I discuss a site installation or steel work?','Yes, share the location, drawings, quantities and scope for review and quotation.']
  ]:[
    ['Do you have an office in Islamabad?','Our listed business location is City Sadar Road, Rawalpindi. We serve Islamabad; contact us to confirm visit, equipment collection or delivery arrangements.'],
    ['What details should a facility manager send?','Send the site sector, equipment schedule, ratings, issue, access arrangements and any required inspection or acceptance criteria.'],
    ['Can I request a quotation for a procurement or contract enquiry?','Send the specification or bill of quantities by WhatsApp. Our downloadable company profile and published work pages contain company and capability details.']
  ];
  const message=`Assalam-o-Alaikum, I need engineering services in ${city}. I can share the equipment details and exact area.`;
  const content=`
  <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:city}])}<div class="service-head-grid"><div><h1>${esc(title)}</h1><p class="lede">${esc(lead)}</p><div class="button-row service-actions">${waButton('WhatsApp us',message)}${callButton(company.phones[0].display,{variant:'outline'})}</div></div>${servicePhoto(getService(raw?'motor-rewinding':'electrical-panels'),'service-head-photo',{lazy:false})}</div></div></section>
  <div class="shell section service-layout area-layout"><div class="service-main"><section><h2>Find the right service</h2><div class="area-directory">${topics.map(([slug,name,copy])=>`<article><h3><a href="/services/${slug}/">${esc(name)} ${icon('arrowUpRight')}</a></h3><p>${esc(copy)}</p></article>`).join('')}</div>${linkArrow('Explore all services','/services/')}</section><section><h2>Questions about service in ${city}</h2><div class="faq-list">${faqs.map(([q,a],i)=>`<details class="faq-item"${i===0?' open':''}><summary><span>${esc(q)}</span><span class="faq-icon" aria-hidden="true">${icon('plus')}</span></summary><div class="faq-answer"><p>${esc(a)}</p></div></details>`).join('')}</div></section></div>
  <aside class="service-aside"><section class="inquiry-card"><h2>${raw?'Visit our Rawalpindi location':'Arrange your Islamabad enquiry'}</h2><p>${esc(raw?company.address.display:'Send your sector or neighbourhood, site type and equipment details. We can discuss the best way to assess your requirement.')}</p><div class="inquiry-actions">${waButton('Send details on WhatsApp',message,{block:true})}${callButton(company.phones[0].display,{variant:'outline',block:true})}${raw?linkArrow('Get directions',company.directionsUrl,{external:true}):linkArrow('View company profile','/company-profile/')}</div></section><section class="aside-related"><h2 class="area-aside-heading">Also serving ${raw?'Islamabad':'Rawalpindi'}</h2>${linkArrow(raw?'Islamabad services':'Rawalpindi services',raw?'/islamabad/':'/rawalpindi/')}</section></aside></div>`;
  return layout({title,description,path,baseUrl,isProduction,quickMessage:message,jsonLd:[organizationJsonLd(baseUrl),{'@context':'https://schema.org','@type':'WebPage',name:title,description,url:`${baseUrl}${path}`,about:{'@id':`${baseUrl}/#business`}},breadcrumbJsonLd([{label:'Home',href:'/'},{label:city,href:path}],baseUrl)]},content);
}

// Projects
export function projectsIndexPage({projects,baseUrl,isProduction}){
  const has=projects.length>0;
  const content=has?`<section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Projects'}])}<p class="eyebrow">Selected work</p><h1>Projects &amp; completed work</h1><p class="lede">Equipment repairs, supply and installations from our published project records.</p></div></section><div class="shell section"><div class="case-grid">${projects.map(p=>projectCard(p)).join('')}</div><div class="inline-links">${linkArrow('Company profile','/company-profile/')}${linkArrow('Download PDF profile','/company-profile.pdf')}${linkArrow('Request a quote','/request-quote/')}</div></div>`:`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Projects'}])}<h1>Project references</h1><p class="lede">Contact us for references relevant to your equipment, site or tender.</p></div></section>
    <div class="shell section projects-empty"><div class="projects-empty-copy"><h2>Discuss a reference with us</h2><p>Send your site requirements or equipment specification to request relevant work references.</p><div class="button-row">${waButton('Request project references',projectWhatsappMessage,{variant:'primary'})}${callButton(company.phones[0].display,{variant:'outline'})}</div><div class="inline-links">${linkArrow('Explore services','/services/')}${linkArrow('Company profile','/company-profile/')}${linkArrow('Download PDF','/company-profile.pdf')}</div></div><figure class="projects-empty-photo"><img src="/assets/photography/installation.webp" width="1200" height="900" loading="lazy" decoding="async" alt="Stainless steel industrial plant equipment and pipework"></figure></div>`;
  return layout({title:has?'Projects & Work Experience | Al Mustafa Electric Traders':'Project References | Al Mustafa Electric Traders',description:has?'Explore published examples of repair, equipment supply and installation work. Contact Al Mustafa Electric Traders to discuss your requirements.':'For project references, contact Al Mustafa Electric Traders to discuss your equipment or installation requirement.',path:'/projects/',currentPath:'/projects/',baseUrl,isProduction,jsonLd:[breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Projects',href:'/projects/'}],baseUrl)]},content);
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
  return layout({title:`${project.title} | Al Mustafa Electric Traders`,description:project.summary||`Published work by Al Mustafa Electric Traders: ${project.title}.`,path,currentPath:'/projects/',baseUrl,isProduction:isProduction&&!adminPreview,noindex:adminPreview||project.status!=='published',ogType:'article',ogImage,jsonLd:adminPreview?[]:[{'@context':'https://schema.org','@type':'WebPage',name:project.title,description:project.summary,url:`${baseUrl}${path}`,about:{'@id':`${baseUrl}/#business`}},breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Projects',href:'/projects/'},{label:project.title,href:path}],baseUrl)]},content);
}

// About
export function aboutPage({baseUrl,isProduction}){
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'About'}])}<h1>About Al Mustafa Electric Traders</h1><p class="lede">Electrical and mechanical services for homes, businesses and industrial facilities across Islamabad and Rawalpindi.</p></div></section>
    <section class="shell section about-intro"><figure class="about-photo"><img src="/assets/photography/installation.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Stainless steel industrial equipment and pipework"></figure><div class="about-copy"><h2>Engineering services in the twin cities</h2><p>Al Mustafa Electric Traders operates from City Sadar Road, Rawalpindi. We handle electrical and mechanical requirements ranging from motor rewinding, water pump and generator repairs to electrical panels, equipment supply, plant installations and steel work enquiries.</p><p>Our customers include households looking for a practical repair, businesses maintaining essential equipment, and contractors and procurement teams specifying larger works. Each enquiry starts with the equipment, site and scope.</p></div></section>
    <section class="section section-soft" id="leadership"><div class="shell"><div class="section-head"><div><h2>Our leadership</h2></div><div class="section-head-aside"><p>Meet the executive team.</p></div></div><div class="leaders-grid">${leadershipCards()}</div></div></section>
    <section class="section"><div class="shell"><div class="section-head"><div><h2>Who we work with</h2></div></div><div class="audience-grid"><article><h3>Homes &amp; residential</h3><p>Water motors, submersible pumps, generators and electric motor repair enquiries for everyday equipment.</p>${linkArrow('Pump repair','/services/pump-repair/')}</article><article><h3>Commercial &amp; industrial</h3><p>Generator servicing, electrical panels, mechanical systems, fire pump maintenance and chiller services.</p>${linkArrow('Mechanical works','/services/mechanical-works/')}</article><article><h3>Contractors &amp; procurement</h3><p>Installation, equipment sourcing and steel work enquiries. Share specifications, drawings or a bill of quantities.</p>${linkArrow('Company profile','/company-profile/')}</article></div></div></section>
    <section class="profile-band"><div class="shell profile-band-grid"><div><h2>Download our company profile</h2><div class="button-row"><a class="btn btn-light" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>${linkArrow('View online','/company-profile/',{light:true})}</div></div><figure><img src="/assets/photography/plant.webp" width="1100" height="733" loading="lazy" decoding="async" alt="Industrial plant pumps and pipework"></figure></div></section>`;
  return layout({title:'About Al Mustafa Electric Traders | Islamabad & Rawalpindi',description:'Meet Al Mustafa Electric Traders and its leadership, based on City Sadar Road, Rawalpindi. Electrical, mechanical and steel work enquiries, repairs, installations and equipment supply.',path:'/about/',currentPath:'/about/',baseUrl,isProduction,jsonLd:[organizationJsonLd(baseUrl),breadcrumbJsonLd([{label:'Home',href:'/'},{label:'About',href:'/about/'}],baseUrl)]},content);
}

// Contact
export function contactPage({baseUrl,isProduction}){
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Contact'}])}<h1>Contact us</h1><p class="lede">For equipment repairs or project enquiries, call or send the details on WhatsApp. A nameplate photo, model or rating helps us understand the equipment.</p></div></section>
    <div class="shell section contact-layout">
      <section class="contact-panel"><h2>Call or WhatsApp</h2><div class="contact-lines"><a href="${telHref(company.phones[0])}"><span><small>Primary line</small><strong>${esc(company.phones[0].display)}</strong></span>${icon('arrowUpRight')}</a><a href="${telHref(company.phones[1])}"><span><small>Secondary line</small><strong>${esc(company.phones[1].display)}</strong></span>${icon('arrowUpRight')}</a></div><div class="contact-wa">${waButton('WhatsApp us',generalWhatsappMessage,{variant:'primary'})}<span>${esc(company.whatsapp.display)}</span></div><div class="button-row"><a class="btn btn-outline" href="/request-quote/">Request a quote ${icon('arrow')}</a><a class="btn btn-outline" href="/company-profile/">Company profile</a></div></section>
      <aside class="location-card"><figure><img src="/assets/photography/plant.webp" width="1100" height="733" loading="lazy" decoding="async" alt="Industrial plant pumps and pipework"></figure><div class="location-body"><h2>City Sadar Road</h2><address>${esc(company.address.line1)}<br>${esc(company.address.line2)}<br>${esc(company.address.city)}, ${esc(company.address.country)}</address><p>Serving customers across Islamabad and Rawalpindi.</p><a class="btn btn-outline btn-block" href="${esc(company.directionsUrl)}" target="_blank" rel="noopener noreferrer">${icon('pin')}<span>Get directions</span></a></div></aside>
    </div>
    <div class="shell section contact-guide"><div><h2>What to send us</h2></div><ul class="contact-list"><li><h3>Equipment details</h3><p>Motor, pump or generator type, rating and a clear photo of the nameplate.</p></li><li><h3>The problem</h3><p>What changed, when it started and whether the equipment runs or is completely dead.</p></li><li><h3>Location &amp; scope</h3><p>Your area in Islamabad or Rawalpindi, and whether you need repair, replacement or installation.</p></li></ul></div>`;
  return layout({title:'Contact Al Mustafa Electric Traders | Islamabad & Rawalpindi',description:'Find our phone, WhatsApp contact and Rawalpindi location. Discuss motor, pump, generator and engineering requirements.',path:'/contact-us/',currentPath:'/contact-us/',baseUrl,isProduction,jsonLd:[organizationJsonLd(baseUrl),breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Contact',href:'/contact-us/'}],baseUrl)]},content);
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
  // The printed profile is a lasting business document, independent of the preview host.
  const permanentOrigin = company.productionUrl;
  const projectSection =
    projects.length > 0
      ? `<section class="brochure-projects" id="profile-projects" aria-label="Published project experience">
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
                  <div class="brochure-page-header"><span>Al Mustafa Electric Traders</span><span>Published project experience</span></div>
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
                  <p class="doc-project-link"><a href="${esc(permanentOrigin)}/projects/${esc(project.slug)}/">${esc(permanentOrigin)}/projects/${esc(project.slug)}/</a></p>
                </article>`;
              })
              .join('')}
        </section>`
      : '';

  return `<article class="profile-doc brochure" aria-label="Al Mustafa Electric Traders company profile">
    <section class="brochure-page brochure-cover" id="profile-cover">
      <div class="brochure-brand"><img src="/assets/ame-mark.webp" alt="" width="58" height="51"><div><strong>Al Mustafa</strong><span>Electric Traders</span></div></div>
      <div class="brochure-cover-heading">
        <h2>Company<br>profile.</h2>
        <p>Electrical equipment repair, supply &amp; installation</p>
      </div>
      <img class="brochure-cover-photo" src="/assets/photography/installation.webp" alt="Industrial steel piping and process equipment" width="1050" height="701">
      <div class="brochure-cover-bottom"><div><strong>Islamabad &amp; Rawalpindi</strong><p>Repair &amp; maintenance · Installation · Supply</p></div><a href="${esc(permanentOrigin)}/company-profile/">${esc(permanentOrigin.replace(/^https?:\/\//, ''))}/company-profile/</a></div>
    </section>

    <section class="brochure-page brochure-overview" id="profile-overview">
      <div class="brochure-page-header"><span>Al Mustafa Electric Traders</span><span>Company overview</span></div>
      <h2>Electrical equipment, engineering &amp; supply</h2>
      <p class="brochure-intro">Based on City Sadar Road, Rawalpindi, Al Mustafa Electric Traders serves homes, businesses and industrial facilities in Rawalpindi and Islamabad. Our scope spans equipment repair, electrical and mechanical works, steel fabrication enquiries, equipment supply and installation.</p>
      <figure class="brochure-wide-photo"><img src="/assets/photography/switchgear-hero.webp" alt="Industrial electrical switchgear and control room" width="1800" height="1009"></figure>
      <h3 class="brochure-subhead">Who we work with</h3>
      <div class="brochure-sectors">
        <article><h4>Residential</h4><p>Water motors, submersible pumps, generators, electric motors and electrical fault enquiries.</p></article>
        <article><h4>Commercial</h4><p>Backup power, electrical panels, building services, pumps and cooling system requirements.</p></article>
        <article><h4>Industrial &amp; contracting</h4><p>Plant equipment, mechanical installations, steel works, supply and procurement enquiries.</p></article>
      </div>
      <div class="brochure-location-band"><div><h3>Rawalpindi &amp; Islamabad</h3><p>Shop # 27, Al-Nafees Market, City Sadar Road, Rawalpindi, Pakistan.</p></div><div><strong>Direct contact</strong><p><a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a><br><a href="${telHref(company.phones[1])}">${esc(company.phones[1].display)}</a></p></div></div>
    </section>

    <section class="brochure-page brochure-capabilities" id="profile-repairs">
      <div class="brochure-page-header"><span>Al Mustafa Electric Traders</span><span>Service capabilities · Repair &amp; maintenance</span></div>
      <h2>Equipment repair &amp; maintenance</h2>
      <p class="brochure-intro">Repairs and maintenance for electric motors, generators, pumps, motor starters and electrical panels.</p>
      <div class="brochure-repair-grid">
        ${[
          ['motor-winding.webp','Electric motor winding','Motor rewinding & repair','Electric motor rewinding and repair for pumps, machinery and other equipment. Related motor components and starter work.','Motor type, kW/HP, voltage, phase, fault.'],
          ['generator-engine.webp','Diesel engine components','Generator servicing & repair','Service and repairs for diesel and other generator sets, including starting, running and electrical output issues.','Generator make/model, kVA, symptoms, running hours.'],
          ['pump.webp','Industrial mechanical pump and hose','Water & submersible pumps','Water motor and submersible pump repairs, installation and replacement for domestic and industrial water systems.','Pump type, rating, flow, head, installation depth or fault.'],
          ['electrical-wiring.webp','Electrical distribution components','Panels, starters & electrical faults','Motor starters, control panel work, equipment connections, anchor repair and electrical fault troubleshooting.','Equipment rating, fault description, existing panel details.']
        ].map(([file,alt,title,copy,need])=>`<article class="brochure-technical-card"><img src="/assets/photography/${file}" alt="${alt}" width="1100" height="733"><div><h3>${esc(title)}</h3><p>${esc(copy)}</p><p class="brochure-spec"><strong>For assessment:</strong> ${esc(need)}</p></div></article>`).join('')}
      </div>
      <p class="brochure-note">The appropriate repair or replacement decision, estimated cost and timing depend on assessment and availability of required parts.</p>
    </section>

    <section class="brochure-page brochure-works" id="profile-works">
      <div class="brochure-page-header"><span>Al Mustafa Electric Traders</span><span>Power, control &amp; engineering works</span></div>
      <h2>Power, control &amp; engineering works</h2>
      <p class="brochure-intro">Electrical panels, ATS (Automatic Transfer Switch), electrical and mechanical works, steel fabrication and plant installation enquiries for buildings and industrial facilities.</p>
      <div class="brochure-photo-duo brochure-works-photos"><img src="/assets/photography/installation.webp" alt="Stainless steel process equipment"><img src="/assets/photography/steel-work.webp" alt="Steel sections in an industrial yard"></div>
      <div class="brochure-work-list">
        ${[
          ['ATS panels & automatic transfer','ATS installation, troubleshooting, repair and supply enquiries for backup-power changeover between mains and generator supply. Rating and arrangement confirmed per site.'],
          ['Electrical works','Electrical fault and equipment installation enquiries for residential, commercial and industrial sites, including panels and equipment connections.'],
          ['Mechanical works & plant installation','Mechanical equipment work, pumps, pipework requirements, installation and plant maintenance enquiries.'],
          ['Steel works & fabrication','Fabrication enquiries based on drawings, dimensions, material requirements and agreed installation scope.'],
          ['Plant & firefighting pump systems','Pump and associated plant installation and maintenance enquiries; testing and regulatory acceptance requirements are agreed for each project.'],
          ['Industrial HVAC & chillers','Commercial and industrial chiller installation and maintenance enquiries. Scope depends on system type, capacity and condition.']
        ].map(([title,copy])=>`<article><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`).join('')}
      </div>
    </section>

    <section class="brochure-page brochure-products" id="profile-products">
      <div class="brochure-page-header"><span>${esc(company.brandName)}</span><span>Equipment supply &amp; product range</span></div>
      <h2>Equipment &amp; product range</h2>
      <p class="brochure-intro">We accept supply enquiries for the equipment categories below. Availability, make, model, technical details, price and delivery are confirmed only after the specific requirement is reviewed.</p>
      <div class="brochure-products-grid">
        ${products.map((p,i)=>`<article class="brochure-product-card"><img src="/assets/photography/${p.image}" alt="${esc(p.alt)}" width="1100" height="733"><div><span class="brochure-product-num">0${i+1}</span><h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p><p class="brochure-product-need"><strong>Send:</strong> ${p.selection.slice(0,3).map(esc).join(' · ')}</p></div></article>`).join('')}
      </div>
      <p class="brochure-note">Product photographs are illustrative equipment imagery, not stock or project claims. Share a nameplate photo, drawings or existing model where a replacement match is needed.</p>
    </section>

        <section class="brochure-page brochure-procurement-page" id="profile-procurement">
      <div class="brochure-page-header"><span>Al Mustafa Electric Traders</span><span>Plant systems, projects &amp; procurement</span></div>
      <h2>Plant systems &amp; procurement enquiries</h2>
      <p class="brochure-intro">For firefighting pump plant, industrial HVAC/chiller systems and commercial or public-sector procurement, provide the equipment schedule, specification or scope of work for review and quotation.</p>
      <figure class="brochure-wide-photo procurement-photo"><img src="/assets/photography/pump-equipment.webp" alt="Industrial pump and motor installation" width="1100" height="733"></figure>
      <div class="brochure-procurement-grid">
        <div><h3>Information needed</h3><ul class="brochure-checklist"><li>Site and intended application</li><li>BOQ, specifications or equipment schedule</li><li>Drawings and dimensions, where applicable</li><li>Required quantities and technical ratings</li><li>Delivery, execution and acceptance requirements</li></ul></div>
        <div><h3>Scope to establish</h3><ul class="brochure-checklist"><li>Repair, supply, installation or combined scope</li><li>Material and equipment specifications</li><li>Site access and responsibilities</li><li>Testing, inspection and handover requirements</li><li>Commercial terms and quotation validity</li></ul></div>
      </div>
      <div class="brochure-procedure"><h3>From enquiry to an agreed scope</h3><div><p><strong>Review</strong>Requirement and supporting details</p><p><strong>Define</strong>Scope, specification and exclusions</p><p><strong>Quote</strong>Pricing, timeline and terms for approval</p></div></div>
      <p class="brochure-note">Any registration, statutory approval, certification or tender-specific eligibility required by the purchaser must be confirmed separately against current documents. This profile is a capability overview, not qualification evidence or a quotation.</p>
    </section>

    ${projectSection}

    <section class="brochure-page brochure-company" id="profile-contact" aria-labelledby="doc-overview-heading">
      <div class="brochure-page-header"><span>Al Mustafa Electric Traders</span><span>Company information</span></div>
      <h2 id="doc-overview-heading">Leadership &amp; contact</h2>
      <p class="brochure-intro">Contact our leadership team for project, equipment and procurement enquiries across Islamabad and Rawalpindi.</p>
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
      <p class="brochure-online"><strong>Current company profile</strong><br><a href="${esc(permanentOrigin)}/company-profile/">${esc(permanentOrigin)}/company-profile/</a></p>
      
      <div class="brochure-version">Updated ${esc(updated)}</div>
    </section>
  </article>`;
}

export function companyProfilePage({projects,revision,updatedAt,baseUrl,isProduction}){
  const has=projects.length>0;
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Company profile'}])}<div class="profile-head-row"><div><h1>Company profile</h1><p class="lede">${has?'Our services, business details and published project experience in one shareable A4 document.':'Our services, leadership and business details in one shareable A4 document.'}</p></div><div class="profile-actions"><a class="btn btn-primary" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>${linkArrow('Contact us','/contact-us/')}<p class="profile-revision">Updated ${esc(formatDateTime(updatedAt)||'current edition')}</p></div></div></div></section>
    <nav class="profile-section-nav" aria-label="Company profile sections"><div class="shell"><a href="#profile-overview">Company</a><a href="#profile-repairs">Repairs</a><a href="#profile-works">Power &amp; works</a><a href="#profile-products">Products</a><a href="#profile-procurement">Procurement</a>${has?`<a href="#profile-projects">Projects</a>`:''}<a href="#profile-contact">Contact</a></div></nav>
    <div class="shell profile-stage"><div class="profile-doc-frame">${profileDocument({projects,revision,updatedAt,baseUrl,isProduction,forPdf:false})}</div></div>`;
  return layout({title:'Company Profile & Capabilities | Al Mustafa Electric Traders',description:'View our company profile and download a PDF with Al Mustafa Electric Traders’ services, business details and published project experience.',path:'/company-profile/',currentPath:'/company-profile/',baseUrl,isProduction,bodyClass:'page-profile',jsonLd:[breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Company Profile',href:'/company-profile/'}],baseUrl),{'@context':'https://schema.org','@type':'AboutPage',name:'Company Profile — Al Mustafa Electric Traders',url:`${baseUrl}/company-profile/`,about:{'@id':`${baseUrl}/#business`}}]},content);
}

// Products
function productPhoto(product,className='',{lazy=true}={}){
  return `<figure class="${className}"><img src="/assets/photography/${product.image}" alt="${esc(product.alt)}" width="1100" height="733"${lazy?' loading="lazy" decoding="async"':''}></figure>`;
}
export function productsIndexPage({baseUrl,isProduction}){
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Products'}])}<p class="eyebrow">Equipment supply</p><h1>Equipment we source and supply</h1><p class="lede">Motors, generators, pumps, electrical panels and ATS equipment for replacement, project and procurement requirements. Availability and quotation are confirmed against your application and specifications.</p><div class="button-row"><a class="btn btn-primary" href="/request-quote/?requirement=supply">Request an equipment quote ${icon('arrow')}</a>${waButton('WhatsApp us',generalWhatsappMessage,{variant:'outline'})}</div></div></section>
    <section class="section"><div class="shell"><div class="section-head"><div><p class="eyebrow">Product categories</p><h2>Send the duty, rating or specification</h2></div><div class="section-head-aside"><p>We do not publish fixed prices, stock counts or manufacturer lists online. Each supply enquiry is reviewed so the right information can be requested before a quotation.</p></div></div>
      <div class="product-grid">${products.map((p,i)=>`<article class="product-card"><a href="/products/${p.slug}/">${productPhoto(p,'product-card-photo')}<div class="product-card-body"><span class="product-card-index">0${i+1}</span><h3>${esc(p.shortName)}</h3><p>${esc(p.summary)}</p><span class="link-arrow">View supply details ${icon('arrow')}</span></div></a></article>`).join('')}</div>
    </div></section>
    <section class="section section-soft"><div class="shell quote-steps"><div><p class="eyebrow">How supply enquiries work</p><h2>From requirement to quotation</h2></div><ol class="quote-step-list"><li><span>01</span><div><h3>Share the requirement</h3><p>Tell us the equipment type, application, quantity and any rating, model or drawing you already have.</p></div></li><li><span>02</span><div><h3>Clarify the specification</h3><p>We review the details and ask for anything missing, such as duty, phase, mounting or site conditions.</p></div></li><li><span>03</span><div><h3>Receive a quotation</h3><p>Availability, make, delivery and price are confirmed for the specific requirement before you decide.</p></div></li></ol></div></section>
    <section class="profile-band"><div class="shell profile-band-grid"><div><p class="eyebrow eyebrow--light">Related services</p><h2>Repair or replace? Discuss it with us.</h2><p>If existing equipment has failed, our service pages cover motor rewinding, generator and pump repair, panels, ATS and electrical works so repair versus replacement can be discussed first.</p><div class="button-row">${linkArrow('Explore services','/services/',{light:true})}${linkArrow('Company profile','/company-profile/',{light:true})}</div></div><figure><img src="/assets/photography/pump-infrastructure.webp" width="1050" height="701" loading="lazy" decoding="async" alt="Industrial pump equipment and water infrastructure"></figure></div></section>`;
  return layout({title:'Electrical Equipment Supply in Islamabad & Rawalpindi | Al Mustafa Electric Traders',description:'Electric motor, generator, water pump, electrical panel and ATS equipment supply enquiries in Islamabad and Rawalpindi. Share your specification for a quotation.',path:'/products/',currentPath:'/products/',baseUrl,isProduction,jsonLd:[breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Products',href:'/products/'}],baseUrl),{'@context':'https://schema.org','@type':'CollectionPage',name:'Equipment supply',url:`${baseUrl}/products/`,isPartOf:{'@id':`${baseUrl}/#business`},mainEntity:{'@type':'ItemList',itemListElement:products.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.name,url:`${baseUrl}/products/${p.slug}/`}))}}]},content);
}
export function productPage({product,baseUrl,isProduction}){
  const related=product.relatedServices.map(getService).filter(Boolean);
  const quoteHref=`/request-quote/?product=${encodeURIComponent(product.slug)}`;
  const waMsg=`Assalam-o-Alaikum, I need an equipment supply quotation for ${product.name}. Application: __. Rating/specification: __. Quantity: __. Location: __.`;
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Products',href:'/products/'},{label:product.shortName}])}<p class="eyebrow">Products / Equipment supply</p><div class="service-head-grid"><div><h1>${esc(product.h1)}</h1><p class="lede">${esc(product.lead)}</p><div class="button-row service-actions"><a class="btn btn-primary" href="${quoteHref}">Request a supply quote ${icon('arrow')}</a>${waButton('WhatsApp us',waMsg,{variant:'outline'})}</div></div>${productPhoto(product,'service-head-photo',{lazy:false})}</div></div></section>
    <div class="shell section service-layout">
      <div class="service-main">
        <section><p class="eyebrow">Overview</p><h2>What to consider</h2>${product.intro.map(p=>`<p class="prose">${esc(p)}</p>`).join('')}</section>
        <section><h2>Typical applications</h2><ul class="check-list check-list--cols">${product.applications.map(a=>`<li>${icon('check')}<span>${esc(a)}</span></li>`).join('')}</ul></section>
        <section><h2>Information to send for a quotation</h2><ul class="check-list check-list--cols">${product.selection.map(a=>`<li>${icon('check')}<span>${esc(a)}</span></li>`).join('')}</ul><p class="product-note">Availability, make, model, technical details, price and delivery are not published online and are confirmed only after the requirement is reviewed.</p></section>
        ${related.length?`<section><h2>Related services</h2><div class="related-service-grid">${related.map(s=>`<a href="/services/${s.slug}/"><strong>${esc(s.name)}</strong><span>${esc(s.summary)}</span></a>`).join('')}</div></section>`:''}
      </div>
      <aside class="service-aside">
        <section class="inquiry-card"><h2>Request this equipment</h2><p>Use the quotation builder to send your ${esc(product.shortName)} requirement, or message the team on WhatsApp. Product categories are preselected for you.</p><div class="inquiry-actions"><a class="btn btn-primary btn-block" href="${quoteHref}">Request a quote ${icon('arrow')}</a>${waButton('WhatsApp us',waMsg,{variant:'outline',block:true})}${callButton(company.phones[0].display,{variant:'outline',block:true})}</div></section>
        <section class="aside-related"><p class="eyebrow">All product categories</p><ul class="aside-links">${products.filter(p=>p.slug!==product.slug).map(p=>`<li><a href="/products/${p.slug}/"><span>${esc(p.shortName)}</span>${icon('arrow')}</a></li>`).join('')}</ul></section>
      </aside>
    </div>`;
  const path=`/products/${product.slug}/`;
  return layout({title:product.seoTitle,description:product.seoDescription,path,currentPath:'/products/',baseUrl,isProduction,jsonLd:[{'@context':'https://schema.org','@type':'WebPage',name:product.h1,description:product.seoDescription,url:`${baseUrl}${path}`,about:{'@id':`${baseUrl}/#business`}},breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Products',href:'/products/'},{label:product.shortName,href:path}],baseUrl)]},content);
}

// Clients & sectors (no unverified names/logos)
export function clientsPage({baseUrl,isProduction}){
  const sectors=[
    ['Homes & residential','Water motors, submersible pumps, generators, electric motor repair and household electrical fault enquiries.','pump-repair','Pump repair'],
    ['Commercial premises','Backup power, generator servicing, electrical panels, ATS, pumps, maintenance and equipment replacement.','ats-panels','ATS panels'],
    ['Industrial facilities','Motors, pumps, plant equipment, mechanical systems, controls, chillers and fire pump enquiries.','mechanical-works','Mechanical works'],
    ['Contractors & procurement','Specifications, drawings, BOQs, equipment supply and installation enquiries for projects and tenders.','equipment-supply','Equipment supply']
  ];
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Clients'}])}<p class="eyebrow">Clients &amp; sectors</p><h1>Who we work with</h1><p class="lede">${esc(company.brandName)} supports households, businesses, industrial facilities and project buyers across Islamabad and Rawalpindi. Named client references are shared only where we have permission to publish them.</p></div></section>
    <section class="section"><div class="shell"><div class="sector-cards">${sectors.map(([title,copy,slug,label])=>`<article class="sector-card"><h2>${esc(title)}</h2><p>${esc(copy)}</p>${linkArrow(label,'/services/'+slug+'/')}</article>`).join('')}</div></div></section>
    <section class="section section-soft"><div class="shell clients-honesty"><div><p class="eyebrow">References &amp; proof</p><h2>Relevant references, on request.</h2><p>We do not display client logos or names without permission, and no named client list is published here yet. If you are evaluating us for a project or procurement requirement, tell us the equipment, sector and scope and ask for references relevant to that work.</p><div class="button-row">${waButton('Request references',projectWhatsappMessage,{variant:'primary'})}<a class="btn btn-outline" href="/request-quote/">Request a quote</a></div></div><figure><img src="/assets/photography/industrial-plant.webp" alt="Industrial plant equipment and pipework" width="1200" height="801" loading="lazy" decoding="async"></figure></div></section>
    <section class="profile-band"><div class="shell profile-band-grid"><div><p class="eyebrow eyebrow--light">Company profile</p><h2>Share our capabilities with your team.</h2><p>Our company profile summarises services, product categories, leadership and procurement information in a document prepared for sharing.</p><div class="button-row"><a class="btn btn-light" href="/company-profile.pdf">${icon('download')}<span>Download PDF</span></a>${linkArrow('View online','/company-profile/',{light:true})}</div></div><figure><img src="/assets/photography/installation.webp" width="1100" height="733" loading="lazy" decoding="async" alt="Industrial process equipment and pipework"></figure></div></section>`;
  return layout({title:'Clients & Sectors We Serve | Al Mustafa Electric Traders',description:'Al Mustafa Electric Traders works with homes, businesses, industrial facilities, contractors and procurement teams across Islamabad and Rawalpindi.',path:'/clients/',currentPath:'/clients/',baseUrl,isProduction,jsonLd:[breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Clients',href:'/clients/'}],baseUrl),{'@context':'https://schema.org','@type':'WebPage',name:'Clients & sectors',url:`${baseUrl}/clients/`,about:{'@id':`${baseUrl}/#business`}}]},content);
}

// Request a quote: browser-only quotation builder, message is sent by the customer in WhatsApp.
export function requestQuotePage({baseUrl,isProduction,prefill={}}){
  const prefService=getService(prefill.service||'')?prefill.service:'';
  const prefProduct=getProduct(prefill.product||'')?prefill.product:'';
  const prefReq=prefService?'service':prefProduct?'supply':['service','supply','project','other'].includes(prefill.requirement)?prefill.requirement:'';
  const opt=(v,label,selected)=>`<option value="${esc(v)}"${selected?' selected':''}>${esc(label)}</option>`;
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Request a quote'}])}<p class="eyebrow">Quotation builder</p><h1>Request a quotation</h1><p class="lede">Tell us the equipment, service or project requirement. The form prepares a WhatsApp message in your browser; you review and send it yourself from WhatsApp.</p></div></section>
    <div class="shell section quote-layout">
      <section class="quote-card">
        <div class="quote-card-head"><h2>Your requirement</h2><p>Fields marked <span class="req">*</span> are required. Do not include bank details, passwords, identity documents or confidential tender documents.</p></div>
        <form id="quote-form" action="${esc(whatsappUrl('Assalam-o-Alaikum, I would like to request a quotation from '+company.brandName+'.'))}" method="get" target="_blank" rel="noopener" class="quote-form" data-brand="${esc(company.brandName)}" novalidate>
          <input type="hidden" name="text" value="Assalam-o-Alaikum, I would like to request a quotation from ${esc(company.brandName)}.">
          <div class="form-grid">
            <div class="form-field"><label for="q-name">Full name <span class="req">*</span></label><input id="q-name" type="text" autocomplete="name" maxlength="120" required aria-describedby="q-name-error"><p class="field-error" id="q-name-error" role="alert" hidden></p></div>
            <div class="form-field"><label for="q-company">Company <span class="optional">optional</span></label><input id="q-company" type="text" autocomplete="organization" maxlength="120"></div>
            <div class="form-field"><label for="q-phone">Phone / WhatsApp <span class="optional">optional</span></label><input id="q-phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="40" placeholder="+92 3xx xxx xxxx"></div>
            <div class="form-field"><label for="q-requirement">Enquiry type <span class="req">*</span></label><select id="q-requirement" required aria-describedby="q-requirement-error">${opt('', 'Choose one', !prefReq)}${opt('service','Service or repair',prefReq==='service')}${opt('supply','Equipment supply',prefReq==='supply')}${opt('project','Project or BOQ',prefReq==='project')}${opt('other','Other',prefReq==='other')}</select><p class="field-error" id="q-requirement-error" role="alert" hidden></p></div>
            <div class="form-field"><label for="q-service">Service <span class="optional">optional</span></label><select id="q-service" data-prefill="${esc(prefService)}">${opt('', 'Not sure / not listed', !prefService)}${services.map(s=>opt(s.slug,s.name,prefService===s.slug)).join('')}</select></div>
            <div class="form-field"><label for="q-product">Product <span class="optional">optional</span></label><select id="q-product" data-prefill="${esc(prefProduct)}">${opt('', 'Not sure / not listed', !prefProduct)}${products.map(p=>opt(p.slug,p.name,prefProduct===p.slug)).join('')}</select></div>
            <div class="form-field"><label for="q-location">Location <span class="req">*</span></label><select id="q-location" required aria-describedby="q-location-error">${opt('', 'Choose your area', true)}${opt('Islamabad','Islamabad',false)}${opt('Rawalpindi','Rawalpindi',false)}${opt('Other','Other / outside twin cities',false)}</select><p class="field-error" id="q-location-error" role="alert" hidden></p></div>
            <div class="form-field"><label for="q-area">Area or sector <span class="optional">optional</span></label><input id="q-area" type="text" maxlength="120" placeholder="e.g. Saddar, G-11, Blue Area"></div>
            <div class="form-field form-field--wide"><label for="q-description">Requirement details <span class="req">*</span></label><textarea id="q-description" rows="5" maxlength="2000" required placeholder="Describe the equipment, fault, rating, quantity, project scope or specification. Photos, nameplates or drawings can be shared in WhatsApp." aria-describedby="q-description-error"></textarea><p class="field-error" id="q-description-error" role="alert" hidden></p><p class="field-hint"><span id="q-count">0</span> / 2000 characters</p></div>
          </div>
          <div class="quote-form-actions"><button class="btn btn-primary btn-lg" type="submit">Continue to WhatsApp ${icon('arrow')}</button><a class="btn btn-outline btn-lg" href="${telHref(company.phones[0])}">${icon('phone')}<span>Call instead</span></a></div>
          <p class="quote-form-note">This does not submit to a server or send automatically. Your entries stay in the browser until you choose to continue; WhatsApp opens with an editable message.</p>
        </form>
        <div id="quote-result" class="quote-result" hidden role="status" aria-live="polite">
          <h2>Your WhatsApp message is ready</h2>
          <p>Review the message in WhatsApp and tap Send to deliver it to ${esc(company.brandName)}. Nothing has been sent yet.</p>
          <textarea id="quote-preview" rows="10" readonly aria-label="Prepared WhatsApp message"></textarea>
          <div class="quote-result-actions"><a class="btn btn-primary" id="quote-wa-link" href="${esc(whatsappUrl('Assalam-o-Alaikum'))}" target="_blank" rel="noopener noreferrer">Open WhatsApp ${icon('arrowUpRight')}</a><button class="btn btn-outline" type="button" id="quote-copy">Copy message</button><button class="btn btn-link" type="button" id="quote-edit">Edit details</button></div>
          <p class="quote-result-status" id="quote-status" aria-live="polite"></p>
        </div>
        <noscript><div class="quote-noscript"><h2>JavaScript is off</h2><p>The quotation builder needs JavaScript to compose your message. You can still contact us directly:</p><div class="button-row">${waButton('Message on WhatsApp',generalWhatsappMessage,{variant:'primary'})}${callButton(company.phones[0].display,{variant:'outline'})}</div></div></noscript>
      </section>
      <aside class="quote-side">
        <section class="quote-side-card"><h2>What happens next</h2><ol class="quote-mini-steps"><li>You complete the form.</li><li>Your browser prepares a WhatsApp message and shows a preview.</li><li>You open WhatsApp, check it and press Send.</li><li>We review the details and ask for anything missing before quoting.</li></ol><p class="field-hint">Quotations are prepared for the specific requirement; online entries are not a confirmed price or booking.</p></section>
        <section class="quote-side-card quote-side-card--dark"><p class="eyebrow eyebrow--light">Direct contact</p><h2>Prefer to talk?</h2><p>Call either number or message us on WhatsApp with your equipment details and location.</p><div class="quote-side-contact"><a href="${telHref(company.phones[0])}">${icon('phone')} ${esc(company.phones[0].display)}</a><a href="${telHref(company.phones[1])}">${icon('phone')} ${esc(company.phones[1].display)}</a><a href="${esc(whatsappUrl(generalWhatsappMessage))}" target="_blank" rel="noopener noreferrer">${icon('chat')} WhatsApp ${esc(company.whatsapp.display)}</a></div><address>${esc(company.address.line1)}<br>${esc(company.address.line2)}<br>${esc(company.address.city)}, ${esc(company.address.country)}</address></section>
        <section class="quote-side-card"><h2>Privacy</h2><p>This page does not store or log the information you type. It is used only to prepare the WhatsApp message you choose to send. Please share only details needed to discuss your requirement. ${linkArrow('Privacy notice','/privacy/')}</p></section>
      </aside>
    </div>`;
  return layout({title:'Request a Quotation | Al Mustafa Electric Traders',description:'Request a quotation from Al Mustafa Electric Traders for repairs, equipment supply or project enquiries in Islamabad and Rawalpindi.',path:'/request-quote/',currentPath:'/request-quote/',baseUrl,isProduction,noindex:true,bodyClass:'page-quote',jsonLd:[breadcrumbJsonLd([{label:'Home',href:'/'},{label:'Request a quote',href:'/request-quote/'}],baseUrl),{'@context':'https://schema.org','@type':'ContactPage',name:'Request a quotation',url:`${baseUrl}/request-quote/`,about:{'@id':`${baseUrl}/#business`}}]},content);
}

export function privacyPage({baseUrl,isProduction}){
  const content=`
    <section class="page-head"><div class="shell">${breadcrumb([{label:'Home',href:'/'},{label:'Privacy'}])}<h1>Privacy notice</h1><p class="lede">How this website handles information.</p></div></section>
    <div class="shell section legal-body">
      <h2>Quotation builder</h2><p>The <a href="/request-quote/">Request a quotation page</a> is a browser-side quotation builder. The details you enter stay in your browser and are used only to prepare a WhatsApp message that you can review before sending. Nothing is submitted to our web server, stored in a database or written to application logs. The page does not use browser storage or analytics for your entries.</p>
      <h2>Telephone and WhatsApp</h2><p>Calling a telephone link opens your phone application. Continuing from the quotation builder or selecting a WhatsApp link opens WhatsApp, which is a separate service with its own privacy policy. Nothing is sent to us until you choose to press Send inside WhatsApp. The prepared message is editable, and you decide what to share.</p>
      <h2>No accounts, uploads or email capture</h2><p>This website does not provide customer accounts, public file upload forms or email capture forms. Photographs, nameplates, drawings or documents can be shared directly in WhatsApp after you choose to start the conversation. Please do not send sensitive personal, financial or confidential tender information unless it is necessary for your enquiry.</p>
      <h2>Server logs</h2><p>The hosting server may record basic technical logs such as requested page, time, browser type and network address for security and reliability. Quotation builder field values are not submitted to the server and are not included in logs. Server logs are not used to build marketing profiles.</p>
      <h2>Cookies and analytics</h2><p>Public pages do not set marketing cookies and do not load third-party analytics or tracking scripts. The private administration area uses a strictly necessary session cookie for login.</p>
      <h2>Project photographs and content</h2><p>Only content approved for publication is shown. If you are a customer or project contact and want a photograph, caption or reference reviewed or removed, contact us by telephone or WhatsApp.</p>
      <h2>Contact for privacy requests</h2><p>${esc(company.brandName)}<br>${esc(company.address.display)}<br>Primary: <a href="${telHref(company.phones[0])}">${esc(company.phones[0].display)}</a><br>WhatsApp: <a href="${esc(whatsappUrl(generalWhatsappMessage))}">${esc(company.whatsapp.display)}</a></p><p class="legal-updated">Last updated: December 2026. This notice should be reviewed by the business owner before production launch.</p>
    </div>`;
  return layout({title:'Privacy Notice | Al Mustafa Electric Traders',description:'Privacy notice for the Al Mustafa Electric Traders website and its browser-side quotation builder.',path:'/privacy/',currentPath:'/privacy/',baseUrl,isProduction,jsonLd:[]},content);
}

export function notFoundPage({baseUrl,isProduction}){
  const content=`<section class="not-found"><div class="shell"><p class="eyebrow">404</p><h1>Page not found</h1><p class="lede">The page you requested is not available. These links should get you back on track.</p><div class="button-row"><a class="btn btn-primary" href="/">Back to home ${icon('arrow')}</a><a class="btn btn-outline" href="/services/">View services</a><a class="btn btn-outline" href="/contact-us/">Contact</a></div></div></section>`;
  return layout({title:'Page not found | Al Mustafa Electric Traders',description:'Page not found.',path:'',currentPath:'',baseUrl,isProduction:false,noindex:true,bodyClass:'page-404'},content);
}
