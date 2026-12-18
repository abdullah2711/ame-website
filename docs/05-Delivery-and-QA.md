# 05 — One-day build plan, definition of done, review gates

We need a client-reviewable site today. Do not confuse a one-day preview with verified credentials, a legal name change, production migration, a Google ranking guarantee, or unaudited tender qualifications. Scope changes must be recorded; do not remove required features silently.

## Build sequence (illustrative eight-hour work window, adapt to actual)
| Window | Deliverable | Gate |
|---|---|---|
| 0:00–0:45 | Read codex, inspect main, choose architecture, initialize deepseek log; audit old URLs/assets; list missing proof in private handoff | Scope and verified/conditional facts clear, no extra sales form |
| 0:45–2:30 | Global system, homepage, service data + overview/detail templates, contact/about navigation | Attractive desktop/mobile actual screenshots, no dummy images or copy, direct enquiry links |
| 2:30–4:30 | Project store and public list/detail, safe editing/publish workflow; company-profile HTML and real PDF | Publish/edit/archive fixture in isolated test environment, synchronizes website/profile/PDF |
| 4:30–5:30 | SEO/metadata/sitemap/robots, optimized media, accessibility, performance, privacy and deployment | Correct preview noindex, all pages render, no links/forms fake |
| 5:30–7:00 | Run functional/visual tests across sizes, PDF print test, security tests, restart data, verify deploy artifact | Fix all P0 failures or disclose blocker. Do not publish insecure admin |
| 7:00–8:00 | Preview deployment if authorized, owner handoff, deepseek logs and release checklist | Report true status and main commit SHA; final production launch remains separate |
Do not add time-consuming features with no value: live chat, booking calendars, quote forms, pricing calculators, e-commerce, huge blog/CMS, 3D hero, live map layers, animations. Use real projects and simple publishing. If owner supplies more approved project images during build, ingest them immediately through same workflow. No extra multi-day asset creation. Put missing evidence in private input queue; avoid public placeholder components.

## Acceptance test matrix (record pass/fail, observed evidence, date and commit)
### Content / brand / design
- All public pages use **Al Mustafa Engineering** consistently; prior brand only truthful and explicitly approved. Footer/legal name not fabricated. Current public address and phone confirmed by owner for production. No inaccurate office(s), hours or social handles.
- No Lorem Ipsum, "coming soon", dummy buttons, fake link hashes, stock customer faces/logos, fake template projects, inflated unsupported metrics, synthetic site/project proof, fake reviews, generic AI buzzwords, repeated headings or unrelated service scopes.
- Content matches brief: motor rewinding, generators, pumps/submersible, panels/starters, supply, fire pump, commercial/industrial HVAC/chillers. Every service destination meaningful. No regulated/certified claims merely copied from old site.
- Homepage at 1440/1024/768/390: readable H1 and real call/WhatsApp action visible without scrolling excessive blank space, no hidden element. Mobile at 320/375/390/430: image crop correct, layout safe, tap targets 44px+, no overflow, sticky bar does not obscure page. Inspect rendered screenshots of every route/template and every viewport including long title/pump project and no-image/no-project state. No cut-off main CTA, long text, bad contrast, unbalanced repetitive cards. Actual photos are authorized and relevant, or omitted.
- Navigation all links work; hamburger accessible keyboard/focus/Escape, no scroll lock after close; contact route and footer meaningful; phone numbers are visible/copyable. No third-party hotlinked images/dead asset loads. Browser back/forward works; no layout flickers.
- User-facing no customer enquiry forms. Search UI and admin editing fields are not customer sales forms, admin only. No public input collecting contacts. CTA opens native tel or wa.me route with correct recipient and URL-encoded context; test desktop/mobile, no sending real messages or calling client without authorization. If WhatsApp verified on another number change central config once and rerun all tests.
- Contact page directions opens verified actual location. Any business hours/social URL remain invisible until verified.
- Logo mark approved or intentionally typographic brand; no fabricated badges/awards. All page copy reviewed by owner/technical contact before production.

### Project editing & PDF
- Unauthenticated admin paths/api/draft media are protected (not just hidden), no public registration, no hardcoded credentials, no leaking session/config. CSRF and login limit tested; invalid slug/HTML/malicious upload rejected/sanitized; no path traversal. No restricted/private data committed. Test access control even directly requesting API route.
- Test nonpublic fixture: create a draft with authentic-looking test label clearly fixture (NOT public on production); add proper fields, optional media; preview only logged in; confirm not in public list/detail/search/sitemap/profile/PDF; publish in isolated test instance; verify exact project title/scope appears all locations, detail metadata, related service, PDF; edit title/status/photo, confirm website/profile/PDF consistent; archive, verify omission and archived route no leakage/appropriately 404/410; restart check persistence; backup/restore test. All published records must appear in the profile; do not implement an opt-out.
- Admin UI lets client add/edit projects simply, save draft, upload approved image, publish/feature, archive without editing code. No insecure production editor. If fallback file-based flow used, demonstrate commands and document editor limitation.
- Profile URL stable and public; PDF URL returns true downloadable PDF with correct mime/disposition and stable filename, no login; actual PDF selectable text, no screenshots. Verify update version matches HTML and re-render after publish. PDF A4, white/dark readable, all verified published project records present, no navigation or sticky bar, no clipped content, no orphan headings, headers/footers clear, no dummy blank pages, hyperlinks accurate, no staging domain in production file, file size target stated in architecture. Open generated PDF, inspect EVERY page at full size and test text extraction. An empty record count not shown; no placeholder project entries. Draft and archived records never leak into PDF.
- Test failure of render job: new publication either remains draft/previous release stays consistent OR shows explicit private error and no stale current PDF claim. PDF renderer cannot fetch arbitrary URLs. Rate limits/caching verified as appropriate.
- No legal credentials/claims printed until approved. Government capability profile is supplemental to bid-specific documents, not vendor registration/license evidence by itself.

