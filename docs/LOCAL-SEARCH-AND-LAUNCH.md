# Local search and launch plan — Al Mustafa Electric Traders

**Purpose:** generate qualified calls and WhatsApp enquiries in Rawalpindi and Islamabad from homes, commercial customers, industrial buyers and procurement teams. The preview site is intentionally not indexable. No promises of top rankings or invented search volume.

## 1. High-intent search mapping

One genuinely useful, indexable page for each distinct type of work. Each serves both cities from the real Rawalpindi address. The two service-area guides provide genuinely different content: /rawalpindi/ covers the real City Sadar Road location and equipment visit arrangements; /islamabad/ covers site/project requirements without claiming an Islamabad branch. Do not create near-identical suburb/city versions or fake branches. Keywords below are search-intent hypotheses, not measured volumes or verified rankings.

| Search intent | Target URL | Content focus |
| --- | --- | --- |
| Electrical works Islamabad / Rawalpindi; electrician near me; electric work | /services/electrical-works/ | Electrical faults, equipment and installation enquiries; transparent availability |
| Mechanical work Islamabad / Rawalpindi; mechanical engineering services | /services/mechanical-works/ | Equipment, plant and mechanical BOQ enquiries |
| Steel works; steel fabricator; steel fabrication Islamabad / Rawalpindi | /services/steel-works/ | Drawing/quantity/material requirements and scope assessment; no claimed structural design credentials |
| Electric motor repair, motor winding, motor rewinding, motor repairing | /services/motor-rewinding/ | Symptoms, nameplate, help choosing repair/replacement, location |
| Generator repair, generator mechanic, generator servicing | /services/generator-repair/ | Diesel and other generators, model/kVA, fault, planned maintenance |
| Water motor repair, water pump repair, submersible pump repair | /services/pump-repair/ | Water motor faults, weak flow and submersible installation enquiries |
| Electrical panel work, starter repair, motor control panel | /services/electrical-panels/ | Panel/starter/armature enquiries and equipment specifications |
| ATS panel, automatic transfer switch, ATS repair/installation Islamabad Rawalpindi | /services/ats-panels/ | ATS enquiries between mains and backup supply; rating/arrangement, safety and confirmed-scope caveats |
| Fire pump installation, fire fighting pump plant | /services/firefighting-pump-systems/ | Project scope, approved design, BOQ and maintenance |
| Industrial HVAC and chiller service | /services/industrial-hvac-chillers/ | Capacity, application, maintenance / installation |
| Generator supplier, electric motor supplier, pump supplier | /services/equipment-supply/ and /products/ | Separate service sourcing page and five-category equipment catalogue; ask rating/application/specification, no fixed prices/stock |
| Electric motor, generator, water/submersible pump, electrical panel or ATS equipment supplier | /products/electric-motors/, /products/generators/, /products/pumps/, /products/electrical-panels/, /products/ats/ | Category-specific supply applications, selection inputs, quote-builder prefill; CollectionPage/ItemList rather than fake products |
| Clients, sectors, references | /clients/ | Honestly lists residential, commercial, industrial and contractor/procurement sectors; references on request until approved names/logos exist |
| Quote request | /request-quote/ | Transactional browser-side WhatsApp quotation builder; noindex and excluded from sitemap |
| Al Mustafa Electric Traders / Al Mustafa Electric | / and /about/ | Current brand, address and genuine inherited leadership details |
| Engineering contractor company profile; procurement | /company-profile/ and /projects/ | Downloadable capability profile, verified work records |

Prioritise the first seven repair/works terms because of the local intent; validate the actual query mix after Search Console accumulates impressions. Caller self-reported search phrases can improve copy. Do not label them as factual demand/volume. **Steel and general electrician enquiries are explicitly requested by the agency; client must confirm precise capabilities, availability and qualification requirements before public launch.**

## 2. Implemented technical and editorial SEO

- Server-rendered HTML, one descriptive H1, service-specific title and summary, readable internal links, no JS requirement to inspect or follow them.
- Each service includes practical situations, scope, quotation information, locality, questions and next steps. Search engines/answer engines see the same HTML as visitors. Direct call and WhatsApp CTAs retain the service's context. No invented FAQs, ratings, fixed emergency turnaround or geographic coverage claims beyond the twin cities.
- LocalBusiness (logo, address, telephone, map, service catalog), WebSite, WebPage, Service and breadcrumb JSON-LD; products index uses CollectionPage + ItemList and detail pages use WebPage/Breadcrumb (no fake specific Product, Offer, price, stock or rating markup); Clients page has no invented client/review schema. Business identity, address, area served, phone, service catalog and genuine leadership remain centralized. No fabricated review/aggregateRating or special search-result claim.
- Production canonical URLs on www.almustafaelectric.com, sitemap with both city guides, all eleven service routes (including ATS), all five product routes, Clients, accurate profile/project lastmod and published projects; `/request-quote/` stays noindex and out of the sitemap. Trailing-slash 301, stable route paths, real HTTP 404, image alternative text, local optimized WebP / WOFF2 assets, no CDN dependencies.
- Company profile HTML is canonical; PDF is downloadable, searchable/selectable but noindex to avoid duplicate search pages. Newly published jobs appear on project page, sitemap, company profile HTML and regenerated PDF.
- Preview root, admin, private pages and the transactional `/request-quote/` page remain noindex. Product and Clients pages are substantive and indexable in production. Real domain launch requires correct APP_ENV and PUBLIC_SITE_URL.

