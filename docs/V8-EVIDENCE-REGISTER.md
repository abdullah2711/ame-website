# V8 content, evidence and approval register (private handoff)

This register separates approved/public facts from provisional information and missing client evidence. It is an internal handoff document; nothing listed as missing is published as a claim.

## Implemented in V8

- Public brand: **Al Mustafa Electric Traders** across pages, titles, metadata, JSON-LD, wordmark, footer, admin header, PDF/HTML profile, PDF metadata/filename and generated share images. Legal name, suffix, tax/registration numbers and legal credentials remain omitted until documentary verification.
- Navigation: seven destinations in order — Home, About, Services, Products, Projects, Clients, Contact — with Services/Products dropdowns (keyboard/Escape/outside-click), quote CTA and company profile links. Mobile drawer keeps focus trap/Escape/scroll lock and bottom Call/WhatsApp bar.
- Services: all ten previous service routes preserved plus `/services/ats-panels/` (ATS / Automatic Transfer Switch enquiries), grouped into Repair & maintenance, Power & control, Engineering works & fabrication, and Plant systems & equipment supply.
- Products: `/products/` plus five stable routes (`electric-motors`, `generators`, `pumps`, `electrical-panels`, `ats`) powered by `src/products.js`. Enquiry-based, no invented prices/stock/models/brands. CollectionPage + ItemList on index; WebPage/Breadcrumb on details; no fake specific Product/Offer markup. Each detail links to the preselecting quote builder and related services.
- Clients: `/clients/` honestly describes sectors served and states that no named client list is published yet; references are shared on request where permission exists. No invented client names, logos, testimonials or schema.
- Quotation builder: `/request-quote/` is client-side only. Personal fields have no `name` attributes; one generic hidden `text` field supports the no-JS WhatsApp fallback. JS validates inline, composes an editable message matching the brief, shows a preview, opens the fixed WhatsApp destination only on user action, allows copy/edit, makes no network request and uses no browser storage. CSP permits `form-action 'self' https://wa.me`; no server POST handler or storage exists. Page is `noindex` and excluded from the sitemap.
- Company profile: shared HTML/PDF template now seven A4 baseline pages (cover, overview, repair & maintenance, power/control & engineering works, equipment & product range, plant systems & procurement, leadership & contact), plus published projects appended dynamically. Filename `Al-Mustafa-Electric-Traders-Company-Profile.pdf`; permanent production links only inside PDF; visible cover URL `www.almustafaelectric.com/company-profile/`.
- Assets: `public/assets/profile-preview.png` regenerated from actual PDF cover; `public/assets/og-default.png` regenerated with new brand/headline/equipment photo; favicons regenerated from existing mark. Existing equipment photography licensing record remains in `docs/PHOTOGRAPHY-SOURCES.txt`.

## Provisional facts requiring owner confirmation before production launch

- Primary/secondary phone numbers and WhatsApp registration for +92 314 524 0309 (`src/company.js` marks them provisional).
- Leadership names/titles/portraits (original portraits retain legacy wall branding; no image manipulation).
- Exact legal entity name/suffix, registration/tax numbers and any tender credentials — not currently published.
- Business hours, public email, social profiles — intentionally omitted.
- Price/availability/delivery/warranty terms are quoted per enquiry; no figures are published.
- ATS exact service scope (installation, troubleshooting, repair, maintenance, supply, AMF/synchronisation boundaries) is phrased as enquiry categories pending confirmation.
- All service categories, including firefighting pump systems and industrial HVAC/chillers, are enquiry descriptions pending technical confirmation.

## Missing client evidence (do not fabricate)

1. **Projects:** original project/workshop/equipment photos (10–20 preferred, people-free), with title, scope, service/product link, sector or approved client name, city/area, date/year, approved equipment details/outcome and photo permission. Current Projects page appropriately shows a truthful references-on-request state with no demo records in the public DB.
2. **Clients:** approved company names, authorized logos, relationship description, related verified projects and optional testimonials only with explicit publication permission. Clients page remains sector-based until supplied.
3. **Products:** confirmed supply categories, approved brands/models/specifications, new/used/warranty/availability terms and any manufacturer authorizations. Product pages intentionally ask for rating/application/specification instead of asserting stock or makes.
4. **Brand/legal:** high-resolution/vector logo files if available, exact registered name/suffix, and approval to use the current mark/wordmark.
5. **ATS and technical scope:** confirmation of what is offered versus referred, and any PEC/ISO/other registrations only if evidence is provided and public use is authorized.
6. **Photography replacement:** approved original project/equipment photos should progressively replace licensed category photos; keep provenance and permission records updated in `docs/PHOTOGRAPHY-SOURCES.txt`.

## Verification evidence (local, 20 December 2026)

- `npm test`: 13/13 subtests passed on Node 22.23.5 with Chromium headless shell, isolated temporary SQLite data and random test credentials. Coverage includes V8 brand/navigation/routes, products/ATS/clients, quote builder prefill/validation/no-network/no-storage/no-server-write, responsive overflow across 320–1440 px, mobile drawer focus/scroll behavior, no-JS fallback, PDF 7-page baseline/production links, admin/PDF lifecycle, security and production mode.
- Visual review: desktop 1440 and mobile 390 screenshots for Home, Services, ATS, Products, product detail, Clients, About, Contact, Quote and Company profile; all rendered PDF pages reviewed via `pdftoppm`; fixed during review: mobile hero height gap, double-escaped Clients & sectors link, missing dark background on Products/Clients profile band, PDF procurement-page orphan note (8→7 pages), dropdown focus-out closing the newly opened menu, inline validation blocked by native `required` (`novalidate` added).
- Deployment: preview restart keeps `APP_ENV=preview`, `PUBLIC_SITE_URL=https://ame.economicsystems.cc`, existing `DATA_DIR` and tunnel; production DNS/APP_ENV not switched automatically.
