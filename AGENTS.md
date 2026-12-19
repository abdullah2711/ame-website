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
- Public assets in `public/` (site.css, minimal nav JS, local Inter Tight headings and Source Sans 3 text, admin and PDF, print.css for PDF, OG image, favicon, licensed equipment photography and leadership portraits)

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
- Every published project must appear in `/company-profile/` and `/company-profile.pdf`; profile PDF and HTML share the same revision/date and same data. Links within the brochure always use the permanent production origin from company.js, even on preview.
- Preview mode (`APP_ENV=preview`) is noindex via meta + header and has an empty sitemap. Production mode removes noindex from public pages and needs `PUBLIC_SITE_URL=https://www.almustafaelectric.com`; it rejects the preview host. The separate /rawalpindi/ and /islamabad/ pages must remain genuinely distinct and must not suggest a second branch.
- Admin (`/admin/`) requires env-configured credentials, server-side sessions, CSRF tokens and auth on every mutation. Images are validated and metadata-stripped before storage.
- Public presentation uses `public/site.css`: restrained navy, red and white engineering-contractor identity, people-free licensed equipment photography, uncropped mobile hero, legible local fonts, sticky contact actions, fully visible, server-rendered ten-service directory, readable interior pages, and original leadership portraits. Use open editorial layouts, consistent type and spacing, photography-led sections, limited borders and no decorative badges, unnecessary card grids, repetitive CTA strips or false claims. `public/profile.css` and `public/print.css` style the shared online/PDF capability brochure (six baseline A4 pages: cover, overview, repair & maintenance, works & supply, procurement, leadership/contact, plus published project pages). Preview thumbnail is rendered from page one. Equipment photography sources and donation links are recorded in docs/PHOTOGRAPHY-SOURCES.txt; no public credit links and no attribution-required images. Equipment photography is not AME project evidence; replace with client-approved photography where possible. Verify the layout on both desktop and mobile before changing it. Never seed fictitious projects or credentials.
- Keep README setup/run/test/deployment docs current when adding tooling or routes.
