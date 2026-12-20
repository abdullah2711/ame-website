# AME V9 — Senior Website Redesign and Implementation Prompt

Read this entire file AND the companion review [AME-V8-LIVE-REVIEW-AND-CORRECTIONS.md](./AME-V8-LIVE-REVIEW-AND-CORRECTIONS.md) before implementing. Together they are the controlling design, technical and acceptance brief. Where a requirement is repeated, interpret it consistently. Perform the work rather than merely summarize the brief.

## 1. Role and goal
Act as a senior web designer, art director, frontend engineer, industrial-sector marketing specialist, UX researcher and SEO specialist. Deliver a production-quality corporate website for the electrical/mechanical engineering business serving Islamabad and Rawalpindi. The engagement is high-value and time-sensitive. V8 improved functionality but is visually unacceptable. Rebuild the visual experience, not working infrastructure unnecessarily. Do not claim completion based on tests alone.

## 2. Required inspection
- Live preview: https://ame.economicsystems.cc/
- Original client website: https://www.almustafaelectric.com/
- Client-selected inspiration: https://damaan.com.pk/
- Repository: https://github.com/abdullah2711/ame-website
- Companion Codex review linked above documents actual browser, source, responsive and PDF defects.
Study the engineering-sector navigation, product presentation, useful categorization and commercial credibility of Damaan. Use its broad principles as inspiration in a visually distinct AMET design; do not copy its interface, photography or proprietary wording.

## 3. Client brief
Use **Al Mustafa Electric Traders**, the name in the latest client instruction (confirm legal/trading name before final production, because earlier direction said Al Mustafa Engineering).
Home, About, Services, Products, Projects, Clients, Contact, simple quotation request form and original project photographs are mandatory.
Prioritize motor rewinding and repair; generator repair and maintenance; pumps; electrical panels; automatic transfer switches (ATS). Retain other verified electrical, mechanical, steel fabrication, installation and equipment supply services. Position the business for local household clients AND commercial and institutional engineering procurement. Do not invent anything.

## 4. Why V8 failed
Repeated cards, disproportionately large headings, decorative labels/numbering, repetitive copy and CTAs, generic photography without art direction, excessive whitespace and mobile layouts that merely stack desktop layouts. The agent added new sections and CSS overrides without replacing the underlying visual language. The PDF looked like a website printed as a document.
Do not deliver V8 in different colours with new shadows, margins or border radii.

## 5. New visual system
Established, credible, technically competent Pakistani engineering contractor, not a SaaS startup. Retain the logo and brand identity: deep navy/charcoal, existing brand red for primary action, warm-white/neutral backgrounds and natural photographic colours. Develop a purpose-built grid, typography, spacing, controlled heading sizes and readable body type. Deliberately compose photographs and text. Use variety in meaningful compositions, not design ornament.
Avoid glassmorphism, unnecessary gradients, neon, generative imagery, made-up statistics, decorative pills/numbers, excessive icons, repetitive grids, giant rounded containers and generic marketing promises. Not everything needs a background, border or card. Keep content useful.

## 6. Header and navigation
All seven requested navigation links (Home, About, Services, Products, Projects, Clients, Contact). Desktop logo and readable menus (incl. service/product dropdowns), clear quote action, easy direct contact, slim sticky header. On mobile compact header, accessible drawer and service/product submenus, visible company profile, persistent Call and WhatsApp buttons. Avoid repeated adjacent phone/contact actions.
Fix actual tablet bug at 941–1050px: desktop and mobile nav show simultaneously, labels and actions overlap and spill over hero. Unify CSS/JS breakpoints and test both open and closed states, keyboard and touch. Maintain active links, accessible focus and escape handling.

## 7. Home — redesign first, not a patch
Photo-led hero, strongly composed wide authentic industrial photograph of switchgear, motor, generator, pump or equipment. No humans. Make business scope, Islamabad/Rawalpindi and contact immediately obvious. Example direction: "Electrical & mechanical engineering services" plus one sentence specifying motor rewinding, generator maintenance, pumps, panels and equipment supply across Islamabad and Rawalpindi. Quote action and services link, with persistent mobile contact. Remove repeated location, tick lists and marketing claims. Do not copy the example verbatim if a stronger accurate headline exists.
Specifically redesign mobile hero: useful photo and proposition visible quickly; no large dark text box occupying virtually the entire first viewport. Design mobile as mobile, not just stacked desktop. Test at 390 and 1440 before proceeding with inner pages.
Immediately show five core services with distinct relevant real photography, direct links and brief descriptions. Do not automatically use five identical boxed cards. Then varied, purposeful compositions: concise equipment category catalogue; credible company introduction with verified premises/workshop images if available; selected actual project references; approved client relationships; attractive actual company-profile preview with view/download CTA; compact contact endcap. Remove repeated CTA bands and sector grid clutter. Existing homepage 9280px at 390px; materially shorten and improve scanability without hiding necessary content.
Rebuild footer; fix five children on four desktop grid columns. Company identity, contact/address, essential navigation, key services, profile, verified social accounts. Avoid an unstructured SEO link directory.

