# AGENTS.md

Guidance for coding agents working in this repository (main branch).

## Project

- Repository: `abdullah2711/ame-website`
- Public site: Al Mustafa Engineering — electromechanical services in Islamabad & Rawalpindi
- `main`: website implementation, documentation and public content
- `codex`: delivery lead's specification/review notes (read-only; do not merge or edit)
- `deepseek`: implementation commentary, build log and handoff (do not merge into main)

## Stack

- Node.js 22.13+ ESM, Express 5, server-rendered HTML templates in `src/views.js` and `src/admin-views.js`
- SQLite via built-in `node:sqlite` (`src/db.js`), data stored outside the repo in `DATA_DIR`
- `sharp` for image validation/re-encoding, `playwright-core` for real PDF generation (`src/pdf.js`)
- Public assets in `public/` (site.css, minimal nav JS, local Inter Tight for public, Source Sans 3 for admin, print.css for PDF, OG image, favicon, credited equipment photography and leadership portraits)

## Commands

```bash
npm install
npm test
APP_ENV=preview DATA_DIR=/tmp/ame-data ADMIN_PASSWORD='...' npm start
npm run hash-password -- "<strong password>"
```

## Conventions and invariants

- No customer enquiry forms, quote forms, upload forms, email capture or public writable APIs. Leads use `tel:` and `wa.me` links only.
- Keep business/contact facts centralised in `src/company.js`; service copy and prefills in `src/services.js`; project records in SQLite via `/admin/`.
- Do not commit secrets, `.env`, `data/`, uploaded media, generated PDFs or private evidence.
- Only `published` projects with approved data appear on public pages/profile/PDF; never seed demo projects into the public database.
- Every published project must appear in `/company-profile/` and `/company-profile.pdf`; profile PDF and HTML share the same revision/date and same data.
- Preview mode (`APP_ENV=preview`) is noindex via meta + header and has an empty sitemap. Production mode removes noindex from public pages and needs `PUBLIC_SITE_URL`.
- Admin (`/admin/`) requires env-configured credentials, server-side sessions, CSRF tokens and auth on every mutation. Images are validated and metadata-stripped before storage.
- Public presentation uses `public/site.css`: a calm, light editorial system with Inter Tight typography, warm cream/white surfaces, deep pine primary actions, small muted red accents, rounded photography, clear conventional navigation with a 10-service dropdown, photo-led hero (natural image ratio on mobile), full 10-service catalogue/detail pages, original leadership portraits and a matching light one-page A4 capability profile/PDF. Do not reintroduce all-caps condensed poster styling, red-block collages, dark hero/feature blocks, outlined mega-wordmarks, hero-board/service-index directories, fake projects/metrics/credentials, image-overlay labels or forms. Credits are centralized; illustrative photos/portraits/contact/service facts remain production approval gates.
- Keep README setup/run/test/deployment docs current when adding tooling or routes.
