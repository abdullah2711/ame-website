# AGENTS.md

Guidance for coding agents working in this repository (main branch).

## Project

- Repository: `abdullah2711/ame-website`
- Public site: Al Mustafa Electric Traders — electrical equipment repair, supply & installation in Islamabad & Rawalpindi
- `main`: website implementation, documentation and public content
- `codex`: delivery lead's specification/review notes (read-only; do not merge or edit)
- `deepseek`: implementation commentary, build log and handoff (do not merge into main)

## Stack

- Node.js 22.13+ ESM, Express 5, server-rendered HTML templates in `src/views.js` and `src/admin-views.js`
- SQLite via built-in `node:sqlite` (`src/db.js`), data stored outside the repo in `DATA_DIR`
- `sharp` for image validation/re-encoding, `playwright-core` for real PDF generation (`src/pdf.js`)
- Public assets in `public/` (site.css, minimal nav JS, local Inter Tight headings and Source Sans 3 text, admin and PDF, print.css for PDF, OG image, favicon, licensed equipment photography and leadership portraits)

## Commands

```bash
npm install
npm test
APP_ENV=preview DATA_DIR=/tmp/ame-data ADMIN_PASSWORD='...' npm start
npm run hash-password -- "<strong password>"
```

## Conventions and invariants

- Public identity is **Al Mustafa Electric Traders**; keep brand/NAP/production origin centralized in `src/company.js` (the permanent brochure origin remains `https://www.almustafaelectric.com`). Do not invent legal names, registration/tax numbers, certifications, brands, models, prices, stock, client names/logos, project claims or testimonials.
- Only public form: the browser-side quotation builder at `/request-quote/`. Its fields have no `name` attributes except the generic fallback text; `public/site.js` composes an editable message locally and opens `https://wa.me/923145240309?text=...` only after user action; nothing is submitted to the server, stored, logged or put in browser storage. No other public forms, upload forms, email capture, public write APIs or customer accounts. Keep CSP `form-action 'self' https://wa.me` only to support the generic no-JS fallback; test no external requests on compose.
- Keep business/contact facts in `src/company.js`; service groups/copy/prefills in `src/services.js`; product categories/specs-to-ask in `src/products.js`; project records and uploaded media in SQLite via `/admin/`. All public product pages are enquiry-based and must not emit fake specific `Product`/`Offer`/price/stock markup (index uses `CollectionPage` + `ItemList`).
- Do not commit secrets, `.env`, `data/`, uploaded media, generated PDFs or private evidence.
- Only `published` projects with approved data appear on public pages/profile/PDF; never seed demo projects into the public database. Clients page stays honest (sectors served, references on request) until approved names/logos exist.
- Every published project must appear in `/company-profile/` and `/company-profile.pdf`; profile PDF and HTML share the same revision/date and data. Links and visible permanent URLs inside the brochure always use the production origin from `company.js`, even on preview. PDF filename is `Al-Mustafa-Electric-Traders-Company-Profile.pdf`; baseline is seven A4 pages including the equipment/product spread.
- Preview mode (`APP_ENV=preview`) is noindex via meta + header and has an empty sitemap. Production mode removes noindex from public pages (except `/request-quote/` transactional page, admin, private and PDF) and needs `PUBLIC_SITE_URL=https://www.almustafaelectric.com`; it rejects the preview host. `/request-quote/` stays out of the sitemap. `/rawalpindi/` and `/islamabad/` remain genuinely distinct and must not suggest a second branch.
- Admin (`/admin/`) requires env-configured credentials, server-side sessions, CSRF tokens and auth on every mutation. Images are validated and metadata-stripped before storage. Do not weaken security to make the quote builder work.
- Public presentation uses `public/site.css`: navy/red/white industrial-editorial identity, locally hosted Inter Tight and Source Sans 3, photography-led homepage with seven-item navigation (Home, About, Services, Products, Projects, Clients, Contact), Services/Products dropdowns with keyboard/Escape/outside-click handling, four-group service directory (11 services, ATS first-class), five-category product catalogue, honest Clients and Projects empty states, browser-side quote builder, uncropped mobile hero, sticky bottom Call/WhatsApp actions and original leadership portraits. Avoid raw document layouts, box-grid clutter, decorative badges, fake proof, stock captions over images and repetitive CTA walls. `public/profile.css` and `public/print.css` style the shared online/PDF capability brochure (seven baseline A4 pages: cover, overview, repair & maintenance, power/control & works, equipment & product range, plant systems & procurement, leadership/contact, plus published project pages). Preview thumbnail is rendered from the actual PDF cover; OG image is regenerated from the new identity and equipment photography. Equipment photography is licensed category illustration, not company project evidence; sources/donations are in `docs/PHOTOGRAPHY-SOURCES.txt`, no public credit links or attribution-required images. Verify desktop and mobile renders before changing layout. Never seed fictitious projects, clients, products or credentials.
- Keep README setup/run/test/deployment docs, `docs/LOCAL-SEARCH-AND-LAUNCH.md`, `docs/PHOTOGRAPHY-SOURCES.txt` and `docs/V8-EVIDENCE-REGISTER.md` current when adding routes, assets or client evidence.
