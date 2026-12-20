# MASTER IMPLEMENTATION PROMPT — Al Mustafa Electric Traders
## Client-directed redesign, functional expansion and production-ready handoff
**Repository:** `abdullah2711/ame-website`  
**Preview:** https://ame.economicsystems.cc/  
**Permanent production origin:** https://www.almustafaelectric.com  
**Visual and information-architecture reference:** https://www.damaan.com.pk/  
**Brief version:** 20 December 2026, after client clarification

You are the senior website designer, frontend engineer, technical SEO specialist, content strategist, accessibility reviewer and release engineer responsible for delivering a finished corporate electromechanical engineering and equipment trading website for a paying client in Pakistan. You are not writing a concept, wireframe, audit, recommendation or a superficial facelift. Work in the existing repository and deliver the actual tested website. Treat this as a commissioned professional business site, not a generic AI template.

## 1. Direct client instructions and precedence

The client sent the following (original message):

> السلام علیکم بھائی، مجھے اپنی کمپنی Al Mustafa Electric Traders کے لیے ایک پروفیشنل ویب سائٹ چاہیے۔ ویب سائٹ میں یہ چیزیں لازمی ہوں: Home، About، Services، Products، Projects، Clients، Contact۔ اور ایک سادہ فارم ہو جس سے کسٹمر quotation مانگ سکے۔ Services میں motor rewinding، generator repair/maintenance، pumps، panels، ATS واضح لکھ دیں۔ اپنی اصلی project تصاویر بھی لگانی ہیں۔ شکریہ۔

Interpretation: use the public name **Al Mustafa Electric Traders**; build all seven navigation destinations; provide a simple quotation request form; distinctly feature motor rewinding, generator repair/maintenance, pumps, panels and ATS; present real photographs of the company's own projects. The user (agency owner) also directs you to take substantial design and business-structure inspiration from Damaan, while retaining and strengthening the existing desktop/mobile navigation and immediate phone/WhatsApp lead paths. Retain the existing breadth of services, and the professional downloadable, living company profile.

**This brief supersedes the conflicting old brand and the old blanket no-form rule in AGENTS.md and README.md.** It does not supersede security, data-integrity, truthfulness, deployment or SEO safeguards. Update contradictory docs and tests deliberately; never disable tests to make a broken build pass.

Public marketing name: **Al Mustafa Electric Traders**. The legacy site also describes the business as Al Mustafa Electric Traders (SMC-PVT) Ltd. The exact registered legal spelling/suffix and registered office must be verified from client documents before printing a legal name, tax numbers or tender details. Do not assume the legal identity solely from web copy. The project repository and tunnel name may remain AME internally. Do not introduce an unsupported acronym/logo or create an alternate domain. The production URL remains the existing domain.

## 2. Start with the actual code, not an imaginary rebuild

Read the latest `main`, `AGENTS.md`, `README.md`, `docs/LOCAL-SEARCH-AND-LAUNCH.md`, `docs/PHOTOGRAPHY-SOURCES.txt`, all relevant views, content, database, admin and acceptance tests. Review existing `codex` lead documentation and `deepseek` implementation notes, particularly the V7 release. The last known reviewed release is commit `cb1f84d30c0ebaf4cc36d019dde3e301e41b3b96`; confirm current HEAD rather than overwriting any subsequent work. Inspect the live preview and legacy site. Capture desktop and mobile before screenshots. If a reference is unavailable in your environment, disclose that fact; use the provided reference analysis and available pages, and do not pretend to have viewed it.

Current architecture: Node.js 22.13+, Express 5, server-rendered HTML templates, locally hosted fonts, small vanilla JavaScript modules, SQLite through node:sqlite, sharp for images, Playwright/Chromium for the actual PDF. Main files include `src/views.js`, `src/company.js`, `src/services.js`, `src/app.js`, `src/admin-views.js`, `src/db.js`, `src/pdf.js`, `public/site.css`, `public/profile.css`, `public/print.css`, `public/site.js` and `tests/acceptance.test.js`.

Keep this working architecture unless a concrete technical limitation requires change. Reuse and improve the underlying navigation, project editor, PDF lifecycle, data protection, SEO mode handling, local fonts, existing ten service routes, permanent URL references, legacy redirects, media pipeline and legitimate assets. Do not add a heavy frontend framework, CMS dependency, external font/CDN requirement, separate microservices, page builder or fragile new deployment. Do not wipe or reseed persistent data. The site runs locally behind a tunnel.

Work in a feature branch from current main, test, open a PR and merge safely only when authorized and acceptance is satisfied. The live implementation belongs on `main`; implementation notes, design decisions, test evidence, source/evidence register and handoff are on the `deepseek` branch; do not merge that branch into main. Treat `codex` as the agency lead's instructions branch. Never overwrite concurrent edits or force-push. Do not deploy production or change DNS automatically. Existing preview service can pull main and restart using the same environment and DATA_DIR.

## 3. What to learn from Damaan (not what to copy)

Review the reference homepage, its about introduction, the generator and control systems sections and product detail. Useful reference URLs:

- https://www.damaan.com.pk/
- https://www.damaan.com.pk/about/intro
- https://www.damaan.com.pk/power-generators/services
- https://www.damaan.com.pk/control-systems/panels
- https://www.damaan.com.pk/product/ats-amf-panel
- https://www.damaan.com.pk/tools/intro

The indexed pages show a recognizable engineering supplier model: a major product-focused hero with clear routes to enquiry and detail, prominent visual sector/product navigation, substantial company introduction, featured capability categories, separately organized engineering services and products, product detail with applications/features and a quotation action, client credibility, and contact pathways. These are the important lessons. The reference's wider product catalogue, certifications, staff, client logos, office network, lifecycle contracts, rental, manufacturing, HT equipment, inspection and multi-sector expertise belong to **Damaan** and are not proof that Al Mustafa offers them.

Use the reference as a benchmark for **commercial clarity, information hierarchy, visual weight, technical detail and credibility**. Give Al Mustafa the feel of an established local industrial contractor and equipment trader. Build a visually distinct design using Al Mustafa's own mark, color system, photography, grid, page composition, interaction patterns and copy. Do not clone the site's interface, scrape its code/assets, use its photos/logos, repeat its wording, reproduce its distinctive layout pixel for pixel, copy its client list or imply an affiliation. Modernize the useful principles: less clutter, more legible typography, shorter navigation, controlled interaction, better mobile behavior, better lead journeys. Do not import Damaan's obsolete visual conventions or overly long generic text. If you propose a carousel, do not use autoplay as the default; a strong static hero plus deliberate product/service navigation is preferable unless the actual content warrants manual slides.