## 8. About
Actual verified company background, capabilities, sectors, leadership, operations, geographic coverage, contact. Preserve the two original directors/management photographs, verified names and roles; leadership portraits are a specific exception to no generic human imagery. No invented establishment dates, employees, certifications, turnover, project counts or accreditation. Choose actual premises/workshop photos if approved. Avoid giant beige title area followed by redundant heading.

## 9. Services
Clear directory; five client-requested categories prioritized: motor rewinding and repair, generator maintenance and repair, pumps, electrical panels, ATS. Verify and retain existing electrical works, mechanical works, steel fabrication and other genuine work. Major services each have canonical SEO-friendly detail pages with actual scope, typical needs, equipment/applications, information for assessment, coverage and direct quote/call link. No templated keyword-replacement paragraphs.

## 10. Products
Professional equipment category catalogue with visible browsing quickly on both mobile and desktop (do not push categories below a giant intro). Electric motors, generators, pumps, panels, ATS and other verified equipment. Use distinct accurately relevant photos, applications and specification requirements. No invented rates, stock, brands, models or authorization. Product details preselect the category in the quote form. Remove decorative numbering entirely and fix Products index bug in which five absolute badges overlap top-left of page.

## 11. Projects and clients
These are mandatory pages and central to commercial and government credibility. Live pages currently contain no actual published projects or named client references. Request 3–6 verified jobs: name/approved anonymized name, category, location, date, actual scope, original photos, permission; client-approved names/logos, real credentials if available. Verify provenance of old-site images. Never publish invented jobs, logo relationships, photos of other companies as completed work, qualifications or testimonials.
Maintain manageable project records: title, category, approved client, location, date, scope, actual photographs, concise description, featured and publication status. Approved published work automatically appears on project listing/detail, featured home and online/PDF company profile. Preserve admin/auth and stored data. No placeholder/fake content. If client evidence remains missing, implement functionality and present honest reference-on-request/sector information unobtrusively; report missing material explicitly. Do not call unpopulated portfolios complete.

## 12. Quote and contact
Latest client instruction overrides previous no-form instruction: simple quotation form plus direct Call/WhatsApp. Retain functioning ATS/product preselection. Shorten the 9-field form: name, enquiry type, applicable service OR product, location/area, requirement; optional company and phone. Conditional fields, compact layout and clear labels. Prepare WhatsApp message for review and send; explicitly tell customer they must send through WhatsApp themselves. Do not pretend it's server-submitted or delivered. Never send fake test messages. Keep sticky actions.
Contact page: verified address and directions, phone/WhatsApp, quote and confirmed hours only. Actual premises photo or no photo; generic stock photo beside address can mislead. Avoid giant header and duplicate text.

## 13. Company profile
Minimum six well-composed A4 pages, existing seven-page baseline is a starting point not final polish. Design actual corporate editorial brochure with company name prominent, readable type, consistent grid and intentional variation, genuine photographic proof. Suggested sequence: cover (brand identity, equipment photograph, scope, region, production URL); company/leadership overview; repair and maintenance; engineering & installation (panels, ATS, electrical/mechanical/fabrication); equipment supply/procurement; selected verified project/client references (additional pages as evidence grows); final contact and valid credentials. Combine/rearrange pages sensibly to produce 6+ properly built pages. No fabricated proof, no unsupported government eligibility, no overstuffed text or acres of underused whitespace. With missing evidence label it accurately as a capabilities brochure, not a complete tender qualification package.
Actual production https://www.almustafaelectric.com/ (confirm canonical host with current production config, not temporary preview tunnel). Online profile and PDF use shared published project data and remain synchronized. Inspect every rendered PDF page at readable size, pagination, links, photo crops, overflow and print.