### SEO, speed, privacy and deployment
- Compile/type-check/lint/test as applicable, production build succeeds without unaddressed console errors. Test live 200 HTML from preview, curl/read headers for canonical/meta/robots; proper 404, old known paths retained, no broken internal links. All services unique meaningful titles/descriptions and visible H1, correct social preview entries, no accidental localhost/test host, sitemap paths generated from published data.
- Staging: preview noindex meta + X-Robots-Tag verified. Production launch mode: public pages indexable; canonical/self host correct, sitemap XML valid, robots production not blocked; no draft/admin routes. PDF index handling correct. Structured data validates and matches visible facts.
- DevTools Lighthouse or equivalent on representative homepage/service/profile mobile & desktop from production-like build. Target mobile performance >=90 when realistic (not a fabricated report), accessibility >=95, best practices and SEO >=95 on production mode. Preview intentional noindex may lower SEO score. Core Web Vitals GOOD field targets at p75: LCP <=2.5s, INP <=200ms, CLS <=0.1; lab tests are proxies until field data. Source: https://web.dev/articles/vitals. Check slow connections/data usage; hero optimized and LCP not lazy, no external scripts blocking navigation, no map blanket iframe, font optimized. Budget indicative <= 200KB compressed initial JS on main pages, <=500KB above-fold image resources, typical first load <=1 MB where possible. Record actual measurements and reasons if exceeded, adjust instead of gaming scores.
- Accessibility: semantic headings/landmarks, keyboard tab order/focus visible, links distinguishable, nav/menu traps appropriately, reduced motion, contrast AA, text resize/zoom 200%, image alt, PDF readable/selectable (do not claim PDF/UA without verification). Test normally and with no JS for public critical navigation.
- Privacy: no lead input collection, only outbound links; privacy reflects actual cookies, logs/analytics; no PII tracking, no fake cookie banners, no tracking before owner approves. No third-party trackers/scripts in preview. Do not log message content. CTA still works if analytics fails.
- HTTPS/tunnel route reachable if owner authorizes deployment; correct process/port/health endpoint no data exposure, restart persistent DB/media, least privileges, env no secrets, no public admin unauthenticated, backup and rollback documented. Don't claim preview URL working if unavailable. If local tunnel can only be configured by owner, provide exact process/port instructions and state pending owner.
- Test main branch code in final preview and record SHA. Do not merge codex or deepseek into main; no force pushes. Do not commit private data or server configuration. Public project site may include only assets explicitly approved for public visibility. Private screenshots/file evidence delivered separately; include safe test summary in deepseek.

## Client review walkthrough
1. Show homepage desktop and mobile on preview; ask client if positioning matches real scope.
2. Open a motor/pump service page from home; tap call/WhatsApp and verify correct number without sending anything.
3. Open a larger engineering service and project page (if verified), then company profile and downloaded PDF.
4. Show owner-only project editing workflow, draft approval/publishing, how a newly approved project updates profile automatically. Use isolated test or approved public project, not fake seed.
5. Discuss missing real project assets/credentials and verify legal name, public contact/WhatsApp/hours. Agree primary WhatsApp lead recipient/responsibility. Confirm final domain/old website transition separately.
6. Client approves final copy/assets and production deployment. No production changes before signoff. Hand over project editor credentials securely out of band; owner can test adding next record.
7. After launch, review actual phone/messages and search data rather than promise ranking/sales.

## Git branch handoff templates
Create deepseek branch (from existing history; do not merge website from main into documentation unless needed for branching base). Keep:
- BUILD-LOG.md (dated): milestone, action, rationale, main commit SHA, exact test command, pass/fail, observed result, next action, scope deviations, pending approvals. Each entry honest, no commercial terms, personal identifiers, secret logs or credentials.
- HANDOFF.md: final architecture, routes, build/run/test commands, environment variable names, editing/publish flow, PDF regeneration/recovery, host/preview status, DB/media and backup approach, what is implemented vs incomplete, required owner approvals, SEO launch checks, relevant main commit SHA. Report privacy/security caveats. No private project docs.
- README in main: only application/deployment documentation safe for repo visibility. Avoid "client project brief" criticism or confidential context in main.
- Commit useful milestones to main with descriptive messages; separately commit commentary/log updates to deepseek. Inspect actual branch before writes. Verify final commit(s) via branch/path fetch. Keep codex read-only.
Final summary to delivery lead: completed, tested, preview status, outstanding owner decisions (not vague “everything complete”), next action. Never claim photos/credentials verified based on old site alone.

## Production signoff items
[ ] Legal identity and brand continuity verified and public treatment approved.
[ ] Public phones, direct WhatsApp, physical address, business hours and allowed social links verified.
[ ] Actual service scope and technical content reviewed; all regulated/tender claims evidence checked.
[ ] Media permission and anonymization checked; no generic photos represented as client work.
[ ] Project review and PDF verification passed; correct revision and real projects, or explicitly limited profile.
[ ] Owner accepts final preview design, mobile UX, copy, admin editing.
[ ] Final URL confirmed, old-site URL inventory and mapping/backup/rollback ready.
[ ] Admin secured, secrets provided privately, backup/restore tested.
[ ] Production SEO/robots/canonicals/HTTPS/links/metadata validated; staging noindex persists.
[ ] Lead operational owner and measurement plan confirmed.
