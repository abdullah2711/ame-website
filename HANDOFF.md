# HANDOFF — Al Mustafa Engineering website

> **LATEST STATUS (21 Dec 2026 — V9 full redesign deployed to preview):** `main` = **`ab126ae`** (“Redesign V9 website and company profile for Al Mustafa Electric Traders”), deployed to https://ame.economicsystems.cc in preview/noindex mode with existing `DATA_DIR`, env, admin and tunnel preserved. V9 replaces V8's visual language with a coherent editorial industrial system, redesigned desktop/mobile/tablet header at one 1160px breakpoint, compact homepage (~5,160px at 390 vs ~9,280px V8), lead+list priority services, flat five-category catalogue with no numbered badges, four-column footer, simplified progressive quote builder, redesigned seven-page A4 brochure/PDF (revision **15**, ETag `"profile-15-c49e72c8d302"`, 2,686,630 bytes), refreshed OG/profile-preview assets and 14/14 passing acceptance tests including new header/product-layout regressions. Production remains **not** switched; client evidence/approvals in §24 and `docs/V9-EVIDENCE-REGISTER.md` remain open. Full details in Milestone 17 of `BUILD-LOG.md`; earlier notes are historical.
>

> **LATEST STATUS (20 Dec 2026 — V8 master brief complete, preview updated):** `main` = **`46964cc`** (“Rebrand and expand V8 site: Al Mustafa Electric Traders”), deployed to https://ame.economicsystems.cc in **`APP_ENV=preview` / noindex** with existing `DATA_DIR`/env/tunnel preserved. V8 adds the new public brand across site/PDF/social assets, seven-item navigation with Services/Products dropdowns and mobile expandable accordions, ATS first-class service (11 total), five-category enquiry-only Products catalogue, honest Clients page, browser-side WhatsApp quotation builder at `/request-quote/` (no server submission/storage/logging), 7-page A4 baseline company profile/PDF, regenerated OG/PDF preview/favicons, updated docs and 13/13 passing acceptance tests. Live preview internal profile revision advanced 13 → **14**, zero public projects; PDF 7 pages / 2,124,090 bytes / ETag `"profile-14-60ed312f9762"`. Production is **not** switched; owner confirmations/evidence listed in §23 and `docs/V8-EVIDENCE-REGISTER.md` remain required. Full implementation details in Milestone 16 of `BUILD-LOG.md`. Earlier status notes below are historical record.


