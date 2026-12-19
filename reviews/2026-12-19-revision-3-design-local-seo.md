# Revision 3 — design/SEO delivery notes (19 December 2026)

Client rated prior visual revision 4/10; explicit feedback: mobile hero cropped, remove photo-overlay notices, restore director/executive photographs, build genuine About page, preserve sticky phone and WhatsApp controls, target local electrical, mechanical, steel, generator, motor, pump and electrician searches. Treat these as acceptance criteria.

Implementation candidate: commit `c9187e1ba7f14772fed176fa29337b3affd6a287`, PR #3 https://github.com/abdullah2711/ame-website/pull/3 . Website code belongs on main after review/merge. This branch is specification/context, not code for deployment. DeepSeek branch remains implementation commentary/handoff.

- Rebuilt split desktop hero; mobile renders image at its natural dimensions (no cover crop). Removed image-overlay labels, retained centralized license/credit page. Real machinery photos are not evidence of AME's own projects.
- Preserve direct persistent call and WhatsApp controls. Service pages send contextual service prefill via header and mobile sticky contact too. Keyboard-accessible services disclosure. Four equipment repair cards, distinct engineering navigation, clearer service detail information.
- The original site explicitly names Umair Mehmood, CEO and Waqas Mehmood, COO. Their asset mapping was verified in original homepage CSS and source files downloaded. Existing portraits show the former brand and must be replaced with approved current originals when available. Do not use the placeholder team/metrics found on the old About page.
- About page now has genuine leadership, company location, capabilities and audience segmentation. No unsupported biographies.
- /services/electrical-works/, /services/mechanical-works/, /services/steel-works/ added by direct agency request. Confirm precise service scope, capabilities and regulated works with AME before production; avoid claiming 24/7 response, specific fabrication equipment, structural design qualification or unrestricted availability.
- One page per real intent, both twin cities covered from a real business location. No spun neighbourhood pages or fake Islamabad branch. See docs/LOCAL-SEARCH-AND-LAUNCH.md on the implementation branch (copy also stored on this branch). All ten real service routes sitemap-indexable in production; preview deliberately noindex.
- PDF/online profile use same data; leadership and all service entries present. Initial no-project PDF one A4 page and actual approved project publication regenerates it. No seed portfolio.
- Actual test result: 12/12 acceptance tests passed; responsive widths 320, 375, 390, 430, 768, 1024, 1440; mobile image rendered ratio equals intrinsic ratio; no overflow, no broken images on final inspected primary routes. Verify on real devices and the local tunnel after deploy.
- Do not promise first place on Google. Launch requires Google Business Profile and Search Console access, correct domain, confirmed NAP, actual project proof, real reviews and continuing measurement.

Original leadership assets: https://www.almustafaelectric.com/wp-content/uploads/2026/06/Umair-Mehmood-CEO.png and https://www.almustafaelectric.com/wp-content/uploads/2026/06/Waqas-Mehmood-COO.png . Do not imply that independent equipment photographs are client project imagery. No public lead forms.