Also review the original client's production site:
- https://www.almustafaelectric.com/
- https://www.almustafaelectric.com/projects/
- https://www.almustafaelectric.com/services/
- https://www.almustafaelectric.com/about/
- https://www.almustafaelectric.com/contact-us/

Critical warning: the old site contains generic construction-template services, placeholder text, fictitious-looking international projects, team names, client graphics and metrics. Its Projects page lists firefighting, chillers, industrial pump/panel, maintenance, sprayer supply and rotary lobe pump installation, but also unrelated projects with foreign locations. Treat authentic-looking project descriptions only as **candidates for client validation**, not records to publish automatically. Inspect original media, ownership and scope directly; do not infer authenticity because an image appeared on WordPress. Discard international/template examples. Verify all numerical claims and testimonials before use.

## 4. Commercial strategy and audience

This company is a regional electrical/mechanical repair, engineering works and equipment supply business in Rawalpindi and Islamabad, with an audience spanning:

1. Homeowners and shopkeepers: a water motor or pump has failed, power backup trouble, need an electrician or a motor repaired. They need a recognizable name, a phone number, service location and fast communication, not procurement jargon.
2. Facility managers, factories, workshops, developers and contractors: motors, generators, panels/ATS, pumps, HVAC and plant issues, maintenance and supply. They need defined scope, evidence of similar work, technical understanding, documentation and direct discussion.
3. Procurement officers and public/private contractors: equipment specs, BOQ, quantities, technical submissions, scope and commercial quotations. They need the company profile, relevant completed projects, verified registrations if applicable, and an accountable contact.

Position the business narrowly enough that a visitor understands it in five seconds, and broadly enough to retain established business categories. Sell **repair, maintenance, installation and equipment supply**, not abstract transformation. The quote is a request for review, not an automated price guarantee. Do not promise immediate response, 24/7 availability, same-day completion, 48–72-hour turnaround, guaranteed savings, OEM authorization, PEC registration, ISO certifications, government approval, years of experience, stock, warranty or specific capacities unless supplied and verified. Never claim "Pakistan's leading" or "best" without reliable evidence. Be commercially confident without exaggeration.

Use clear English understandable to a Pakistani buyer. Technical terminology (ATS, AMF, HT/LT where confirmed, horsepower, kW, kVA, voltage, phase, head/flow) should be relevant and defined at first use. No excessive technical detail or unsafe DIY wiring guidance. If an Urdu version is requested later, implement complete localized pages with proper lang/dir and hreflang, not machine-translated fragments or a fake language switch.

## 5. Information architecture and permanent URLs

The seven explicit destinations are mandatory, in order, plus a prominent quote action and company profile access.

| Navigation label | Stable route | Purpose |
|---|---|---|
| Home | / | Browse the company, immediately locate services, products and contact |
| About | /about/ | Identity, company scope, leadership, practical approach, location |
| Services | /services/ | Work we perform; accessible service groups and dedicated detail pages |
| Products | /products/ | Equipment/categories offered for enquiry; independent from service pages |
| Projects | /projects/ | Verified project photography and case studies |
| Clients | /clients/ | Approved client references and sectors served |
| Contact | /contact-us/ | Phone, WhatsApp, location and quotation path |
| Request a quote | /request-quote/ | Simple quotation builder; can link from every relevant page |
| Company profile | /company-profile/ | Readable company brochure online; download link readily visible |
| Download profile | /company-profile.pdf | Current real A4 PDF |
| Local coverage | /rawalpindi/, /islamabad/ | Distinct, useful local service pages linked contextually |
| Privacy | /privacy/ | Accurate privacy/data-use text |

Never remove or break existing service/project URLs. Keep slash conventions, canonical policy, sensible permanent redirects for actual legacy URLs and no redirect chains. If a URL must change, map and test it, including paths from original WordPress and legacy search results. Prefer keeping old `/contact-us/`. Preserve all existing published project slugs and storage. The company profile stays on its long-lived route.

Desktop header: purposeful brand lockup, exact name readable, seven items, service and product dropdowns (not duplicate labels), clear quote action, phone accessible (contact utility row or main header if space permits). Company profile can be a compact utility item, About submenu or clearly discoverable secondary action; also provide it in footer and on homepage. Sticky header should use compact height on scroll and not obstruct content. Top contact/location utility strip only if it materially clarifies the site and remains slim. Use correct active nav, grouped and keyboard-accessible menu content.

Mobile: compact logo + menu button. All seven destinations and company profile/quote visible in organized mobile nav, with Services and Products expandable lists; no burying the core service links behind multiple layers. Preserve original sticky bottom direct-contact bar with **Call** and **WhatsApp**; Quote may be a third action if usable or prominently placed in menu/hero, never at the expense of direct leads. Avoid two overlapping floating widgets or three tiny CTAs. Keep targets at least 44px, focus states, inert/background locking and focus trap, active states, Escape and close controls. At 320px, no clipping, horizontal overflow or inaccessible dropdown. The PDF/contact/case study content must never be hidden behind sticky UI.

## 6. Design direction — industrial, editorial and distinctive

The previous design iterations received repeated feedback for harsh lines, overwhelming box grids, mechanical repetition, word-document appearance, over-simple raw layouts and dated AI-generated look. Do not repeat the error by merely changing palette or borders. Draft two distinct homepage compositions quickly, choose the strongest using the actual content and real imagery, then implement that one consistently.

