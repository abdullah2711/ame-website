# Al Mustafa Electric Traders — website

Server-rendered website for **Al Mustafa Electric Traders**, an electrical equipment repair, supply and installation business based in Rawalpindi and serving Islamabad and Rawalpindi.

The public site has seven primary destinations — Home, About, Services, Products, Projects, Clients and Contact — plus a prominent quotation builder. Services cover motor rewinding and repair, generator repair and maintenance, water/submersible pumps, electrical panels and starters, ATS (Automatic Transfer Switch) enquiries, electrical works, mechanical works, steel fabrication, firefighting pump systems, industrial HVAC and chillers, and equipment supply. A separate five-category equipment catalogue presents electric motors, generators, pumps, electrical panels and ATS equipment for enquiry-based supply.

The only public form is the **browser-side quotation builder** at `/request-quote/`. It uses progressive fields: name, enquiry type, a conditional service or product selector, location/area and requirement details, with company and phone optional under an expandable disclosure. It composes a WhatsApp message from the visitor's entries in their browser, lets them review a preview and continue to WhatsApp at `https://wa.me/923145240309`; nothing is submitted to our server, stored in a database, written to application logs or kept in browser storage. There is no public write API, upload form, email capture or customer account. All other lead paths use direct `tel:` and `wa.me` links.

## Public presentation status

The approved Concept D design uses a restrained industrial-editorial system in deep blue, brand red, white and cool paper with locally hosted Inter Tight and Source Sans 3. The desktop masthead separates brand/contact details from a persistent dark navigation band. The homepage places the engineering proposition alongside a three-photo equipment composition; the mobile layout uses the full landscape equipment photo. The optional, user-controlled service selector updates the hero image, service details and quotation prefill without autoplay, while the server-rendered homepage and service links remain complete without JavaScript. All seven hero topics fit directly on phone screens with 44px touch targets. Six photo-led service entries include steel fabrication, plus direct links to electrical, mechanical, firefighting pump and HVAC/chiller work; the mobile list puts a compact image alongside readable text. Equipment supply, company introduction, published work or references on request, profile download and direct phone/WhatsApp contact follow in order. One header/navigation breakpoint at 1160px serves desktop dropdowns and a mobile drawer; the mobile contact bar remains persistent. The four-column footer is unchanged in structure. The company profile is a redesigned seven-page A4 capability brochure (cover; company overview and leadership; repair & maintenance; power, control & engineering works; equipment & product range; plant systems & procurement; contact & next steps), plus pages automatically generated for every published project, with the permanent filename `Al-Mustafa-Electric-Traders-Company-Profile.pdf`.

Equipment images remain illustrative licensed photography, **not proof of company facilities or completed work**; sources, licenses, modifications and donation links are recorded privately in `docs/PHOTOGRAPHY-SOURCES.txt`. Client names/logos, project photographs, product brands/models/specifications, legal registration details and confirmed ATS scope are intentionally omitted rather than invented. See `docs/V9-EVIDENCE-REGISTER.md` for the private content-approval register. Replace generic equipment photography and add approved project/client records when supplied, and confirm contact details, the mark, leadership details and service scope before production launch.

See [local search and launch plan](docs/LOCAL-SEARCH-AND-LAUNCH.md) for keyword-to-page targeting, Google Business Profile, safe migration and measurement.

## Stack

- **Node.js 22.13+** (ESM), **Express 5**, server-rendered HTML templates.
- **SQLite** through Node's built-in `node:sqlite` (no native database dependency), stored outside the repository in `DATA_DIR`.
- **sharp** for validating, stripping metadata from, resizing and re-encoding uploaded project photographs to WebP.
- **playwright-core** with a local Chromium/Chrome executable for generating the real, selectable-text company profile PDF.
- One local service, one port (default `127.0.0.1:8899`), static assets and local fonts, no third-party CDNs or client-side framework.

## Setup

```bash
npm install
npm test
```

Requirements: Node 22.13+, npm, and a Chromium/Chrome binary. If no browser is found automatically, set `CHROME_PATH`. The PDF renderer searches `CHROME_PATH`, `~/.cache/ms-playwright/chromium*`, then common `/usr/bin/google-chrome` / `/usr/bin/chromium` paths.

