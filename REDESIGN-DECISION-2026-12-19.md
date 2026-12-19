# 19 December 2026 — redesign decision and delivery

The previous design did not meet the owner's quality expectation. PR #4 replaces it rather than retaining the same style. Main merge: 512d27eda4d8dbf4ed75251ed31635c52aabe7c4.

## Design invariants
- White, charcoal, restrained brand red; Source Sans 3; precise square edges, accessible contrast, intentional two-column editorial masthead, no decorative counters, pill motifs, faux proof, stock card repetition or captions falsely suggesting a stock photo is AME work.
- On mobile the whole hero photograph must remain visible at its original aspect ratio. Keep phone/WhatsApp controls present, accessible and direct. No sales or contact forms.
- Repair services are linked immediately below masthead. Installation, works, supply and technical enquiry routes are separate. Preserve actual original leadership photos, names and roles pending the client's approval of the new branding.
- All ten service pages, JSON-LD, locality copy, canonicals and production sitemap remain; preview is noindex. SEO readiness does not promise number-one rankings. Complete Google Business Profile, verified business details and project evidence before production.

## Company profile
A three-page A4 document: branded cover, technical capability spread, leadership and company/procurement information. Each published project creates a separate spread in the same document; longer records may use additional pages. Drafts/archived work never appear. Generated PDF is the same data/version as HTML, with embedded font, compressed actual equipment imagery (approx. 806 KB without projects). Do not replace this with an HTML card printed to a single page. Do not claim tender qualifications unsupported by original client documentation.

## Verification
All 12 acceptance tests pass, including 320–1440 viewport checks, mobile photograph aspect, accessibility controls, phone/WhatsApp links, PDF availability and lifecycle with project publish/update/archive/rollback, and preview/production indexing. Visually inspected desktop/mobile and all 3 PDF pages. Project assets are licensed general equipment photographs; only add client-approved work photos and records as portfolio or tender evidence. Existing portraits carry old branding. Confirm phone/WhatsApp, exact registered name, certifications, registrations, client permission and procurement scope before final production.

## Deployment/handoff
The website implementation is in main. Server operator must fast-forward pull main and restart/rebuild the local server; preserve DATA_DIR, secrets and admin account. The PDF auto-regenerates on deploy. Verify the preview at ame.economicsystems.cc only after server deployment. The codex branch holds lead notes; deepseek branch holds implementation commentary and context, never merge those into main. 