- Build an intentional **editorial industrial design**. Use strong photographic crops at suitable ratios for large desktop sections, long horizontal rhythm, asymmetric splits, well-aligned open columns and product catalog rows. Photos should depict actual relevant equipment. The website has distinct page types (marketing, service detail, catalogue, case reference, brochure); do not repeat a generic centered hero + 3 cards + FAQ on every page.
- Refine the existing brand: rich ink navy (e.g. #142635), dark neutral text (#18252E), warm white (#FAF9F7), soft stone neutrals (#F1F0ED), controlled signature red (e.g. #B32631) matching the current AM mark. Use actual verified logo colors as final source; ensure WCAG contrast. Do not use the reference's palette or visual identity.
- Palette hierarchy: navy for headings/occasional dark hero and footer, red for primary conversion and small interaction cues, white and warm neutral for backgrounds, subtle gray for secondary text. Don't introduce random purple/cyan gradients, colored badge confetti, glass, decorative dots or grid textures.
- Retain locally hosted Inter Tight (or another deliberated, licensed professional font) for headings and Source Sans 3 for readable body. Prefer a clear readable size system (desktop H1 ~50–68px, H2 ~34–45px; mobile H1 ~34–43px, H2 ~25–32px; body typically 16–18px, metadata 14–15px). Adjust according to word length and actual screen rather than blindly following sizes. Use sensible line-height, normal letter spacing, max 65–72 characters per line. Avoid enormous hero text wasting the viewport and tiny gray captions. Use consistent casing; no constant text in all caps.
- Container max-width around 1200–1320px, desktop page gutters ~48–72px, tablet ~24–40px, mobile ~16–24px; responsive grids 12/6/1 where appropriate. Section rhythm ~64–100px on desktop, ~40–64px on mobile; reduce for tight catalog lists. Define tokens for spacing, container, type, colors, focus, radius. One core stylesheet, components with predictable variants, not endless conflicting patches. Global header/footer and page-specific layouts must feel intentionally related.
- Use a **small number** of meaningful surfaces: one dominant hero, highly curated product/category images, subtle background alternating sections, one quote surface with visual purpose. Use thin borders only when conveying table/field structure, selection/focus, or necessary separation. Use slight radius on images/buttons if appropriate; not every text block in a bordered rectangle. Shadows should be minimal; do not force every item into rounded cards. A well-designed equipment catalogue can use cards as an intentional exception; avoid nested boxes.
- Interactive details: accurate hover/focus states, visible arrows only for links, restrained microinteractions, no animated charts, count-up metrics, sweeping scroll reveals, gratuitous parallax or animation hiding content. Respect reduced-motion settings. No auto-play background video unless real client video is explicitly provided and performance is verified.
- Photography: a photograph is not decoration if it anchors a relevant capability. Keep people out of industrial/service/hero photos per existing agency preference; the only intentional people images are original approved leadership portraits in About/profile, and any specifically approved genuine project image that the owner decides may include people. Never AI-generate fake equipment, rooms, workers, logos, projects or signatures. Use real client photographs in Projects. Existing licensed equipment photography may be used for general category illustration, never as proof of AMET's work. No public photography credits because source assets must have a license that does not require visible attribution; respect any mandatory terms by replacing incompatible assets. Maintain a private source/license/donation register.
- Hero images on mobile: use art-directed alternative responsive sources or natural aspect ratio; never blindly crop away the central equipment or use a huge tall banner with tiny unreadable text over it. Place copy above the image or beside as viewport allows. Desktop equipment-focused wide image and clear contrasting copy are welcome. Verify actual composition from screenshots, not just CSS object-fit.
- CTA: red primary "Request a quote" or "WhatsApp us" depending on page, neutral/navy secondary "Call us" or "Explore services". Do not turn every link into an identical large button. All CTAs must be functional, with native tel and encoded WhatsApp links. Keep real phone visible on desktop; on mobile preserve sticky access.
- No filler badges, numbered decorative cards, generic orange lightning icons, random gradients, automated AI paragraphs, stock faces, fake testimonials, logo walls of unrelated companies, repeated slogans or placeholder graphics. An "industry-leading" banner and three cards called quality, innovation and excellence do not count as a designed corporate website.

## 7. Homepage — explicit proposed composition

Build a visually coherent landing page that is stronger than both the old version and the current V7. This is a suggested information hierarchy, not permission to clone a competitor's hero or exact layout. Use distinctive compositions and actual relevant photographs.

**Section A: header and hero.** Example copy:
- Local qualifier: "Islamabad & Rawalpindi" (only if not redundant with location strip).
- H1: "Electrical equipment repair, supply and installation."
- Subheading: "Motor rewinding, generator servicing, pumps, electrical panels and ATS, with mechanical and steel works for homes, businesses and industrial facilities."
- Primary "Request a quote"; secondary "Explore services"; visible phone/WhatsApp in header (and sticky mobile bar). Keep two primary actions maximum inside hero; add a short telephone link only if it aids immediate conversion.
- Real equipment-led imagery: approved switchgear, generator, electric motor or pump installation. One sharply composed visual, no human, no fake caption, no overlay that destroys image legibility. Use client photography when supplied. If not, pick from existing licensed, people-free equipment library for category illustration. Never label it as completed AMET work.
- Avoid a generic centered paragraph and white card parade. Ensure primary action is visible on first desktop and typical mobile screen. The company name is in header/logo; no need to redundantly put it in hero title.

**Section B: equipment/service shortcuts.** Immediately after hero, use five or six image-led or compact labeled links that help a visitor find Motor rewinding, Generators, Pumps, Panels, ATS, and Electrical works. These can be a deliberately styled strip with actual equipment image crops or a grid of well-aligned non-boxed links. No auto-looping slider hiding categories. On mobile they must be readily discoverable and tap-friendly (two columns or open list, not minuscule icons). Link to exact service or product pages based on label.

**Section C: substantial capabilities.** Separate services from products. Consider three coherent editorial sections (Repair & maintenance, Engineering works, Equipment & systems) with relevant photography and grouped links. Keep every service accessible and obvious. Feature motor rewinding, generator maintenance, pumps, panels and ATS independently even if groups also exist. Open menu/list with small visual treatment rather than repeated identical service cards. CTA "All services".

**Section D: products.** Introduce equipment supply distinctly; feature a selected range of actual product categories with short copy and clickable images/text: electric motors, generators, water/submersible pumps, electrical panels and ATS equipment (confirm supply scope explicitly). CTA "All products". Do not list imaginary stock/models/prices. Use equipment name, purpose, availability-on-enquiry and quote CTA where appropriate.

**Section E: selected verified projects.** Showcase several substantial actual case study thumbnails, title, project type, location/date only when approved, and concise scope. Use varied aspect ratios or a strong lead case + two secondary cases, not a fake image wall. Link to Projects. If no approved projects are available yet, don't fabricate. Use a compact honest capability-led "Discuss a similar project" and link to Projects, with a private content blocker in handoff. Do not render conspicuous "coming soon", placeholder, empty grid or zero counts.

**Section F: clients and sectors.** Show approved recognizable customer relationships (logo/name when permitted) in a purposeful proof section, not a fake logo ticker. If no approval, describe truthful target customer contexts (residential, commercial, industrial and contractors) without asserting they are completed engagements, and link to Clients. Avoid testimonials until permission and exact attribution are confirmed. Do not render a faux "trusted by" line.

**Section G: company presence and profile.** One concise company introduction anchored by real office/workshop or equipment imagery; link to About and company profile. A professional rendered profile cover with clear "Download company profile (PDF)" and "View online" actions. Do not use a massive unnecessary duplicate CTA strip or a fake brochure thumbnail. Leadership portraits should be on About and in PDF; optionally one small leadership section on homepage only if it improves credibility and doesn't overload first page.

**Section H: quotation/contact.** One strong final conversion area offering Request a quote, call, WhatsApp, and actual Rawalpindi address; a compact embedded form is optional if identical shared component and not repeated across page. A "Request a quote" link should always land on the full dedicated form. Add directions link to correct location, not unrelated iframe or fake pin. No long full-width map if it makes the page heavy.

**Section I: footer.** Consistent identity, products and services grouped meaningfully, company links, contact, location, profile PDF, privacy, verified social accounts only. No fake email/social or duplicate headings. Do not repeat the entire site as a huge wall of links, but make important SEO routes discoverable. Keep copyright year dynamic or current, brand name exact.

Reorder these lower sections if visual flow and validated content warrant it. Do not omit mandatory page destinations or capability discovery. Prioritize clear journeys rather than implementing all sections as equal rows.

## 8. Service taxonomy and exact detail requirements

Keep every currently offered service. Add ATS as a visible first-class capability and dedicated landing page. A proposed structure:

| Group | Service/label | Route |
|---|---|---|
| Repair & maintenance | Electric motor rewinding & repair | /services/motor-rewinding/ |
| Repair & maintenance | Generator repair & maintenance | /services/generator-repair/ |
| Repair & maintenance | Pump & submersible pump services | /services/pump-repair/ |
| Power & control | Electrical panels, motor starters & related repair | /services/electrical-panels/ |
| Power & control | ATS / Automatic Transfer Switch services | /services/ats-panels/ |
| Engineering works | Electrical works & electrician services | /services/electrical-works/ |
| Engineering works | Mechanical works & plant installation | /services/mechanical-works/ |
| Engineering works | Steel works & fabrication | /services/steel-works/ |
| Plant systems | Firefighting pump & plant installation | /services/firefighting-pump-systems/ |
| Plant systems | Industrial HVAC & chillers | /services/industrial-hvac-chillers/ |
| Supply & sourcing | Motor, pump & generator supply | /services/equipment-supply/ |

Keep the supply service route even with Products, but distinguish sourcing/selection/supply service from specific equipment product range. Internally use stable keys and related links, update any approved category validation and admin controls without invalidating old projects.

**ATS** = Automatic Transfer Switch; use a clear "ATS (Automatic Transfer Switch)" label, explain transfer between mains and backup supply at a high level. Make installation, troubleshooting, repair, maintenance and equipment supply subject to actual client-confirmed scope; use "ATS enquiries" if specific scope is unconfirmed. AMF (Automatic Mains Failure), synchronization, HT/LT specific ratings, switchgear/DB/control panel types can be listed only as actually offered and verified. ATS and synchronization are not interchangeable. Do not present unsafe switching/wiring instructions or unverified compliant designs.

Service index: detailed overview, fast navigation to each, readable group organization. Desktop may have editorial category panels with relevant images and compact service links; mobile natural stack. Service detail must provide:
- distinct, useful H1 (include Islamabad/Rawalpindi naturally in title and intro);
- service-specific relevant real equipment photo, introduction of 1–2 short paragraphs;
- symptoms or typical reasons customers contact the business (not generic copy);
- confirmed service scope and boundaries; useful inspection/quotation inputs;
- related products and actual published projects related to the category;
- direct "Request a quote" preselecting this service, "WhatsApp about [service]" and call; visible but not repeated excessively;
- 2–4 genuine FAQs where useful, with concise answers and realistic caveats;
- local service links and return navigation.
- Never imply that every repair is feasible or all brands are serviced. Commercial safety work needs scope, site access, technical qualifications, testing and acceptance requirements reviewed.

Examples of useful customer inputs:
- motors: rating HP/kW, voltage, phase, nameplate photo if available, fault/conditions, application;
- generators: make/model, kVA, symptoms, running hours if known and location;
- pumps: application, pump type, head/flow, pipe details if known, submersible depth and symptoms;
- panels/ATS: type, rating, transfer arrangement, issue, specs/requirements, photos shared through WhatsApp rather than public upload;
- steel/mechanical/plant: dimensions/drawings, materials, BOQ, delivery site and acceptance scope;
- HVAC/fire systems: equipment model, scope, site requirements; avoid definitive safety/engineering compliance assurances.

## 9. Products — new real catalogue distinct from services

Create `/products/` as a genuine equipment enquiry catalogue, not e-commerce, not a re-labeled Services page. No cart, prices, checkout or stock counter unless separately commissioned. Product browse should answer "What do you supply?" and "What information is needed for a quotation?" without claiming instant availability.

Proposed initial product category routes (use a stable central content model and verify offered categories before publishing):
- `/products/electric-motors/`: electric motors, confirmed AC/special motor types only; ask rating, phase, voltage, mounting, application.
- `/products/generators/`: generator supply enquiries; ask kVA, fuel/application, usage and phase; distinguish new/used, warranty and rental only if confirmed.
- `/products/pumps/`: water and submersible pump supply; ask head, flow, application, rating and installation conditions.
- `/products/electrical-panels/`: electrical control/power panels and related starter equipment, subject to specification; ask current/voltage, use, quantity, drawings.
- `/products/ats/`: ATS equipment enquiries, automatic transfer requirement; ask supply arrangement/rating, application and whether control/AMF needs apply if confirmed.
- Firefighting pump systems, HVAC/chiller equipment, spare parts, switchgear and related equipment as catalogue categories **only after confirmed supply offering**, otherwise retain relevant service links.

Each product category detail: clear photo, exact category definition, practical use cases, buying/selection factors, optional confirmed product/specification rows, inquiry-based availability statement, quote button with type and category prefilled, related service + projects. Example wording: "Send the required rating, application and quantity so our team can review the equipment requirement and prepare a quotation." Do not copy competitor model lists or establish fake manufacturer relationships. Don't label generic product photographs as SKU photos. Do not create dozens of SEO-thin product pages or dummy models. For approved specific products, support stable slug, title, model/manufacturer if verified, specification table, approved photo, related service, product type, published status, updated date. Product exact detail pages only if substantive. A simple category page with useful specs is fine for launch.

Products index: strong commercial headline and image, category grid or horizontally arranged catalogue, restrained and readable. If 5–6 categories, no over-engineered filters; show meaningful categories without hiding HTML behind JS. Future product growth can use additive data/content model centrally, managed through existing private editor if practical, or a documented structured file workflow. Prioritize a real working site over building a second ERP. Keep editor simple, safe and use existing publish/draft patterns.

## 10. Simple quote request — functional requirement and lead routing

The client's request for a form is real. Resolve the new requirement with the agency's earlier phone/WhatsApp preference using a **quotation builder that opens WhatsApp with the completed enquiry** as the default. This is not a fake "message sent" form. It collects only what's necessary in the visitor's browser and clearly labels the action "Send request via WhatsApp" or "Continue to WhatsApp"; the user reviews/sends the message in WhatsApp. Do not silently promise submission to the company server. If the owner specifically confirms they want a server-submitted enquiry/CRM/email workflow instead, implement that as a documented separate enhancement with a confirmed recipient, reliable delivery, spam controls, secure storage, privacy handling and a real receipt. Until then no public writable API, database leads or file uploads.

Use `/request-quote/` with a simple mobile-first form, optionally shared compact component on Contact or homepage if appropriate:
- Full name (required).
- Phone/WhatsApp number (optional if WhatsApp sender is sufficient; if required by client, accept ordinary Pakistani local/international formats, use tel input and mobile keyboard; avoid rejecting legitimate numbers).
- Enquiry type / requirement (required: Service, Equipment supply, Project/BOQ, Other).
- Service or product (required select or appropriate "Other"; auto-prefilled from any detail page).
- Location (required simple Islamabad, Rawalpindi, Other; optional area text, not precise personal address).
- Description (required short multiline: problem, rating, quantity or job scope).
- Company/organization (optional, helpful for B2B only).
- No mandatory email, CNIC, budget, account, CAPTCHA for a no-server form, sensitive documents or public file attachment. Suggest photos, nameplate, drawings or BOQ can be shared in WhatsApp after opening the conversation; advise not to send sensitive tender/personal details until necessary. Avoid requiring all fields to make a customer enquire.

Example final composed message (all value strings sanitized/encoded; no personal fields in analytics):
"Assalam-o-Alaikum, I would like to request a quotation from Al Mustafa Electric Traders.
Name: [name]
Company: [if supplied]
Contact: [if supplied]
Enquiry: [type]
Service/product: [selection]
Location: [area]
Requirement: [description]
Please let me know the details needed to prepare a quotation."

Use `https://wa.me/923145240309?text=` with proper encoding and verified WhatsApp configuration centralized. Display inline validation associated with labels, clear missing-field prompts and no misleading fake success. Limit length to practical, sensible text sizes; protect from XSS; no arbitrary recipient redirects. If using a JS-submit handler, preserve visible fallback direct WhatsApp and call links when JS is disabled, and if the WhatsApp app is unavailable permit WhatsApp Web/direct number or copy of message; no blank route. No automatic sending; the customer taps Send themselves. Do not capture or log form values in browser storage, URL parameters, GET links to internal page, analytics, server logs or third-party trackers. Only the filled content passed to WhatsApp with deliberate user action. Explain briefly "This opens WhatsApp with your request. Review and send it to our team." Add privacy note and link. Ensure product/service quote links select the correct type and item via allowlisted non-sensitive query parameters, not a proliferation of indexable duplicates. Verify quote navigation works before "done."

If server-based submission is later explicitly requested: do not give a success toast before delivery/persistence; restrict schema/length, reject abusive requests, enforce CSRF/origin where applicable, rate limit, honeypot/time checks, safe errors, secure admin auth, avoid files, no credential exposure, retry/monitor notifications, define retention/delete workflow and consent/purpose. Keep WhatsApp direct actions as fallback.

## 11. About, clients, projects, contact and source-of-truth

**About** must be a real full page, not a restatement of homepage. Introduce brand and actual Rawalpindi base, service categories, customer contexts, practical approach (discuss scope, assess, quote, execute as agreed), leadership and company profile. Use original leadership portraits of Umair Mehmood (CEO) and Waqas Mehmood (COO), pending client confirmation of title and approved use. Original portraits may have legacy visible brand signage; do not digitally fabricate new backgrounds or new portraits to hide it. Request new originals if needed. Use a restrained sectional layout with strong authentic photography rather than a wall of values or generic mission statements. If legal/trade registration or qualifications are supplied, present only exact verified particulars with approval; otherwise do not invent.

**Clients** mandatory nav and page, without fake proof. Approved actual relationships only, with company name, optional authorized logo, sector, relation to relevant verified project when available, and short exact approved description/testimonial. No generic logo collage, internet-downloaded brands, testimonials from the reference, or confidential counterparties. An editable client record can follow existing project publish/draft approach (name, slug, sector, approved description, authorized logo, related project IDs, permission/evidence flag, visibility; private evidence never public). If none approved, design a useful "Clients and sectors we serve" page addressing residential, commercial, industrial and contractor enquiries, with tailored equipment/work categories, links to appropriate service/product, profile and request form. Be transparent that no named references are shown rather than imply partnerships. Do not promote full client list or index an artificially thin page; determine indexability based on useful actual content, not placeholders. As soon as approval arrives populate actual logos/references. Avoid invented customer names, dates, quotes.

**Projects** website and admin are already functional; preserve them. Genuine photo priority is non-negotiable. Review each old project candidate against signed/client-approved project record, scope, date/location if available, photo provenance and publish permission. Ask the agency for original files. Do not crop unrelated stock photographs and assign them to case studies. No project page should contain stock images representing work or misleading AI image. Watermark/third-party copyright must be respected; avoid sensitive details (security infrastructure, serial numbers, BOQs, identifiable private persons) unless appropriate and authorized. Strip metadata, preserve visually useful quality, use meaningful alt/caption and no unsupported assertion in alt.
- Project list: usable navigation, filters only if there are enough published records; meaningful photo-led entries, project title, sector/scope, location/date if approved. No false client logos.
- Detail: case title; genuine image/gallery; actual problem/requirement; scope performed (not work bid for); equipment details (approved); local site context; factual outcome/acceptance only when supported; related service/product; direct quote and "Discuss similar work" WhatsApp; case-specific metadata and canonical.
- If no approved actual photos or cases are provided, maintain legitimate Projects page with useful honest next step and clear internal handoff status. No fake empty placeholders, stock-photo projects, Vax Tech, Ontario, Food Lab Athens, or testimonials from legacy theme. A client-approved project without publishable photos can be described truthfully, but do not invent photos and flag the need for original media.
- Admin: existing SQLite and images in DATA_DIR; protect against losing data. Add relevant new category keys without breaking existing association. Ensure create/edit, save draft, upload genuine project photos, edit captions/alt, set featured, publish/archive/delete according to existing permissions. Publish only after validation. One published project updates homepage when featured, project index/detail, service associations, company profile HTML and PDF; if PDF fails, rollback rather than inconsistent partial state. Preserve revision, stable public URLs and media. Add structured editable client/products data only as needed, with safe additive migrations and backup/restore, not a broad admin rewrite.

**Contact** includes exact name, verified address from legacy source: Shop #27, Al-Nafees Market, City Sadar Road, Rawalpindi, Pakistan; primary +92 314 524 0309, secondary +92 312 506 4021, provisional WhatsApp +92 314 524 0309. Verify number, WhatsApp accessibility, address/map and service area before production. Legacy site lists al.mustafa.electric1@gmail.com; add only if client confirms current monitored use and explicitly wants email. Hours and social links only verified. No second Islamabad office or nationwide offices unless confirmed. Direction link can use exact verified public business address; no user location queries or map JS loaded by default. Provide short quote path and phone/WhatsApp choices. No "appointment booked" or "we will respond in X minutes" absent service commitment.

Use `src/company.js` as the central identity/NAP/production URL source; do not scatter phone/address/brand literals. Search ALL public templates, titles, meta, structured data, footer, profile, PDF filename/metadata, admin visible identifiers, OG/social images, logo wordmark, PDF cover thumbnail, WhatsApp prefills, privacy, sitemap/redirects and docs for old public branding. Change public "Al Mustafa Engineering" to "Al Mustafa Electric Traders" consistently. The old repository/internal env names need not change. If approved legal name differs, store separate legalName (or null pending proof). Don't show unsupported "formerly known as" or incorporation details.

## 12. Company profile — premium tender-ready capability brochure

Keep accessible from desktop/mobile nav utility, About, homepage, footer, Projects and Contact. `/company-profile/` is permanent canonical web version and `/company-profile.pdf` one-click actual current downloadable PDF. Maintain a shared rendering template with the actual project data (no manually edited static PDF). Replace older brand across every page including file name, footer, logo lockup, PDF metadata, content, share image and cover thumbnail; use `Al-Mustafa-Electric-Traders-Company-Profile.pdf`. Do not modify the stable route.

Design it as a genuine engineering company brochure: A4 portrait, minimum six intentionally designed baseline pages (recommend seven or eight if services and products deserve distinct pages; never fill pages just to raise count). Use editorial, restrained styling, careful typography, real images, calibrated margins, strong cover and clear sections. The screen profile is responsive and queryable; avoid rendering six huge screenshot images and no HTML or forcing desktop A4 dimensions onto mobile. Add a compact accessible contents navigation and persistent download affordance.

Recommended baseline:
1. Cover: AM mark/approved brand, clean "Company profile", relevant industrial image, region, service descriptor, permanent clickable website link.
2. Company overview: identity, where based/served, client types, company scope, genuine leadership where appropriate.
3. Repair & maintenance: motor rewinding, generator repair, pumps and related starters. Suitable equipment illustration and clear service scope.
4. Electrical & power control: panels and ATS explicitly visible, electrical work, mechanical/steel works where applicable; accurate definitions and scope boundaries.
5. Equipment/product range: motors, generators, pumps, panels, ATS and verified range; selection requirements. Include real brand/model only with proof.
6. Engineering works, plant and commercial procurement: mechanical/steel, firefighting pump and HVAC where offered, installation/supply scope, BOQ/specs, inspection/handover/commercial terms to agree. Not a certificate or guarantee.
7. Published project experience appended dynamically: real case pages only, each with scope, location/date/equipment/outcome when confirmed and approved image(s). Long content must naturally paginate without clipping. Add approved client reference pages/section only when there is content. Do not leave a blank "Projects" or "Clients" page or a list of unverified claims.
8. Leadership and contact closing page, exact name, verified two portraits/title, phone/WhatsApp, actual address, permanent full online profile link.

A 6–8 page baseline (without project pages) is appropriate depending on actual content and pagination. Preserve a clean minimum six-page design, not just three print pages stretched. Government procurement: capability description, actual project evidence, legal identity and separate documents when confirmed. Do NOT imply qualification for tenders, registrations, PEC category, ISO, NTN, sales tax, OEM authorization or compliance certification until documentary verification and consent. Mark required verification privately; public statement may simply distinguish profile from tender-specific credential documents. Do not expose confidential registration IDs or client documents unless authorized. Never label as "government approved." 

Print: true text/selectable, embedded local fonts/assets, page numbers, compact revision/date (PKT), safe print margins/background color, useful photographic resolution, compressed JPEG streams, acceptable file size (aim under 5 MB for baseline and manageable with projects). No clipping, overlaps, missing pictures, orphan headings, blank sheets or truncated URLs. Compare all rendered pages at actual size; ensure link annotations function. Verify permanent hyperlink `https://www.almustafaelectric.com/company-profile/` on cover/back, published project references `https://www.almustafaelectric.com/projects/<slug>/`, and only permanent origins inside brochure even while preview runs on tunnel. No preview hostname printed/linked in PDF, no localhost asset links. Keep atomic generation and startup fingerprint invalidation. Ensure preview HTML metadata remains noindex, while links *inside* profile document continue to carry production origin. Regenerate `public/assets/profile-preview.png` from actual new cover and social share image from new identity.

## 13. Local SEO, answer-engine visibility and production migration

SEO is part of information architecture and content, not an overlay of repeated keywords. Start from current docs and test existing pages. Inspect competitor search landscape and current old site's URLs; use up-to-date official search documentation, not myths. No ranking guarantees. Prioritize calls, WhatsApp and quote enquiries as measures of commercial success.

Build clear intent mapping:
- Homepage: electrical and mechanical work, equipment repairs and supply in Islamabad/Rawalpindi, brand.
- Motor service: motor rewinding, electric motor repair, motor repair shop, industrial motor rewinding in Rawalpindi/Islamabad, water motor related variants (link pump when distinct).
- Generator: generator repair, generator mechanic/maintenance, diesel generator servicing in twin cities.
- Pump: water pump repair, water motor repair, submersible pump repair/installation in the twin cities.
- Electrical panel: electrical panel repair, motor starter and panel maintenance, panel works in both cities.
- ATS: ATS panel repair/service, automatic transfer switch, ATS installation enquiries Islamabad/Rawalpindi (scope confirmed).
- Electrical works: electrician/electrical contractor in Islamabad, Rawalpindi, electrical wiring/installation enquiries with confirmed scope.
- Mechanical, steel, firefighting, HVAC/chillers: distinct service-based queries by actual offering; no spam.
- Products: motors supplier, generator supplier, water/submersible pump supplier, ATS panel supplier, electrical panels supply; primary product category + city context.
- City guides: genuinely different useful service coverage/visit and pickup information where verified, local NAP and contact. Do not create a separate cloned page for each service × city or dozens of neighborhood doorway pages. Avoid inventing a city office. If city details aren't known, concise truthful service coverage.
- Project case pages: specific completed project/sector/location where permission; descriptive titles, self-canonicals and service/product cross-links.
- Brand: consistent full brand/wordmark/address/phone across online and PDF.

Example titles (adjust for accurate character/display width, unique descriptions): 
`Motor Rewinding & Repair in Islamabad & Rawalpindi | Al Mustafa Electric Traders`
`Generator Repair & Maintenance in Rawalpindi & Islamabad | Al Mustafa Electric Traders`
`ATS Panel Services in Islamabad & Rawalpindi | Al Mustafa Electric Traders`
`Electric Motor Supply in Islamabad & Rawalpindi | Al Mustafa Electric Traders`
Do not put all services and both city names in every title, paragraph and alt. Longer exact branded suffix may need a shorter title to avoid truncation, but actual identity remains visible.

- Unique title, human-readable meta description, H1, logical H2s/H3s, clean slugs, descriptive anchors, breadcrumbs, meaningful alt, canonical production absolute URLs. Offer concise visible direct answers to common buying questions, technical explanations and clearly labeled scope. No hidden keyword spam, auto-generated AI FAQs or artificial FAQ blocks.
- Server-rendered indexable content, links, responsive assets, canonicalization, sitemap of valid public routes incl new product/service, clients and relevant published projects (exclude admin/quote query variants/private routes/PDF according to current policy; quote page may use noindex, follow if only transactional; make substantive product pages indexable). Only public approved client claims and product records. Handle 404, redirect, noindex correctly. 
- Use truthful JSON-LD (Organization/LocalBusiness with verified name/address/phones/url/areaServed; WebSite, WebPage, BreadcrumbList, Service for actual services, suitable Product for actual specific confirmed products with verified properties only). Do not invent ratings, review count, prices, inventory, Offer, manufacturer, business hours or office coordinates. No Product markup for vague categories if it implies a specific item; use CollectionPage and ItemList where appropriate. FAQ sections can help readers/answer engines but don't promise FAQ rich results, review stars or exact rankings. Match visible content with structured data.
- Open Graph/Twitter social images new brand and actual imagery, correct page links, meaningful share title/summary. Preview share URLs may reflect preview environment, but profile permanent URL requirement is separate.
- Technical AEO/GEO (answer-engine and local geography): precise entity name, explicit services and products, address and area served, verified contact, short contextual answers, product/service relationships, approved project facts, plain natural copy. No fake facts or AI crawler tricks. A lightweight llms.txt only if accurate/useful and maintained; not a ranking mechanism or replacement for normal SEO.
- Performance: responsive srcset/sizes, WebP/AVIF where pipeline supports, specify intrinsic dimensions, prioritize hero, lazy below-fold images, preload only essential font/hero if needed, compressed photos, no unnecessary dependencies, no iframe until deliberate interaction, cache versioned assets. Test slow mobile; target good Core Web Vitals (LCP <=2.5s, INP <=200ms, CLS <=0.1 at field 75th percentile when enough data exists). Local lab scores are diagnostics not live field proof; report measurements and environment, no fabricated performance scores.
- During preview `APP_ENV=preview` remains noindex via meta + headers with empty sitemap. Preview must not compete with production. No changing production DNS/redirects until approval; existing production old site remains live until migration. On launch configure production origin and app env, validate sitemap and robots and remove public noindex only on production; admin, private/download PDF according to existing policy remain appropriately excluded. Preserve legacy URL map, HTTPS and one canonical www origin. Redirect alternate host/scheme once where infrastructure permits. Do not send users from preview to production accidentally except the explicitly permanent brochure links.
- After authorized launch: configure Google Search Console and Bing Webmaster Tools with correct property and submit sitemap (owner verifies via DNS/access); verify Google Business Profile name/address/phone/categories/services/photos/hours if approved, no fake duplicate listing in Islamabad; consistent relevant local citations and social profiles; track conversions and local ranking/query trends over time. No spam backlinks, fake reviews, location stuffing or promises to rank #1. Do not claim GSC/GBP submitted without actual access/verification.
- Analytics optional only if owner enables it; track anonymous events such as quote_open, quote_whatsapp_click, call_click, whatsapp_click, profile_download, service/product/project view paths, never message contents/form values, exact phone of visitors or sensitive data. Don't label clicks as sent/closed leads; measure actual calls/WhatsApp leads with owner follow-up and conversion recording. Maintain privacy notice.

## 14. Reliability, security, accessibility and admin

- Use semantic landmarks, skip link, proper headings and accessible form labels/descriptions/errors, accessible dynamic announcements, keyboard/equivalent controls, touch targets at least 44px where practical, strong visible focus, sufficient contrast and reduced-motion support. One H1 per page. Good text scaling and no horizontal scrolling or obscured focus at mobile widths and 200% zoom.
- Preserve server rendering and graceful JS fallback. Nav controls, menus, form prefills, FAQ, galleries, filters and buttons must be tested with keyboard and touch. No links to "#" that do nothing. Descriptive links and button names.
- Maintain the existing security model: CSP, HTML escaping, approved URL destinations, rate-limited private login, sessions, CSRF, no secrets committed, environment credentials, admin mutation authorization, no public media access to drafts, no unsafe path traversal, upload verification/re-encode/metadata strip, small bounded sizes, controlled alt/caption. Keep admin noindex. Review CSP changes if needed: don't allow arbitrary inline scripts or wildcards to make quote work. No network dependencies in PDF generation. No unnecessary third-party requests.
- Preserve externally mounted data; before any additive schema changes, back up and test against existing persisted DB with published and draft projects. Migrate idempotently; do not alter/destroy project records or the revision path. No seed examples in live DB. Fixtures only isolated test DATA_DIR, never commit real user data or generated PDFs.
- Review private editor UI sufficiently to support simple updates (photos, titles, descriptions, publication, client/product if added); no need for a complex new CRM. Document simple steps for owner: add project, upload media, set related services, publish, view updated profile and PDF. Product/client data should be maintainable without a frontend redesign; if structured file initially used, document safe editing and the follow-up roadmap. 
- Existing photo source register must remain current; update metadata and licenses for additions. No visible photo credit unless the license requires it (then replace with compliant image or display legally required attribution rather than conceal). 
- Deployment: Node app local port, tunnel unchanged; `APP_ENV=preview`, `PUBLIC_SITE_URL=https://ame.economicsystems.cc`, existing `DATA_DIR` intact; production separately `APP_ENV=production`, `PUBLIC_SITE_URL=https://www.almustafaelectric.com`. Keep CHROME_PATH configured and private admin credentials. Restart with existing process manager, not a second competing listener. Confirm preview serves new asset version and noindex. Do not invent credentials, change DNS, or overwrite persistent DB.

## 15. Acceptance and actual visual review (not optional)

Quality is judged by rendered results, not number of new components or lines changed. The agency has already rejected multiple superficially polished builds. You must show real screenshots and fix the problems you see.

**Before starting:** take before screenshots of homepage, service index/detail, about, profile, contact at desktop/mobile if possible. Audit actual page hierarchy and repo facts; list which legitimate client data/assets are missing. Establish a single design system and plan.

**During implementation:** render early with real content. Test at 320, 360, 390, 414, 768, 1024, 1280, 1440 and 1920 (representative subset per route, full responsive automated smoke across all routes). Validate slow mobile and no-JS fallback. At least inspect screenshots at 1440 desktop and 390 mobile of Home, Services, Motor, Generator, Pumps, Panels, ATS, Products index and detail, Projects list/detail (fixture in isolated DB only), Clients, About, Contact, quote page, profile. Desktop dropdowns, mobile expanded nav, sticky calls, prefilled quote form, validation states, long content, sparse content states, admin publish workflow. 
- No horizontal overflow, clipped logos, cut mobile hero subject, illegible text, cramped nav, duplicated CTAs, excessive whitespace/box grids, inconsistent fonts, uneven image quality, fake image captions, overlapping sticky elements. Every visible image is appropriate and loads; no unrelated or human stock photo. Make the design feel premium in real viewing proportions; inspect full-page and above-the-fold. 
- Test phone and WhatsApp actual link targets and query-encoding (don't send a test enquiry to client without permission; assert destination/preview message).
- Quote submission preselect from all service/product/project entry points where appropriate; labels, optional/required logic, no false success, fallback and privacy. Ensure no PII persistence/logging. No fake contact form confirmation.
- Test all seven pages, stable company profile route, 11 service pages and product routes, all local routes, responsive menus, no broken link, correct 404/redirect, no placeholder/non-approved claims. 
- Test projects draft/publish/edit/archive/delete and actual PDF regeneration/revision; publish client/product records if introduced; legacy existing DB migrations, backup and rollback if PDF fails; draft/archived content and media excluded. No demo project in actual public DB.
- PDF: visually inspect every baseline page at 100%, plus realistic long project with multiple genuine-like test fixtures in isolated data. Confirm A4, page count, text/selectability, actual hyperlink annotations, correct permanent production origin on cover/back/project links, correct branding and file name, no duplicate/blank page, no overflow. Thumbnail and OG image updated.
- SEO: verify preview headers and empty sitemap; production mode locally verify unique metadata, HTML content, correct canonicals, OG, JSON-LD, robots, sitemap (new valid routes), no preview links in indexed metadata, published-only entries, noindex private/admin/transaction pages; check no dangling redirects. Run structured data validation where allowed. No claims of top rankings or live Search Console submission without evidence.
- Automated test suite: run `npm test` with configured Chromium. Extend existing tests, not remove them. Update assertions only for intentional new branding/form/product/ATS functionality; preserve existing security, lifecycle, SEO and mobile checks. Add regression tests for client list truthfulness, product categories, quote route/actions, no server writes, permanent links and public brand consistency. Log actual pass/fail summary, not hypothetical. Provide commands and a list of any unexecuted test/blockers.
- Visual self-review: If website still resembles a raw document, repeated three-card SaaS homepage, decade-old WordPress template or generic AI output, *do not ship* merely because tests are green. Compare with inspirations and the existing V7; revise specific design weak points. Preserve successful navigation/CTA and improve site's individuality. Ask for agency review if a critical design/content decision genuinely needs approval but do not block all implementation for missing customer images.

## 16. Client content checklist (request now, continue nonblocked work)

The only real blockers to a fully production-credible Projects/Clients/Products presentation are evidence and rights. Create an internal evidence register separating client-message confirmed facts, legacy website claims, provisional engineering scope and approved publishable facts. Request the following in one organized message through the agency, not via fabricated data:

1. Approved public brand spelling and logo files in high resolution/vector; exact registered legal entity name/suffix and authorization for official numbers where relevant.
2. 10–20 original project/equipment/workshop photos (prefer full resolution; choose people-free for public visuals), grouped by project, with permission to use. For each: title, brief job/scope, relevant service/product, client name if publishable or anonymous sector, city/site area, date/year, model/rating if approved, factual completion/outcome, photo approval and captions. A smaller set of three authentic case studies is much better than 20 invented cases.
3. Genuine client names and authorized logos; confirm whether each can be disclosed, related project, relationship and testimonials only if explicitly approved with exact quote/attribution.
4. Product categories and services offered; especially ATS scope (supply, installation, repair, servicing?), panels/AMF/synchronization/HT/LT if relevant, brands/models/capacities, new/used, inventory/warranty/availability terms only as applicable, authority to use logos; supply vs repair distinction. Confirm mechanical/steel, firefighting and HVAC exact service/supply scope. Existing service breadth retained as accurate enquiry categories.
5. Verify leadership names/titles/portraits and if updated photos, approved originals.
6. Confirm primary phone/WhatsApp business number, secondary phone, office address, map listing, operating hours, service area, monitored email/social (if any). Confirm quote routing method: form opens WhatsApp (default) vs requested server/email/CRM delivery and who receives it.
7. Any authenticated qualifications/registrations, tax/company documents, certifications, authorized dealership letters, completion records or procurement references intended for public business capability use; indicate what is public/private and expiry/scope. Do not publish sensitive documents absent explicit permission.

Where content remains missing, deliver functioning page templates and honest content that does not fabricate proof. Make missing asset items visible ONLY in private handoff, not a "placeholder" website. Do not claim photo/client sections are complete until authentic approved data is supplied.

## 17. Final deliverables and execution standard

Deliver actual code and proof (not a new plan for another agent):
- New coherent public design and navigation across required pages, commercial service/product architecture, ATS, useful quote path, real approved project and client content where available, full responsive behavior.
- Brand converted everywhere; stable existing routes, local SEO, permanent production URLs and preview separation; updated privacy/README/AGENTS and source/evidence registers.
- Professional dynamic company-profile web and PDF; new downloadable file name, real cover/OG image and automatic project publishing, verified production links.
- Content model for maintainability; safe editor updates/migrations; documented operations and asset approvals. All existing valid project records, media, environment and security preserved.
- Screenshots before/after desktop/mobile, representative internal pages, expanded navigation/quote, every PDF page or montage plus PDF actual, test results, release commit/PR and any still-missing evidence. Supply a short prioritized next-step list.
- Commit coherent tested changes to feature branch, review diff and compare main to avoid clobbering; merge safely into main per authorization. Save detailed implementation/handoff log on deepseek, do not modify codex. Check the deployed preview after the owner pulls/restarts if server access is available; report precise version. Do not claim deployment if only merged. No production switch until approved.

**Definition of finished:** a visitor arriving from a search for motor rewinding, pump/generator repair, ATS, electrician or electrical equipment supply in the twin cities immediately recognizes what Al Mustafa does, can find an exact matching service or product, can confirm credibility through genuine company information and approved work, can request a quotation or instantly call/WhatsApp, and can download a professional brochure from the permanent URL. A commercial buyer can use the same site without feeling that it targets only small residential repairs. Every page looks designed, consistent and credible on mobile and desktop. The company owner can add genuine project work without involving a developer, and the profile updates automatically. No misleading claims, stock work posing as real, placeholders, imitation of Damaan, dead buttons, broken SEO or raw template designs. Quality requires human-level visual review, not merely a green test suite.

Now begin by inspecting current code and reference; implement, test, visually review, iterate and report concrete results. Do not return a plan in place of the actual implementation.