Copy `.env.example` to `.env` and supply values, or set the same variables through your process manager. The app reads environment variables directly; you can load a file with Node's `--env-file`:

```bash
npm run hash-password -- "<a strong password of at least 12 characters>"
# Put the printed scrypt$... value in ADMIN_PASSWORD_HASH in .env
node --env-file=.env --disable-warning=ExperimentalWarning src/server.js
```

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `APP_ENV` | Yes | `preview` (default) or `production`. Controls noindex and sitemap behaviour. |
| `PORT` | No | Local listen port; default `8899`. |
| `HOST` | No | Bind address; default `127.0.0.1` (tunnel/local reverse proxy target). |
| `DATA_DIR` | Recommended | Writable directory **outside the repository** for `ame.sqlite`, `media/` and `company-profile.pdf`. Default `./data`. |
| `PUBLIC_SITE_URL` | Production required | Final public origin (https://www.almustafaelectric.com) used for canonical URLs, sitemap, Open Graph, structured data and sitemap links. Preview defaults to `https://ame.economicsystems.cc`. The brochure always uses the permanent production origin in `src/company.js`, including project links. |
| `ADMIN_USERNAME` | No | Private editor username; default `owner`. |
| `ADMIN_PASSWORD_HASH` | Recommended | `scrypt$...` hash from `npm run hash-password`. Never commit it. |
| `ADMIN_PASSWORD` | Preview only | Convenience fallback for preview/local; refused in production. |
| `CHROME_PATH` | No | Explicit Chromium/Chrome binary path for PDF rendering. |

If no admin credential is configured, the private editor is disabled; public pages still work.

### Start

```bash
# Preview mode
APP_ENV=preview PORT=8899 HOST=127.0.0.1 DATA_DIR=/srv/ame/data \
PUBLIC_SITE_URL=https://ame.economicsystems.cc \
ADMIN_USERNAME=owner ADMIN_PASSWORD_HASH='scrypt$...' \
npm start

# Production mode
APP_ENV=production PORT=8899 HOST=127.0.0.1 DATA_DIR=/srv/ame/data \
PUBLIC_SITE_URL=https://www.almustafaelectric.com \
ADMIN_USERNAME=owner ADMIN_PASSWORD_HASH='scrypt$...' \
npm start
```

Use a process manager such as systemd (example below), not an interactive shell, in real deployments. Do not expose the Node port publicly; terminate HTTPS at Cloudflare or a local reverse proxy and bind to loopback.

## Preview vs production behaviour

| Behaviour | Preview (`APP_ENV=preview`) | Production (`APP_ENV=production`) |
| --- | --- | --- |
| HTML robots meta | `noindex, nofollow` | indexable public pages |
| `X-Robots-Tag` header | `noindex, nofollow` on all responses | `noindex, nofollow` only on `/admin*`, `/api/admin*`, `/healthz`, `/company-profile.pdf` |
| Canonical links | omitted | absolute self-referencing canonical via `PUBLIC_SITE_URL` |
| `sitemap.xml` | empty `<urlset>` | public routes + published project pages only |
| `robots.txt` | allows crawling so noindex is visible; disallows `/admin` | allows public site; disallows `/admin`; lists sitemap |
| JSON-LD | emitted from visible facts | emitted from visible facts |
| Analytics/trackers | none | none (no tracker is bundled) |

Preview and production both hide drafts, archived projects and all private editor routes from public pages, sitemap, profile and PDF.

## Public routes

- `/` — homepage
- `/services/` — service overview and four capability groups
- `/services/motor-rewinding/`
- `/services/generator-repair/`
- `/services/pump-repair/`
- `/services/electrical-panels/`
- `/services/ats-panels/` — ATS (Automatic Transfer Switch) service enquiries
- `/services/electrical-works/`
- `/services/mechanical-works/`
- `/services/steel-works/`
- `/services/firefighting-pump-systems/`
- `/services/industrial-hvac-chillers/`
- `/services/equipment-supply/`
- `/products/` — equipment catalogue (CollectionPage/ItemList; no fake Product offers)
- `/products/electric-motors/`
- `/products/generators/`
- `/products/pumps/`
- `/products/electrical-panels/`
- `/products/ats/`
- `/projects/` — published projects, or a truthful project references view when none are published
- `/projects/<slug>/` — published project detail
- `/clients/` — sectors served and references-on-request; no invented client names or logos
- `/request-quote/` — browser-side quotation builder (transactional, noindex, excluded from sitemap)
- `/about/`
- `/contact-us/`
- `/rawalpindi/` and `/islamabad/` — distinct local service guides
- `/company-profile/` — live evergreen company profile document
- `/company-profile.pdf` — downloadable A4 PDF regenerated from the same data
- `/privacy/`
- `/sitemap.xml`, `/robots.txt`, `/healthz`
- Proper HTTP 404 for unknown paths; trailing-slash redirects for known paths; old project slugs 301 to the current slug.

The private project editor lives at `/admin/` (not linked from the public site, `noindex`, no caching). There is no public registration and no public write API.

## Content and single source of truth

- **Business details, contact/WhatsApp links and production origin:** `src/company.js`
- **Service copy, service groups, FAQs, related services and WhatsApp prefills:** `src/services.js`
- **Equipment product-category catalogue:** `src/products.js`
- **Quotation builder composition/validation (browser only):** `public/site.js`
- **Published projects, draft projects, media metadata, sessions and profile revision:** SQLite in `DATA_DIR/ame.sqlite`
- **Approved project media and generated PDF:** `DATA_DIR/media/` and `DATA_DIR/company-profile.pdf` (never committed)

Fields that are not verified are deliberately omitted: legal entity name, former legal name, registration/licence details, business hours, social links, email address, statistics, reviews/testimonials and project records. Do not add them until the owner approves exact wording and evidence. WhatsApp currently uses the primary public number provisionally; confirm the registered WhatsApp Business number before launch and update `company.whatsapp` in one place.

## Private project editor (`/admin/`)

1. Sign in at `/admin/login` with the configured username/password.
2. **New project** → save a draft (title, summary, scope, service categories, optional approved sector/location/completion date/equipment rows/outcome, featured flag).
3. On the edit page, upload photographs (JPEG/PNG/WebP, up to 8 files per upload, 8 MB each, 24 per project). Each image is signature-validated through sharp, auto-oriented, metadata-stripped (including EXIF/GPS), resized to max 1800 px and stored as WebP with a random filename in `DATA_DIR/media/`.
4. Add required alt text and optional caption/order to each photograph and save. Photographs without alt text are not public.
5. **Preview** opens a noindex draft preview while signed in.
6. **Publish** validates the record, generates a candidate PDF from the projected published set, and only then commits the database change, revision bump and PDF atomically. If PDF generation fails, nothing changes and no stale PDF is presented as current.
7. Editing a published project or its photographs regenerates the profile and PDF in the same way. **Archive** removes a record from the site, profile and PDF (route returns 404; media is no longer publicly served). Permanent deletion is limited to drafts/archived records and requires typing `DELETE`.
8. Publishing/editing a slug keeps a redirect from the old slug.

Admin security: environment-only credentials hashed with scrypt (N=16384, r=8, p=1), constant-time verification, hashed server-side session IDs in SQLite, random CSRF tokens on every state-changing form, `HttpOnly` + `SameSite=Lax` (+ `Secure` over HTTPS) cookie scoped to `/admin`, 8-hour expiry, login rate limiting (5 failures / 15 minutes), upload rate limiting (20 attempts / 15 minutes per IP), server-side authorization on every admin route, strict content-type/security headers, and no default credentials.

Project fields include optional verified-only extras (sector/client label, location label, completion date, execution status, equipment rows, outcome, featured flag). Any field left blank is omitted rather than guessed; in particular, execution status is never shown as “Completed” unless explicitly selected and verified.

For additional protection, the server owner may place Cloudflare Access (or equivalent) in front of `/admin/*`; the application does not depend on that and does not claim it is configured.

## Company profile and PDF

`/company-profile/` and `/company-profile.pdf` are produced from the same published project records and service data. Every published project appears in the live HTML profile and in the regenerated PDF; nothing is opted out. When no projects are published, the project section is omitted entirely — there are no placeholder or demo projects in the public database.

- The PDF is generated locally by Chromium (Playwright) from server-rendered trusted HTML, with any project images inlined from `DATA_DIR/media/` as data URIs. Network requests from the PDF renderer are blocked except the local application origin, and no arbitrary URL is rendered.
- Output is A4 portrait with print styles in `public/print.css`, selectable text, repeat table headers, page footers with page numbers, real revision timestamp and clickable contact links.
- `GET /company-profile.pdf` responds with `application/pdf`, `Content-Disposition: attachment; filename="Al-Mustafa-Electric-Traders-Company-Profile.pdf"`, ETag/304 by profile revision plus a PDF content hash (so a template/CSS deployment cannot leave a stale edge-cached file under the old ETag), `Cache-Control: no-cache`, `CDN-Cache-Control: no-store`, `X-Robots-Tag: noindex, follow` and a `Link` canonical header to the HTML profile.
- The profile revision and updated timestamp in the HTML match the PDF. They change only when published content changes (or initial generation runs).
- A template/content/style/brand/domain/products fingerprint invalidates an existing cached PDF on deployment, regenerates the file and advances the profile revision when appropriate; this prevents an updated HTML profile from diverging from the previous PDF.
- With zero published projects the profile is a seven-page A4 capability brochure (cover; company overview and leadership; repair & maintenance; power, control & engineering works; equipment & product range; plant systems & procurement; contact & next steps). Every published project is inserted as a dedicated record between procurement and contact; approved photos and equipment details appear with the record. Long project records may span pages. All pages are rendered and inspected from real PDF pages; no placeholder project entries are inserted. The template fingerprint includes `src/products.js`, service/product visuals, `public/profile.css`, `public/print.css` and the mark. `profile.css` is loaded only on the company-profile page so other pages avoid unnecessary render-blocking CSS.
- **Failure/recovery:** candidate PDFs are written to a temp path, validated for `%PDF-`, backed up over the prior file and committed with the SQLite transaction. If the render fails, the previous consistent PDF and content remain. On startup, if the PDF is missing while the DB exists, it is regenerated from current published content at the same revision. If initial generation fails, startup fails loudly rather than serving a broken profile.

## Data, backup and restore

`DATA_DIR` contains:

- `ame.sqlite` (plus WAL/SHM files while running) — projects, media metadata, slug history, profile revision, admin sessions
- `media/<32-hex>.webp` — approved uploads (public only when on a published project with alt text)
- `company-profile.pdf` — generated artifact

Backup and restore (run as the service user, ideally with the service stopped or using SQLite's online backup):

```bash
# Backup (service stopped for a simple consistent copy)
systemctl stop ame-website
cp -a /srv/ame/data /srv/ame/backups/data-$(date +%Y%m%d-%H%M%S)
systemctl start ame-website

# Restore
systemctl stop ame-website
rm -rf /srv/ame/data
cp -a /srv/ame/backups/data-YYYYMMDD-HHMMSS /srv/ame/data
systemctl start ame-website
curl -fsS http://127.0.0.1:8899/healthz
```

On startup the PDF is regenerated if missing, and sessions survive restarts in SQLite. Uploaded originals are not retained; keep your own archive of source photographs outside the website data directory if needed.

## systemd example

```ini
[Unit]
Description=Al Mustafa Electric Traders website
After=network.target

[Service]
Type=simple
User=ame
Group=ame
WorkingDirectory=/srv/ame/app
EnvironmentFile=/srv/ame/ame.env
ExecStart=/usr/bin/node --disable-warning=ExperimentalWarning src/server.js
Restart=on-failure
RestartSec=3
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ReadWritePaths=/srv/ame/data
ProtectHome=true

[Install]
WantedBy=multi-user.target
```

Example `/srv/ame/ame.env` (keep permissions `600`; replace placeholders):

```dotenv
APP_ENV=preview
PORT=8899
HOST=127.0.0.1
DATA_DIR=/srv/ame/data
PUBLIC_SITE_URL=https://ame.economicsystems.cc
ADMIN_USERNAME=owner
ADMIN_PASSWORD_HASH=scrypt$16384$8$1$<salt>$<hash>
```

Route the existing tunnel hostname to `http://127.0.0.1:8899` in the owner's tunnel configuration. Do not change production DNS, existing sites or unrelated services without owner approval.

**Proxy-injected scripts:** the Content-Security-Policy only allows scripts from this site (plus per-page JSON-LD hashes). If Cloudflare Web Analytics/beacon auto-injection is enabled on the zone, the edge may inject `static.cloudflareinsights.com/beacon.min.js` into HTML; the CSP blocks it, so it does not execute or track visitors, but browsers may log a blocked-script notice. Disable edge auto-injection in the Cloudflare zone if you want a clean console. Do not loosen the CSP or enable analytics without updating the privacy notice and obtaining owner approval.

## Tests

```bash
npm test
```

`tests/acceptance.test.js` runs an isolated server with a temporary data directory and randomly generated temporary test credentials (not committed). It currently contains 14 subtests and verifies:

- all public routes (including 11 services, five product pages, Clients, quote builder and both city guides) return 200 with expected titles/headings, proper 404, trailing-slash redirects, sitemap/robots behaviour
- preview noindex meta + `X-Robots-Tag`, PDF MIME/disposition/`%PDF`/text extraction/ETag; production sitemap includes products/clients/ATS and excludes the transactional quote page
- no forms/inputs/textareas on any public page except the single `/request-quote/` browser-side builder; no public writable API or email capture anywhere; correct `tel:` / `wa.me` links with encoded text
- quotation builder: safe service/product prefill, inline validation, local preview, fixed WhatsApp destination, edit flow, no network request on compose, no `localStorage`/`sessionStorage`, no server write, no-JS direct-link fallback and CSP form-action allowance
- V9 brand consistency (no old public brand), seven-item navigation order, four service groups, ATS service, five product categories with no fake Product/Offer/price/stock markup or decorative numbering, honest Clients page without unapproved names/logos/testimonials
- responsive header regression at 320–1920px (shared 1160px breakpoint, no logo/nav/action overlap, drawer below header, focus/Escape, dropdown within viewport) and product-catalogue layout regression (normal-flow cards, no absolute badges or 01–05 numbering, categories visible on first mobile viewport)
- JSON-LD parses and reflects visible facts; CSP includes JSON-LD hashes; mobile drawer focus trap/scroll lock/accordion and no-JS fallback
- unauthenticated admin access, login rate limiting, CSRF rejection, session cookie flags, logout
- isolated test fixture lifecycle: draft not public → preview only when signed in → publish appears on list, detail, service page, service listing, profile HTML and PDF text → edit updates all representations → archive removes from all and 404s → session persistence across restart → backup/restore
- image upload validation (valid WebP re-encode, EXIF stripping, rejects disguised/SVG/text files), no public serving of draft/blank-alt media
- PDF failure handling (invalid `CHROME_PATH` leaves data unchanged) and path traversal rejection
- no project records in the fresh public database

The acceptance tests verify the project publication and profile PDF lifecycle using private test fixtures. Do not serve them to customers.

## Production launch checklist (owner approval required)

- [ ] Confirm legal entity/name, brand logo approval, exact address/map pin, phone numbers, WhatsApp Business number, email usage, hours and social links; update `src/company.js`.
- [ ] Owner/technical reviewer confirms service scope and technical wording, especially ATS (supply/installation/repair/maintenance/AMF/synchronisation boundaries), firefighting pump systems and industrial HVAC/chillers, plus the five product supply categories and any approved brands/models/specifications.
- [ ] Confirm the quotation builder is the desired lead route and that +92 314 524 0309 is registered for WhatsApp Business; test prefill/preview/send from a real phone without sending test leads to customers.
- [ ] Obtain written permission for any named clients/logos/references; until then keep the Clients page sector-based and references-on-request.
- [ ] Obtain written permission and provenance for project records and photographs; enter through `/admin/` and publish only approved work. Replace licensed category imagery with approved original photography where available.
- [ ] Review privacy notice and obtain owner sign-off.
- [ ] Retain www.almustafaelectric.com as the canonical production hostname; set `APP_ENV=production` and `PUBLIC_SITE_URL`; verify canonical/sitemap/robots/indexability, HTTPS, admin protection, 404s and old-site redirect map.
- [ ] Back up old site and current `DATA_DIR`; confirm rollback path before DNS changes.
- [ ] Verify phone/WhatsApp links on desktop and mobile without sending messages to customers.
- [ ] Configure backup automation and test restore privately.

Not included by design: server-side form submission/leads API, e-commerce/cart/pricing/stock, live chat, booking, blog/CMS, analytics trackers, third-party uploads, fake reviews/projects/clients/stats, certifications or legal claims.