## 3. Launch sequence (owner / server operator)

1. Do not expose the production indexable site on the ESC preview hostname. The production canonical origin is https://www.almustafaelectric.com. Keep the established domain and change the brand to Al Mustafa Electric Traders; no domain migration is assumed. The application requires explicit production origin and rejects the preview hostname.
2. Preserve exact current public URL paths: /, /services/, /projects/, /about/, /contact-us/. Crawl/export the old WordPress sitemap and Search Console landing/backlink URLs before cutover. Map genuine additional old pages individually to the closest useful new route with HTTP 301. Avoid blindly redirecting all 404s to the homepage. Test www/non-www and HTTP/HTTPS single-hop redirects. If moving domains, verify both domains in Search Console and follow Google's site-move process.
3. Confirm the real company/legal name, leadership titles and current authentic portraits, precise contact numbers/WhatsApp and address, public hours, services and scope, and eligibility for regulated work. Publish only confirmed projects with permission to use names, specification and photos. Source the real project photos; independent equipment photographs are not Al Mustafa Electric Traders' project evidence. Publish client names/logos and product brands/specifications only after written approval and verification.
4. Deploy using README; persist DATA_DIR; review /healthz, direct call + WA links on actual Android/iPhone, PDF attachment, HTTPS, canonical/sitemap/robots responses. In production set APP_ENV=production and PUBLIC_SITE_URL to real HTTPS canonical origin, check no accidental noindex inherited from proxy, edge or HTML. Keep preview private/noindex.
5. Verify production property in Search Console. Submit production /sitemap.xml, URL Inspection for homepage, seven priority lead pages and About; check coverage and canonical selection after indexing. Use Bing Webmaster Tools for additional discovery. No guarantee of instant indexation.
6. Check Google Rich Results Test / Schema Markup Validator for business properties visible on-page; eligible structured data does not guarantee a feature. Audit Core Web Vitals with PageSpeed Insights after launch, then field data when enough visits exist. Target LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75; lab measurements don't substitute field data.
7. Establish / reclaim **one accurate Google Business Profile** for the real location. Update the business name only to the real-world name used on signage/branding; do not keyword-stuff business name. Verify the real address (if customers visit), exact pin, phone, WhatsApp if supported, hours, services and real service area. Choose most-specific eligible categories only after confirming in GBP UI. Do not create an Islamabad location unless there is a genuine eligible location. Link the canonical website.
8. Use actual shop, team and completed-work photos on GBP and site. Ask actual satisfied customers for genuine reviews, no incentives or scripted/fake reviews. Respond to reviews promptly and professionally. Restore consistent NAP information on client-owned profiles and relevant authoritative local industry/business directories. No bought link network.
9. Publish every approved project as a genuine case study: problem, scope, equipment, verified site/sector, work performed and available evidence; provide client-approved photo alt/captions. Link to relevant services. If no identifiable client can be disclosed, present approved sector/general locality, not fabricated references.

## 4. Measurement and commercial accountability

- Conversion = actual qualified call or WhatsApp conversation, not a button click or an opened quote preview. The quote builder never sends anything itself; customers review and press Send inside WhatsApp. Measure click intent separately using first-party/referrer-safe analytics only after owner approves instrumentation; no tracker is bundled. Never log form values, tracking phone numbers or sensitive message contents.
- Ask staff to tag enquiries by date, city, service, lead source and status (quote requested / sent / won / lost); avoid unnecessary personal details. Weekly metrics: organic impressions and clicks by service/city in Search Console; GBP calls/directions/website actions as reported there; qualified phone/WhatsApp leads; quotes; wins; estimated order value.
- Baseline: record Search Console/GBP metrics before migration. Compare 28-day windows with seasonality and available history; don't present rank estimates as verified. Evaluate local organic search and Maps separately. Google Maps ranking depends in part on distance, so exact position varies by searcher.
- Weekly: inspect index coverage, errors, actual query-to-page match, service inquiries and unanswered common objections. Improve existing content with real client expertise. Monthly: add and maintain genuine case studies, update GBP, review legitimate citations and conversions. Do not create 50 pages of spun copy to chase every neighbourhood.

## Sources (official)

- Google Business Profile local ranking factors: https://support.google.com/business/answer/7091
- Google claim/verify a profile: https://support.google.com/business/answer/2911778
- Google Search spam policies (doorway abuse): https://developers.google.com/search/docs/essentials/spam-policies
- Google LocalBusiness schema: https://developers.google.com/search/docs/appearance/structured-data/local-business
- Google site moves: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Client's original homepage: https://www.almustafaelectric.com/ (leadership, address, equipment scope; template metrics/testimonials/project claims not treated as independently verified evidence).