> **CURRENT STATUS (updated after codex-redesign merge, 19 Dec 2026):** `main` is now **`c3e0994`** (Codex PR #1 merged: licensed illustrative equipment photography, existing AM mark, credits page, template-key PDF cache regeneration; 12/12 tests pass on branch before merge). This is deployed to the noindex preview; **production mode/DNS is still NOT enabled** — see Milestone 4 in BUILD-LOG.md and §11. Earlier c528fde interim notes follow.
>
> **Prior status (Review 01 remediation):** Presentation was rejected in `codex` commit `308a069`; a structural redesign/copy/profile corrective pass is complete on `main` at **`c528fde`** (parent `36da779`). The preview is rebuilt live at https://ame.economicsystems.cc with zero public projects, a one-page A4 zero-project profile PDF and fresh ETag. The functional/security foundation and earlier implementation notes below remain valid except where visual/copy details were superseded by the corrective pass. **The site is still NOT client-ready/approved: authentic approved AME logo/photography and verified project records are missing and remain a release gate.** Interim hero is deliberately sparse typographic with three capability links (no stock/AI/fake photos). Actual live desktop/mobile screenshots + rasterized PDF were captured privately outside the repo (`ame-evidence/review-2026-12-19-redesign/`, manifest included) and reviewed; tests pass 11/11; production-like Lighthouse mobile+desktop home/service/profile all 100 across four categories. See Milestone 3 in `BUILD-LOG.md` and the asset request / stop-ship gates below.


**Status:** P0 preview website is built, tested and live on the authorized preview hostname. Production launch is **not** performed and remains gated on owner verification/approval. No demo projects or fixtures exist in the public preview database.

- **Production/preview source branch:** `main` at `36da77937900ef2ff2161371a7718b604fe6a97c` (implementation `dd0fdfb`, docs `36da779`).
- **Specification branch:** `codex` at `8bc2ba7` — read-only, not modified or merged.
- **This commentary branch:** `deepseek`, based on `57b7ee4` (existing repository history) and containing only `BUILD-LOG.md` and `HANDOFF.md`. Not merged into `main`.
- **Preview URL:** https://ame.economicsystems.cc (owner-authorized tunnel to the local app at loopback port 8899).
- **Preview admin:** https://ame.economicsystems.cc/admin/ — credentials were generated for preview and delivered privately to the owner outside the repository; change them before production.

---

## 1. Architecture and why

- **Runtime:** Node.js 22.13+ ESM, Express 5. Single local HTTP service, no build step.
- **Rendering:** Server-rendered HTML templates (`src/views.js`, `src/admin-views.js`). No client framework or JS-only shell. Minimal public JS (`public/site.js`, 2.2 KB) only for the accessible mobile navigation.
- **Persistence:** SQLite via Node's built-in `node:sqlite` (`src/db.js`) at `$DATA_DIR/ame.sqlite`; uploaded approved media at `$DATA_DIR/media/`; generated PDF at `$DATA_DIR/company-profile.pdf`. Everything writable lives outside the repository.
- **Content sources:** Business/contact data in `src/company.js`; seven services, FAQs, prefills and related-service links in `src/services.js`; projects and media metadata in SQLite via the private editor.
- **Images:** `sharp` validates raster format and dimensions, auto-orients, removes EXIF/GPS, resizes to max 1800 px and re-encodes to WebP with a random 32-hex filename.
- **PDF:** `playwright-core` launches local Chromium/Chrome (`CHROME_PATH`, `~/.cache/ms-playwright`, or system path) against trusted locally generated HTML with inlined published images; external requests are aborted. `%PDF-` validation, ETag/304, `Content-Disposition` attachment and canonical `Link` header are implemented.
- **Styling/font:** `public/styles.css`, `public/admin.css`, `public/print.css`; self-hosted Source Sans 3 variable WOFF2 (SIL OFL, license included in `public/fonts/`). No external CDN/font/tracker requests.
- **Rationale:** meets the server-rendered/crawlable, SQLite/filesystem, private editor, evergreen profile + real PDF and low-operations gates with one process and no third-party lead platform. Codex allowed a simpler single-service alternative to Astro/Next when all acceptance gates are met.

## 2. Routes

Public (all server-rendered, crawlable HTML, no customer forms/inputs/textareas/email capture):

- `/`, `/services/`
- `/services/motor-rewinding/`, `/services/generator-repair/`, `/services/pump-repair/`, `/services/electrical-panels/`, `/services/firefighting-pump-systems/`, `/services/industrial-hvac-chillers/`, `/services/equipment-supply/`
- `/projects/` and `/projects/<slug>/` (published only; old slugs 301 to current published slug; drafts/archived return 404)
- `/about/`, `/contact-us/`, `/privacy/`
- `/company-profile/` (live evergreen document), `/company-profile.pdf` (real generated PDF)
- `/sitemap.xml`, `/robots.txt`, `/healthz` (`{"ok":true}`, no-store, no version/secret leakage)
- Proper HTTP 404 page; known paths without trailing slash 301 to trailing-slash canonical. `/contact` 301 → `/contact-us/`.

Private: `/admin/`, `/admin/login`, `/admin/projects/new`, `/admin/projects/:id/edit`, `/admin/projects/:id/preview`, media/upload/publish/archive/delete actions. All admin responses `no-store`, `noindex`, not in sitemap, not linked publicly. No public registration, no public write API, no customer lead database.

## 3. Commands and environment

```bash
npm install
npm run hash-password -- "<strong password at least 12 chars>"   # prints scrypt hash
npm test                                                         # full acceptance suite
APP_ENV=preview PORT=8899 HOST=127.0.0.1 DATA_DIR=/srv/ame/data \
  PUBLIC_SITE_URL=https://ame.economicsystems.cc \
  ADMIN_USERNAME=owner ADMIN_PASSWORD_HASH='scrypt$...' npm start
# or: node --env-file=.env --disable-warning=ExperimentalWarning src/server.js

APP_ENV=production PORT=8899 HOST=127.0.0.1 DATA_DIR=/srv/ame/data \
  PUBLIC_SITE_URL=https://final-host.example \
  ADMIN_USERNAME=owner ADMIN_PASSWORD_HASH='scrypt$...' npm start
```

Environment variable **names only** (values are secret / host-specific; see `.env.example` in `main`):

- `APP_ENV` (`preview` | `production`)
- `PORT` (default 8899), `HOST` (default `127.0.0.1`)
- `DATA_DIR` (writable, outside repo)
- `PUBLIC_SITE_URL` (production required https final origin; preview defaults to `https://ame.economicsystems.cc`)
- `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` (scrypt hash; `ADMIN_PASSWORD` preview-only fallback refused in production)
- `CHROME_PATH` (optional explicit Chromium/Chrome binary)

Production/systemd setup, env file example, backup/restore commands and launch checklist are in `README.md` on `main`. Preview is currently run by a detached Node process using an environment file kept private outside the repository; systemd unit has not been installed (no root access).

## 4. Editing and publishing workflow (implemented)

1. Sign in at `/admin/login` with configured env credentials.
2. **New project** → required title, summary, scope and at least one service category; optional approved sector/client label, location label, completion date (`YYYY`, `YYYY-MM`, `YYYY-MM-DD`), execution status (`Not stated` / `Completed` / `Ongoing` — only shown when explicitly chosen and verified), equipment rows (`Label: value` per line), outcome, featured flag. Saves as a draft.
3. Edit page: upload up to 8 photographs per request (8 MB each, 24 per project; JPEG/PNG/WebP only). Each photo is validated/re-encoded to WebP, metadata stripped, random filename, stored in `DATA_DIR/media/`. Add required alt text and optional caption/order per photo and save.
4. **Preview** opens an authenticated noindex preview (`/admin/projects/:id/preview`); draft media only served under `/admin/media/<file>` with auth.
5. **Publish** validates required fields and alt text, generates candidate PDF from the projected published set, backs up prior PDF, then atomically commits the DB change, increments `profile_revision`, updates `profile_updated_at`, and swaps the PDF. If generation fails, nothing changes (observed in tests with a missing browser path).
6. Editing a **published** project (including slug) or its photo alt/caption/order regenerates the PDF and updates all public representations; old slug redirects 301. Featured projects appear in homepage project section (up to 3), otherwise latest 3; every published project appears on `/projects/`, its own page, matching service page(s), relevant home project section, the company profile and the PDF.
7. **Archive** removes it from all public representations and PDF; public media URL stops serving it; route 404s. **Permanent deletion** is available only for draft/archived records and requires typing `DELETE`.
8. Every published record appears in the company profile and PDF — there is no opt-out. With zero published records, the profile omits the project section and `/projects/` shows capabilities and contact paths (current preview state).

Security controls: scrypt (`N=16384,r=8,p=1`, constant-time compare), session ID hash stored in SQLite, 8-hour expiry, logout, CSRF token on every state-changing admin form (including multipart upload), login rate limit 5 failures/15 min/IP, upload rate limit 20 attempts/15 min/IP, server-side auth on every mutation/admin media route, cookie `HttpOnly`+`SameSite=Lax`+`Secure` over HTTPS and scoped to `/admin`, input length/type validation, parameterized SQLite, escaped HTML output, CSP/security headers, no logs of tokens/payloads/credentials, no secrets in repo. Rate-limit counters are in-memory (reset on restart); sessions persist in SQLite.

## 5. Company profile, PDF and recovery

- Shared renderer `profileDocument` in `src/views.js`; web view at `/company-profile/`, PDF generated by `src/pdf.js`. Section order: cover, company overview, service capabilities table, published project experience (omitted when none), discussion/contact, revision in footer. A4 portrait, margins 15–18 mm, white background, graphite text, selectable text, clickable links, page-number footer, revision/date derived from DB.
- Current preview profile: revision 1, 19 December 2026, 2 pages, ~39 KB, zero published projects; HTML and PDF revision match. Fixture test with one published project produced a 3-page PDF at revision 2 and was removed from all representations after archive.
- **PDF failure:** candidate PDF generated to temp file; only after `%PDF-` validation and backup is it swapped in and the DB transaction committed. On failure/no browser, previous consistent PDF and DB state remain and admin gets an error/rollback message. Initial startup fails loudly if no PDF can be generated. If the PDF is missing on restart while DB exists, it is regenerated at the persisted revision.
- **Recovery:** restore `DATA_DIR` backup (SQLite + media + PDF) as documented in `README.md`; startup health check `/healthz`. Backups are manual/copy-based and tested; no automated off-host backup job is installed.
- **Hostname caveat:** PDF/profile links use `PUBLIC_SITE_URL`. Preview files therefore print `https://ame.economicsystems.cc/company-profile/`. Before generating production tender PDFs, set `PUBLIC_SITE_URL` to the approved final host and allow initial/regenerated PDF to build; do not distribute preview-branded files as final production tender documents.

## 6. SEO / preview / production state

- **Preview (current):** HTML `meta robots noindex, nofollow`, response header `X-Robots-Tag: noindex, nofollow`, no canonical, empty `sitemap.xml`, `robots.txt` allows crawling so noindex is visible and disallows `/admin`/`/api/admin` without sitemap link, admin `no-store`. PDF `X-Robots-Tag: noindex, follow` + `Link: <https://ame.economicsystems.cc/company-profile/>; rel="canonical"`. No analytics/trackers.
- **Production (`APP_ENV=production`):** public pages indexable with self-referencing absolute canonicals from `PUBLIC_SITE_URL`; `sitemap.xml` lists public routes + published projects only; `robots.txt` lists sitemap; admin/health/PDF remain noindex; PDF canonical `Link` points to production HTML profile; JSON-LD `@id` and URLs use production origin; tests confirm no preview host leaks into production metadata/sitemap/PDF.
- **Structured data:** `LocalBusiness` on home/contact (name, URL, description, telephones, Rawalpindi postal address, service area Rawalpindi/Islamabad, image; no legalName/hours/ratings/reviews), `Service` + `BreadcrumbList` on service pages, `WebPage`/`BreadcrumbList` on project pages, `AboutPage` on profile. JSON-LD parsed in tests and CSP-hashed. External schema/Rich Results validation and Search Console inspection were not available in this environment.
- **Social metadata:** title/description/url/type/site_name/OG image 1200×630 (`public/assets/og-default.png`, self-hosted), Twitter large-image card; OG image contains no hostname. Preview card debuggers not run.
- **Old-site migration:** not executed. Existing useful paths `/`, `/services/`, `/projects/`, `/about/`, `/contact-us/` preserved; content intentionally replaced (no template/Lorem/foreign projects/stats/testimonials). Old-site URL inventory/301 map for any additional indexed URLs, Search Console change of address and production hostname decision remain launch tasks for the owner/lead.

## 7. Verification evidence (observed 19 Dec 2026, Asia/Karachi)

- **`npm test`** (final code): PASS, 11 tests / 11 pass / 0 fail, ~9.2 s. Covered: no forms/inputs/emails/fixture data in public HTML; all public routes 200 + one H1; preview noindex meta/header; canonical absent in preview; robots/sitemap/404/redirects/health/assets; CSP JSON-LD hashes; structured data parses; initial PDF `%PDF-`, MIME/disposition/ETag/304/Link/A4 2 pages/selectable text/size; Playwright 9 routes × 7 widths (320–1440) no overflow, one visible H1; desktop hero CTA in first screen; mobile bar ≥44 px and body padding; mobile nav open/focus trap/Shift+Tab/Tab/Escape/scroll lock/link close; no-js reading/contact; no external requests/console errors local; admin auth redirect/401/403, cookie flags, CSRF, bad login, logout invalidation, API protection; isolated fixture draft hidden → disguise SVG rejected → EXIF stripped WebP random name → blank-alt blocked from public/publish → publish updates list/detail/service/home/profile/PDF revision 2 → slug/title edit 301 old slug + revision 3 + all representations → photo caption edit revision 4 → invalid Chrome path leaves status/title/revision/PDF bytes unchanged → backup/wipe/restore + restart persistence + session persistence → archive removes all representations/revision 5/public media 404 → delete confirmation required/removes DB/media; login/upload rate limit 429; production-mode canonical/sitemap/robots/no-preview-host/PDF links; config validation; startup PDF failure.
- **Preview external checks:** IPv4 HTTPS 200 for all listed routes (including PDF and admin login); preview headers confirmed; external Playwright rendered desktop/mobile pages, logged into admin dashboard (confirmed “No projects yet”), logged out, no fixture content in public site/profile/PDF. Browser console on the proxied hostname showed only CSP-blocked Cloudflare beacon notices (see caveat below), not site JavaScript errors.
- **Lighthouse 13.9 (production-mode local build, temporary DB):** home/service/profile mobile and desktop after link-text fix = Performance 100, Accessibility 100, Best Practices 100, SEO 100. Lab LCP 1.1 s mobile / 0.3 s desktop; CLS 0; TBT 0 ms. Preview is intentionally noindex so preview SEO score will be lower; field data not available.
- **Transfer:** `site.js` 2.2 KB raw / 0.8 KB gzip; `styles.css` 40.3 KB raw / 7.2 KB gzip; font 28.9 KB woff2; home HTML 29.6 KB raw / 4.9 KB gzip; no external requests.
- **Manual visual QA:** Playwright screenshots desktop 1440/mobile 390 for home, services, service detail, projects, about, contact, profile, admin login/dashboard/edit; PDF pages rendered to PNG and read. Screenshots are kept privately outside the repository (not committed). Final preview screenshot set is available to the owner in the private handoff location provided in chat.
- **Not measured/available:** real-device testing, field Core Web Vitals, search ranking/traffic/lead conversion, external OG/SERP debuggers, Rich Results/schema validator, Google Business Profile/Search Console, IPv6 verification (local IPv6 path failed; IPv4 verified), production server deployment.

## 8. Caveats and unresolved items

### Cloudflare edge injection
On the proxied preview hostname Cloudflare injects `static.cloudflareinsights.com/beacon.min.js` (Web Analytics auto-injection). The CSP (`script-src 'self'` + JSON-LD hashes) blocks it, so it does not execute/track, but browsers log a blocked-script notice. Zone settings were not changed. Owner option: disable Cloudflare Web Analytics auto-injection for a clean console, or explicitly approve analytics and update the privacy notice/consent/CSP. No third-party tracker is bundled by the app.

### Preview is public-but-noindex, not authenticated
The preview is reachable by anyone with the URL and is protected only by noindex/robots directives, not a login gate. If the owner wants link-private review, put Cloudflare Access (or equivalent) in front of the preview hostname, excluding/exempting nothing needed for review. `/admin/*` is app-authenticated; Cloudflare Access in front of `/admin/*` is optional extra hardening and is not configured. Preview admin password is temporary—rotate before production and never commit credentials.

### Required owner confirmations before production (public facts)
1. **Brand/legal:** approve exact public brand “Al Mustafa Engineering”; confirm whether it is a trading name or registered rename; exact registered entity for legalName/footer/profile if to be shown; whether/how prior electric-brand name is referenced (currently omitted). Logo is an intentional typographic wordmark; provide approved vector/mark + permission if desired.
2. **Contact/WhatsApp:** verify both public phone numbers (`+92 314 524 0309`, `+92 312 506 4021`), confirm which number is registered for WhatsApp Business and accepts leads; confirm exact address, customer-facing status and verified map pin/GBP link (directions currently use a Google Maps search by public address; update to verified place link). Confirm whether corporate email `al.mustafa.electric1@gmail.com` may appear (currently omitted) and business hours (currently omitted).
3. **Services/technical review:** owner/technical reviewer confirm scope and wording for all seven services, especially firefighting pump systems (installation/maintenance boundaries, life-safety approvals/testing per project) and industrial HVAC/chillers (actual chiller/HVAC capability, refrigeration/commissioning scope); confirm terms “anchor/armature”, starter/panel types, and whether any work is subcontracted/limited. No capacities, turnaround, warranty, hours, 24/7, stock, dealership, certifications or compliance claims are published.
4. **Projects/photos:** provide verified real completed work records with approved title, actual scope, location label, date, optional sector/client name (consent required), equipment details, outcome only if evidenced, execution status if verified, and original photos with rights/consent, alt context and redactions. Current public DB has none (by design). Add via `/admin/`; publish only after approval. Photos are only public when project is published and alt text is saved.
5. **Leadership/registrations/credentials:** provide only approved, verified public fields (leadership names/roles/photos, incorporation/tax, PEC or other licences with scope/validity, vendor registrations, safety/testing credentials). None are published. Profile is supplementary capability information, not vendor prequalification or tender compliance evidence. Keep supporting documents private outside repo/site.
6. **Testimonials/statistics:** none published; old-site claims (15+ years, 1,000+ motors/pumps, 300+ generators, 1,000+ clients, 48–72h turnaround, template staff/projects/logos) intentionally excluded. Add only with evidence/consent and owner approval.
7. **Privacy notice:** owner review/sign-off (accurately states no customer forms, WhatsApp separate service, basic server logs, no marketing cookies/analytics bundled, admin session cookie only). Update if analytics or edge features are later approved.
8. **Production launch/SEO:** confirm final hostname (recommend existing domain initially unless approved move); back up old site; prepare old URL inventory/301 map for any extra real indexed URLs; set `APP_ENV=production` and `PUBLIC_SITE_URL`; verify indexability/canonicals/sitemap/robots/HTTPS; ensure PDF uses final host not preview host; update Search Console/GBP/social channels when verified; install systemd (or similar) + backup automation; rotate admin credential/hash; decide Cloudflare Access for admin; review preview and approve copy/assets before launch.

### Scope boundaries / not implemented
- No customer enquiry forms, quote forms, upload forms, email capture, chat widgets, lead DB/API, e-commerce, booking, blog/CMS, analytics/tracking scripts, cookie banner, fake reviews/projects/stats/certifications.
- No automated off-host backup timer, no systemd installation, no Cloudflare Access configuration, no DNS/production site changes, no old-site redirect edits, no Search Console/GBP/social setup, no ad campaigns.
- P1 items remain: real project photography, confirmed legal/registration details, verified social links, GBP/analytics and final-domain migration/indexing. Working preview did not wait on these.

## 9. Final summary to delivery lead

- **Completed and tested:** original server-rendered Al Mustafa Engineering website with seven real service pages, contact/WhatsApp-only conversion paths (no forms), honest zero-project capabilities state, evergreen HTML company profile + actual regenerated PDF, private project editor with draft/preview/publish/edit/archive/delete, image validation/EXIF stripping, synchronized updates, preview/production SEO modes, security hardening, backup/restore and full acceptance suite (11/11 pass).
- **Preview status:** live at https://ame.economicsystems.cc over authorized tunnel, preview noindex verified, zero projects in public DB, admin login/dashboard verified, PDF revision 1 matches profile. Preview admin credentials handed over privately.
- **Outstanding owner decisions:** all verification items in §8 (legal/brand, contact/WhatsApp/address/map, service scope technical review, project records/photos, credentials/registrations, privacy sign-off, final hostname and production launch/Cloudflare build settings). Production is not live and should not be claimed as such.
- **Recommended next action:** owner reviews https://ame.economicsystems.cc and the private screenshots/PDF; confirms contact/brand/service facts and supplies first verified project records/photos; then schedule production cutover using `README.md` checklist.


---

## 10. Correction pass addendum (Review 01 — current)

### Completed corrective work (main `c528fde`)

- Public templates/CSS/services rewritten: removed hero service directory/board, duplicated navigation/service lists, planning/implementation narration, dummy profile cover, repeated sidebars/contact blocks and heavy CTA duplication. New white editorial layout, single navigation bar with phone + WhatsApp, compact footer, 3-link interim typographic hero, concise service overview/detail, minimal honest project references state, concise about/contact/privacy, redesigned shared profile/PDF.
- Public copy cleaned of “no enquiry form / message opens / not sent / verified WhatsApp / no uploads / choose a number” and generic dialogue; safety/privacy notes retained only where meaningful. WhatsApp remains provisional in `src/company.js`; do not call it verified until owner confirms.
- Profile/PDF: graphite masthead, grouped compact capabilities, compact record layout (2-col text/photo, break-inside avoid), single final contact block, footer revision. Zero-project profile = 1 A4 page; 1-project and 5-project fixture renders verified privately (5 records = 3 pages, all records included, no blank pages). PDF ETag includes PDF content hash and `CDN-Cache-Control: no-store`, fixing stale Cloudflare cache revalidation after template changes.
- OG image regenerated; README/AGENTS updated.

### Actual screenshots and visual evidence for review

- Location (private, outside repo): `ame-evidence/review-2026-12-19-redesign/`.
- Capture: live `https://ame.economicsystems.cc`, Chromium 161 headless via Playwright, 19 Dec 2026 13:20 PKT; desktop 1440×900, mobile 390×844; manifest records every file and console output.
- Required set: home first viewport + full page desktop/mobile, menu open, services overview, motor detail, projects, contact, about, company profile (desktop + mobile full pages), live PDF + rasterized every page (`pdf-page-1.png`, single page), zero-project state. Console only Cloudflare auto-injected analytics beacon blocked by CSP; no app JS errors.
- Separate private fixture render `ame-evidence/private-five-fixtures/` (5 synthetic nonpublic records → 3 pages, every title present, no blank pages).

### Tests / quality (current)

- `npm test`: 11/11 pass, 0 fail (~7–9 s); includes new copy/removed-block assertions, one-page initial profile PDF, content-hash ETag, prior auth/CSRF/rate-limit/upload/rollback/backup/restore/preview+production coverage.
- Production-mode Lighthouse 13.9 (local): home, pump service, profile mobile + desktop = Performance/Accessibility/Best Practices/SEO 100; LCP 0.9–1.1 s mobile, 0.2–0.3 s desktop, CLS 0, TBT 0 ms. Lab only.
- Live preview: all public routes 200; preview noindex meta+header; zero projects; live PDF fresh 35,051 bytes / 1 page; edge bypass confirmed; admin login/dashboard/logout verified.

### Asset/evidence request to owner or lead (blocking client-ready presentation)

Please provide/approve privately (do not commit confidential files to the public repo):

1. **Original approved AME logo** (SVG/PDF/high-res transparent PNG) with permission; current header is an intentional typographic lockup (amber rule + “Al Mustafa / Engineering”) awaiting brand approval or the approved original mark.
2. **8–15 authentic high-resolution photographs** of actual AME work/premises/equipment: one strong wide hero image (factory/workshop/motor or pump service), equipment details per relevant service, premises/team if consented, and project images. State who took each, what it shows, date/project, permission and any redactions. Old-site file names or template photos are not proof of rights. If speed matters, written approval for specific licensed stock images as *illustrative generic equipment* (never represented as AME work/projects) is an alternative, but not assumed.
3. **3–5 verified completed project records** (more later): factual title, actual scope/work performed, equipment details, approved location/sector/client label + consent, date/year and execution status, outcome/acceptance only if evidenced, photo set/captions/permissions. No old template projects (Vax Tech/Food Lab/etc.).
4. **Confirm public facts:** exact legal entity/name continuity and how/whether old name is used; both phone numbers; which number is registered for WhatsApp Business and who handles leads/missed calls; exact address/customer-facing status/map pin or GBP link; business hours if to be published; whether corporate email may appear; verified social links. Current copy omits legal suffix, hours, email, socials and calls WhatsApp provisional.
5. **Technical/claim sign-off:** owner/technical review of each service scope and wording, especially firefighting pump systems and industrial HVAC/chillers, plus any approved capacity/models/warranty/turnaround terms (none invented).
6. **Privacy sign-off** for the revised notice. Any future UI changes must keep phone/WhatsApp-only lead handling (no forms) and the noindex preview boundary.

### Stop-ship gates before client/lead presentation and production

- [ ] Authentic approved hero/service/project photography and logo are integrated and visually reviewed; or lead explicitly approves an interim design direction in writing. **Currently blocked here** — do not call the site visually finished/client-ready.
- [ ] At least 3 verified project records published through the private editor (public DB still zero), with the whole site/profile/PDF sync re-verified.
- [ ] Owner confirms contact/WhatsApp/address/hours/email/social facts and technical copy; legal/entity/registration claims only with evidence.
- [ ] Lead reviews the private screenshots and gives visual approval; new screenshots after photo integration.
- [ ] Production hostname/cutover checklist in README is completed; preview remains noindex; admin password rotated; backups/systemd configured on host.


---

## 11. Codex photographic redesign — merge and production gate (current)

- **Main/current:** `c3e0994` (PR #1 merged; parent `c528fde`). Codex PR deploy note: preview only until legal/contact facts, approved logo, project photos and references are confirmed.
- **Deployed to preview:** https://ame.economicsystems.cc (APP_ENV=preview, noindex header/meta preserved, same DATA_DIR/admin env/tunnel). Verified 200 for public routes, credits page, photography assets; profile PDF regenerated to 1 A4 page via template key (52,710 bytes); hero/header assets live.
- **Production NOT actioned:** switching `APP_ENV=production`/indexing or DNS/old-site cutover requires explicit target hostname and owner/lead confirmation of:
  1. Final production hostname + DNS/old-site backup/redirect plan (preview host `ame.economicsystems.cc` is the only configured URL; existing live site is separate).
  2. Approval/rights for the existing AM mark used as logo/favicon/profile.
  3. Acceptance of Wikimedia Commons equipment photos as explicitly *illustrative* (not AME facilities/work/projects), or replacement with owner-approved AME photos.
  4. Confirm legal entity/name, phones and WhatsApp Business number, address/map pin, hours/email/social links and service scope/claims.
  5. Verified project records and any credentials/references intended for public display (none currently published; profile must sync on publish).
  6. Production hardening/signoff: rotate preview admin password/hash, decide Cloudflare Access for `/admin`, install process supervisor + backups, verify indexability/canonical/sitemap/robots/HTTPS and old-site redirects.
- **When authorized:** set `APP_ENV=production` and `PUBLIC_SITE_URL=https://<approved-host>` (no trailing slash) in the private env, restart, verify public noindex removed, canonical URLs/sitemap/robots/JSON-LD/PDF link show final host, admin/PDF remain noindex, search console/redirects verified. Do not change DNS until old-site backup/rollback is ready.


---

## 12. Latest live update — PR #2 deployed to preview (current)

- **Main/current commit:** `051def0` (PR #2 merged; parent `c3e0994`). Adds editorial photographic redesign, Manrope local font + `editorial.css`, additional credited illustrative photography, updated profile print styling; no backend/schema/auth changes.
- **Preview live:** https://ame.economicsystems.cc restarted on `051def0` with persistent `DATA_DIR` and existing env; still `APP_ENV=preview` / noindex. All routes and new assets 200; profile revision **3**; PDF 1 A4 page, 50,557 bytes, fresh ETag `"profile-3-07222834c053"`; PDF and public metadata remain noindex.
- **Tests:** isolated `npm test` at PR head PASS 12/12. Live screenshots refreshed privately (`ame-evidence/review-2026-12-19-redesign/`).
- **Production:** unchanged/pending explicit target and confirmations in §11. No DNS or indexing switch performed.


---

## 13. Latest live update — PR #3 deployed to preview (current)

- **Main/current commit:** `c9187e1` (PR #3 merged; parent `051def0`). Adds 10 service routes (`electrical-works`, `mechanical-works`, `steel-works` new), leadership (Umair Mehmood CEO, Waqas Mehmood COO with original-public-site portraits), revised photo/text hero and natural-ratio mobile image, accessible service disclosure menu, contextual CTA prefills, updated profile print/style, privacy/README/tests.
- **Preview live:** https://ame.economicsystems.cc restarted on `c9187e1`, persistent DATA_DIR/env unchanged, **APP_ENV=preview / noindex** retained. Verified 200 for new routes/assets; leadership appears; profile PDF auto-regenerated to **Revision 4**, 1 A4 page, 51,421 bytes, ETag `"profile-4-c5dd86271a55"`, PDF extract includes leadership and new services. Screenshots refreshed privately.
- **Tests:** isolated `npm test` at PR head PASS 12/12.
- **Production pending:** no APP_ENV/DNS change. Confirm electrical/mechanical/steel scope/availability and qualification boundaries, leadership titles/current approved portraits/branding, WhatsApp/phone/address/hours, verified projects/photos, and final production host before launch. Full search/GBP launch plan at `docs/07-Local-Search-and-Launch.md` on codex branch.


---

## 14. Latest live update — PR #4 white/charcoal identity + 3-page brochure (current)

- **Main/current commit:** `512d27e` (remote PR #4 merged; parent chain through `af3e189`, `c9187e1`). Replaces green/ivory design with white/charcoal/red technical editorial layout, Source Sans 3, linked repair directory, mobile hero at natural aspect ratio; adds 3-page A4 company-profile brochure (`public/profile.css`, print/PDF updates): cover, capabilities spread, leadership and contact; published project records append from same data.
- **Preview live:** https://ame.economicsystems.cc restarted on `512d27e` keeping persistent `DATA_DIR`, env/admin, tunnel and **APP_ENV=preview / noindex**. Verified routes/assets 200; profile revision **5**; live PDF 3 A4 pages, 806,802 bytes, ETag `"profile-5-1732868442a8"`, extracts leadership + new sections. Screenshots and 3 PDF page images refreshed privately.
- **Tests:** `npm test` PASS 12/12.
- **Production pending:** no indexability/DNS change; confirm final host, client-approved logo/current leadership photos, illustrative image approval, legal/contact/WhatsApp facts, electrical/mechanical/steel scope, verified project records and credentials. See `REDESIGN-DECISION-2026-12-19.md` on codex for design invariants and `docs/07-Local-Search-and-Launch.md` for launch steps.


---

## 15. Current rollback — previous commit restored on main + preview

- **Main/current commit:** `41e0939` — revert of PR #4 merge `512d27e`; tree identical to previous commit `c9187e1` (PR #3 revision-3 design/leadership/10 service routes + 1-page profile). No force-push; history preserved.
- **Preview live:** https://ame.economicsystems.cc restarted on `41e0939`, persistent data/env/tunnel kept, `APP_ENV=preview` / noindex retained. Home serves previous Manrope `editorial.css` photographic design; profile revision 6, PDF 1 A4 page 51,421 bytes, ETag `"profile-6-7183e7ac1e8f"`. Screenshots refreshed privately.
- **Tests:** 12/12 pass after revert.
- **Production:** not switched.


---

## 16. Current live design — handover rebuild (main `809602e`)

- **Live preview:** https://ame.economicsystems.cc (preview noindex retained; persistent data/env/tunnel). Public homepage now an editorial industrial design with local Inter Tight + Barlow Condensed, graphite/bone/vermilion, photo-led split hero, mega menu, bento repair cards, dark works/supply, process, leadership, stacked brochure, outline-mega footer; matching redesigned 1-page A4 PDF (revision 7).
- **Commits:** `9174984` rebuilt public templates/CSS/PDF/OG/docs/tests; `809602e` fixed service-hero breadcrumb contrast. Backend (SQLite, admin, auth, uploads, PDF atomic regeneration, routes/SEO) unchanged and covered by 12/12 passing acceptance tests.
- **Screenshots/PDF evidence:** private `ame-evidence/review-2026-12-19-redesign/` refreshed from live.
- **Production:** still not switched; approval gates in §11/§14/§15 remain (final host/DNS, current brand/leadership photos, illustrative photography acceptance or real AME project photos, legal/contact/WhatsApp facts, service scope, verified projects/credentials).


---

## 17. Latest live design — calm light system (main `2258b21`)

- **Live:** https://ame.economicsystems.cc (preview noindex). Calm light editorial system using Inter Tight only, cream/white surfaces, pine primary color, sentence-case headings, simple dropdown menu, conventional navigation and clear service/profile/resources flow. Company profile web + 1-page A4 PDF restyled light to match.
- **Commits:** `2258b21` (parent `809602e`), tests 12/12 pass, profile revision 8 PDF 51,492 bytes, preview routes/assets 200, screenshots/PDF refreshed privately.
- **Production:** unchanged; approval gates as listed above.


---

## 18. Current live design — modern elevated visuals (main `a4e8f68` + OG/preview commit)

- **Live:** https://ame.economicsystems.cc (preview noindex, DATA_DIR intact). Dark charcoal/pine glow hero with glass photo frame and floating chips, Sora + Inter Tight typography, gradient orange CTAs, white trust ribbon, elevated rounded cards/shadows, light dropdown, dark rounded interior page-head panels, actual PDF page preview in Resources, gradient pine footer.
- **Verified:** tests 12/12 pass; all routes/assets 200; profile revision 9 PDF 1 page 51,339 bytes ETag `"profile-9-d5d467218bbe"`; refreshed OG 1200×630; evidence refreshed privately.
- **Production:** still not switched; approvals/final hostname pending.


---

## 19. Latest deployment — main `9b6ff21` (PR #5 client presentation rebuild)

- **Live:** https://ame.economicsystems.cc restarted on `9b6ff21`; CSS `site.css?v=20261219-5`; homepage H1 `Electrical & mechanical services.`; profile PDF **Revision 10**, 3 A4 pages, 740,043 bytes, ETag `"profile-10-f5f3af86bdbc"`. Tests 12/12 pass. Preview remains noindex; DATA_DIR/env/tunnel intact.
- **Design:** navy/red/white photo-led editorial presentation (Codex PR #5, per `DEC19-CLIENT-PRESENTATION-REBUILD.md`), replacing the prior green-glass direction; new local Inter Tight/Source Sans 3 pairing, service tabs, 3-page capability brochure PDF.


---

## 20. Current — main `47b9310` live on preview (6-page profile + city SEO)

- Deployed `47b9310` to https://ame.economicsystems.cc (preview noindex). New city guide routes `/rawalpindi/` and `/islamabad/`, switchgear hero photography, six-page A4 company profile PDF (Revision 11, 1.86 MB), `site.css?v=20261219-6`.
- Tests 12/12 pass. No production DNS/APP_ENV changes; release note names intended production origin `https://www.almustafaelectric.com` pending owner/DNS approvals.


---

## 21. Current — main `cb1f84d` (V7 polish) live on preview

- Deployed `cb1f84d` (PR #7) to https://ame.economicsystems.cc; stylesheet `site.css?v=20261220-7`; profile revision 12, six-page A4 PDF 1.90 MB using permanent `https://www.almustafaelectric.com/company-profile/` links; preview remains noindex. Tests 12/12 pass. DATA_DIR/env/tunnel preserved.


---

## 22. Current — main `4cae18c` removes public revision number

- Company profile HTML/PDF no longer display `Revision N` (updated date remains). Internal DB revision/ETag still work. Deployed to https://ame.economicsystems.cc; tests 12/12 pass; PDF 6 pages, preview noindex.


---

## 23. V8 master implementation — Al Mustafa Electric Traders (main `46964cc`)

### Shipped on main
- **Brand:** Public identity converted to **Al Mustafa Electric Traders** centrally via `src/company.js` and propagated to templates, metadata, structured data, wordmark/footer, admin header, profile HTML/PDF metadata/footer/filename, privacy, docs and generated assets. No unsupported legal suffix, registration, credentials, prices, brands, models, stock, client names/logos, projects or testimonials were invented.
- **Navigation:** Exact seven destinations — Home, About, Services, Products, Projects, Clients, Contact — plus Request a quote and Company profile links. Desktop dropdowns for Services (11 links across four groups) and Products (five categories); mobile drawer now includes expandable Services/Products lists, focus trap, Escape, scroll lock and sticky bottom Call/WhatsApp. Utility bar exposes Company profile.
- **ATS & services:** New `/services/ats-panels/` (ATS = Automatic Transfer Switch) with scope/safety/FAQ/quote links; all ten prior service routes preserved and grouped into Repair & maintenance, Power & control, Engineering works & fabrication, and Plant systems & equipment supply.
- **Products:** New `src/products.js` + `/products/` and five routes (`electric-motors`, `generators`, `pumps`, `electrical-panels`, `ats`). Enquiry-driven selection details, related services, preselected quote builder; `CollectionPage` + `ItemList` on index, no fake `Product`/`Offer`/price/stock markup.
- **Clients:** Honest `/clients/` with sectors served, explicit “no named client list is published here yet”, references on request and profile links; no fake logos/names/testimonials/schema.
- **Quotation builder:** `/request-quote/` is the only public form and is fully browser-side. Personal fields have no `name` attrs; inline validation, local message preview, fixed `wa.me/923145240309` destination, open-on-user-action, copy/edit; no network request, no localStorage/sessionStorage, no server POST route (404), no PII logging; `noindex` + excluded from sitemap; no-JS direct WhatsApp/call fallback and generic form action allowed in CSP (`form-action 'self' https://wa.me`). Privacy notice accurately updated.
- **Profile/PDF:** Seven A4 baseline pages (cover, overview, repair & maintenance, power/control & works, equipment & product range, plant systems & procurement, leadership & contact), plus dynamically appended published projects. New filename `Al-Mustafa-Electric-Traders-Company-Profile.pdf`; permanent links `https://www.almustafaelectric.com/company-profile/` visible and clickable; no preview hostname inside PDF. Regenerated `profile-preview.png` from actual cover, new OG image, favicons from AM mark.
- **Docs/tests:** README, AGENTS, local-search doc, photography record and `docs/V8-EVIDENCE-REGISTER.md` updated; acceptance suite now 13 subtests.

### Verification (20 Dec 2026)
- `npm test`: **PASS 13/13, 0 fail** (Node 22.23.5, Chromium headless shell). Includes all new V8 scenarios and preserved prior security/admin/PDF lifecycle/backup/restore/production checks.
- Visual QA: real renders inspected at 1440 desktop and 390 mobile for Home, Services, ATS, Products, product detail, Clients, About, Contact, Quote builder (form/errors/result) and Company profile; all 7 rasterized PDF pages inspected; responsive overflow automated at 320–1440. Fixes made during review: mobile hero min-height gap, double-escaped `Clients & sectors` label, profile-band contrast, 8→7 PDF page overflow, dropdown focus-out bug, custom validation with `novalidate`, quote preview height, favicon.
- Preview: restarted on `main` `46964cc` with existing `/home/esc/.config/ame-website.env`, `/home/esc/ame-data` and tunnel; backup at `/home/esc/ame-data-pre-v8-20261220`. Live https://ame.economicsystems.cc serves all new routes 200, preview noindex meta/header, empty sitemap, `site.css?v=20261220-v8`, profile internal revision **14**, PDF 7 pages / 2,124,090 bytes / ETag `"profile-14-60ed312f9762"`, filename new, PDF `noindex, follow`; public projects count remains 0.
- Evidence: private live screenshot/PDF package at `/home/esc/ame-evidence/review-2026-12-20-v8/` (18 desktop/mobile full-page screenshots, live PDF, 7 page PNGs, manifest).

### Still required before production (owner/lead)
1. Confirm exact legal entity/name, any registration/tax/credential details and public-use approval.
2. Approve mark/logo and current leadership portraits; supply approved original project/workshop photos (replace licensed illustrative category imagery where possible).
3. Provide verified project records and any named client references/logos/testimonials with explicit permission.
4. Confirm ATS supply/installation/repair/maintenance/AMF scope and all service/product supply scope, brands/models/specs if to publish.
5. Confirm contact/WhatsApp Business number (+92 314 524 0309), address/map pin, hours/email/social; confirm browser-side WhatsApp quotation routing.
6. Approve privacy notice and production cutover/DNS/hostname plan; rotate admin credentials, verify backups/systemd/Search Console after launch. Preview remains noindex until authorized production launch.


---

## 24. V9 redesign, verification and preview deployment (main `ab126ae`)

### Shipped on main
- **Design system:** New `public/site.css` replaces V8 override stack with navy/brand-red/warm-white editorial industrial system, controlled type scale (Inter Tight + Source Sans 3), flat compositions, restrained radii, no numbered badges/tick marketing/repeated CTA bands. Homepage rebuilt and visually verified first at 1440 + 390, then applied consistently to all pages and profile.
- **Header/tablet fix:** One deliberate breakpoint at **1160px** shared by CSS and `public/site.js`. Desktop full navigation/dropdowns/phone/quote; mobile/tablet compact header + accessible drawer below header with focus trap, Escape, scroll lock, expandable service/product lists, Call/WhatsApp/Quote/Company profile actions. Product and Services links no longer show stray underline; active state uses `aria-current`. Phone layout keeps sticky bottom Call/WhatsApp; tablet keeps header quote button.
- **Home:** Wide photo-led editorial hero (shallow mobile photo after concise proposition/actions), five priority services as motor lead + four image/text rows, compact flat five-category equipment catalogue, company intro beside photo, honest references strip (or dynamic published projects), profile download, compact contact endcap. Mobile height ~5,160px vs V8 ~9,280px. No hero tick list or duplicate location/CTA clutter. Footer rebuilt into four populated columns.
- **Inner pages:** Compact page heads throughout; priority-first Services index; concise canonical service/product detail layouts; normal-flow 3+2 Products catalogue with numbering removed entirely; Clients sector list + references-on-request panel; honest Projects reference panel without misleading stock project image; simplified About with original directors; Contact with factual address/directions (no stock image beside address); progressive quote builder (name, type, conditional service OR product, location/area, details; optional company/phone disclosure) retaining browser-only/no-storage/no-server-submit behaviour and preselection.
- **Imagery:** Reused licensed equipment photography with corrected topical assignment (panels = electrical-wiring; ATS/control = control-panel; corridor switchgear for hero/cover). No new external assets; register in `docs/PHOTOGRAPHY-SOURCES.txt`.
- **Profile/PDF:** Rebuilt seven-page A4 brochure (cover; company overview + leadership/location; repair & maintenance; power, control & works; equipment & product range; plant systems & procurement; contact & next steps) with varied layouts, larger readable type, closer full-page composition and project pages appended from shared data. Preview/OG images regenerated. `profile.css` loaded only on profile page.
- **Docs/tests:** README/AGENTS/package/photo register updated; `docs/V9-EVIDENCE-REGISTER.md` added. Tests now **14/14 pass**, adding Playwright responsive header matrix (320–1920) and product-catalogue layout/number/overlap regressions alongside all prior security/admin/PDF/quote/SEO coverage.

### Live verification (21 Dec 2026)
- Preview restarted on `ab126ae` at https://ame.economicsystems.cc; backup `/home/esc/ame-data-pre-v9-20261221`; existing env (`APP_ENV=preview`, `PUBLIC_SITE_URL=https://ame.economicsystems.cc`), `/home/esc/ame-data`, admin and tunnel unchanged. Production DNS/`APP_ENV` not touched.
- Live checks: all key routes incl. new ATS service/product, clients, quote prefill, city guides and profile return 200; preview meta/header `noindex, nofollow`; sitemap empty; `site.css?v=20261220-v9`; home confirms `profile.css` not loaded globally; public projects remain **0**; profile revision **15**; PDF 7 A4 pages, 2,686,630 bytes, filename `Al-Mustafa-Electric-Traders-Company-Profile.pdf`, ETag `"profile-15-c49e72c8d302"`, permanent production URL only (zero preview host in PDF), links for profile/tel/WhatsApp verified.
- Evidence package: `/home/esc/ame-evidence/review-2026-12-21-v9/` (desktop/mobile first-fold+full screenshots for all core pages, tablet 1024 closed/open/dropdown proof, mobile menu/accordions, live PDF + 7 page PNGs, manifest). V8 comparison evidence remains `/home/esc/ame-evidence/review-2026-12-20-v8/`.
- Slow mobile simulation: 390px at 300ms latency/~220kbps; header/proposition/actions/hero photo visible in first 844px, lower lazy images deferred. Local uncompressed; tunnel compresses delivery.

### Remaining owner/lead gates
- No verified project records or approved client names/logos/testimonials exist in public data yet; no authentic approved workshop/project photos or registration/credential documents supplied. Projects/Clients remain honestly sparse. ATS/service/product scope, WhatsApp/phone/address confirmation, hours/email/social, privacy sign-off and production cutover/SEO/GBP launch steps remain owner/lead approvals. No fabricated proof was added.