## 14. Photography and rights
No generative images, no generic humans, no humans in hero, no misrepresented projects, no stretched or poorly cropped photos, unnecessary filters or identical generic switchgear across unrelated products. Retain actual leadership photos. Prefer genuine AMET-approved equipment/project photos, then suitable licensed photography for non-project illustrative contexts. Maintain attribution and licensing register (source, author, license, link, permissions and compensation where applicable). Avoid cluttering website with credits where license allows removal. Owner intends to pay/donate; donation does not substitute for license conditions, and required permissions/attribution must be secured before launch. Do not claim stock imagery represents company's facilities/projects.

## 15. Copy
Plain, technical, accurate and commercially useful. No "trusted partner in excellence", "cutting-edge solutions", "unparalleled expertise", "empowering infrastructure", "seamless solutions", "transforming industries", "commitment to excellence", "one-stop solution". Every sentence should explain a real scope, offer useful information, establish verified credibility or facilitate action. No repeated mandatory headings merely restating above text. No unsupported promises.

## 16. Search readiness: SEO/local SEO/AEO/GEO
Primary markets Islamabad and Rawalpindi. Cover searches for motor rewinding, electric motor repair, generator repair/maintenance, pumps/submersible pump repair and installation, electrical panels, ATS, electrical contractors/electrician, mechanical contractors, steel fabrication, electrical equipment suppliers where applicable. Match buyer intent with helpful service/product pages. No keyword stuffing, fictional addresses, spammy near-duplicate location pages or first-position guarantees.
Preserve valid service/product routes and existing content value; unique page titles/descriptions, appropriate heading hierarchy, production canonical URLs, XML sitemap, robots configuration, preview noindex, relevant structured data, breadcrumbs, Open Graph, social metadata, descriptive alt text, accessible crawlable internal links, verified old-route redirects, 404s, consistent verified name/address/phone, Google Business Profile alignment and Search Console readiness. Provide factual direct answers to common customer enquiries that search/answer engines can comprehend. Review metadata at launch so preview indexing protections do not accidentally block production.

## 17. Performance/accessibility
Responsive optimized WebP/AVIF where appropriate, hero loading priority, stable layout, sensible lower-page lazy load (existing image load after scrolling is delayed), contrast, keyboard access, focus, form labels, touch targets, reduced motion, minimum necessary JavaScript. Test on simulated slow mobile connection. Lighthouse/Core Web Vitals targets are useful, but scores alone do not certify good design.

## 18. QA
Inspect 320, 360, 390, 430, 768, 940, 941, 1024, 1050, 1051, 1180, 1280, 1440 and 1920px. Check correct crops, line breaks, nav, menu/drawer, sections, forms, product routing, sticky CTA, overflow, footer, alignment. Screenshot actual desktop/mobile/tablet first-fold and full-page, after images load. Compare V8 and V9. Fix defects, inspect again. Verify links, routes, preselected quote flow and WhatsApp draft without sending. Test new project/edit only in isolated data, not by creating fake published records. Render all PDF pages. Run existing tests, add header and product layout regression tests, build and verify deployment.

## 19. Work sequence and GitHub
Audit current main and live preview, Codex instructions, and evidence. Establish distinct design system; rebuild nav/footer/home. Visually validate the homepage desktop + mobile BEFORE propagating the design. Apply to all remaining pages. Simplify quote; rebuild PDF; preserve backend and data, deployment, and verified routes. QA and deploy.
Repository abdullah2711/ame-website. Main = working website implementation; deepseek = implementation notes, decisions, context and verification evidence; codex = independent reviews/instructions. Read codex before work. Publish via existing local server/tunnel https://ame.economicsystems.cc/ for preview. Preserve production domain separation. Do not expose secrets.

## 20. Acceptance and delivery
Would an established engineering company be comfortable sharing this with commercial procurement? Can a local customer immediately find motor rewinding and call? Is mobile deliberately composed? Does the profile resemble an actual brochure? Are photography and copy relevant? Is it visibly a new design compared with V8? Demonstrate quality; don't claim perfection.
Deliver working site, desktop/mobile evidence, 1024 tablet proof, rendered PDF, changes and actual test results, missing assets/limitations, commit references, verified live link. Do not just report plans. Execute the redesign and show the result.

**The companion Codex review is an equally mandatory part of this prompt and contains specific source-level defects and acceptance checks.**
