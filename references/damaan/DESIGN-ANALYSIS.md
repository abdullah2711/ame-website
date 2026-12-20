# Damaan Engineering & Services — visual reference analysis

**Internal design research only. Captured 21 December 2026 from <https://www.damaan.com.pk/>.**
Damaan's name, logo, photographs, people, copy, client logos, testimonials, code and visual assets are proprietary and must not be copied, published, redistributed or reused in the AME website. This document records observed principles, measurements and patterns to inform AMET's own distinct design direction.

- **Reference package:** `67` original-resolution PNG screenshots in `references/damaan/`, manifest in `screenshots-manifest.json`, visual gallery in `index.html`.
- **Capture method:** Chromium (Playwright headless shell) with `ignoreHTTPSErrors`, real page CSS/JS/media loading, `networkidle` wait, scroll-through to trigger lazy media/reveal animations, and explicit normalisation of scroll-reveal states for full-page captures. Viewport screenshots preserve live states (paused hero, hover, open slider/drawer). See [Capture method & caveats](#capture-method--caveats).
- **Viewports:** desktop `1440×900` and `1920×1080`; mobile `390×844`. Inner pages captured at 1440 desktop and 390 mobile (full page + first fold).

---

## 1. Overall impression & positioning

Damaan reads as a large, sales-led engineering supplier and service group, not a local repair workshop or software landing page. Its homepage mixes an auto-rotating, photograph-heavy hero with:

- broad service-category cards (`Power Generators`, `Inspection Services`, `Control Systems`, `Building Accessories`, `Tools & Equipment`, etc.),
- equipment sales/rental/product support paths,
- blog articles (`Latest Insights`),
- testimonials and a client-logo carousel,
- careers content (`Join Our Team`),
- a full contact form with map,
- a four-column footer with newsletter signup.

The visual tone is modern corporate/catalogue: high-key pale red/rose surfaces, bright red calls-to-action, grey body copy, rounded cards, colourful gradient icon tiles, engineer/worker photography, and a textured dark-maroon footer. It is information-dense but visually segmented into many full-width bands.

**For AMET:** the transferable value is the clarity of commercial taxonomy, prominent category navigation, service/product cross-linking and procurement-friendly detail pages — not Damaan's branding, stock/worker imagery, client logos, claims or specific styling. AMET should stay a distinct regional engineering contractor with its own navy/red/white identity and honest evidence.

---

## 2. Information architecture & navigation

### 2.1 Header structure (desktop, 1440)

Two stacked rows at the top, then only the second row becomes sticky:

| Layer | Observed size / style | Contents |
|---|---|---|
| Top utility bar | ~57px high, light grey (`#f5f5f5`-like), not sticky | Logo at left (red/black "DAMAAN ENGINEERING & SERVICES (PVT) LTD" mark + wordmark); right side moon/sun theme toggle button (`36×36` at x≈1172, y≈10) followed by Facebook, Instagram, LinkedIn, WhatsApp icons (16px, 40px spacing). |
| Main navigation | 32px row, y=57–89 at 1440; `position: static` inside sticky header wrapper; header background `rgba(255,255,255,0.7)`, `backdrop-filter: blur(8px)`, Tailwind `shadow-md`; `z-index: 30` | 9 items: `Home`, `About`, `Power Generators`, `Inspection Services`, `Control Systems`, `Building Accessories`, `Tools & Equipment`, `Contact Us`, `Blogs`; then phone icon and email icon links at far right. Links are `16px` regular, `8px 16px` padding, 32px tall. Active page (`Home`) uses red text `#dc2626` over `rgba(220,38,38,0.2)` pale-rose background. Items with submenus append a small chevron (16px) and show the down state on hover. |

Header stays compact (32px) when scrolling; top utility/social row scrolls away. Hovered tokens turn primary red; dropdown hover glow div (`bg-gradient-to-br from-primary/10 via-primary/30 to-primary/10 blur-xl`) is hidden until hover.

### 2.2 Desktop dropdown menus

Dropdowns open on hover via CSS `group-hover`, absolutely positioned immediately below the nav row, left-aligned to the trigger. They are white panels with thin grey borders/shadow, 32px rows, small text (`12px`), left padding `16px`, and subtle separators. They push no content; they overlay the hero.

Submenu lengths observed:

| Trigger | Items |
|---|---|
| About | 7 — Introduction; Our Mission, Vision, Values; Our Quality Policy; Our Safety Policy; Certifications; Our Code of Ethics; Work with Us |
| Power Generators | 6 — New Generators; Used Generators; Turnkey Power Solutions; Enclosures And Sound Proofing; Rental Services; Repairs & Maintenance |
| Inspection Services | 6 — Asset Integrity; HSE (Health, Safety, and Environment); Engineering; AI & Software; Training; Other Services |
| Control Systems | 4 — HT / LT Panels; Switchgear Solutions; Synchronization Panels; Cable Termination Kits |
| Building Accessories | 11 — Busbar Trunk Distribution (BTD); Security Cameras; Lifts and Elevators; Escalators; Distribution Boards; Fire Fighting Equipment; Plumbing Fixtures; HVAC Systems; Electrical Accessories; Safety & Security Equipment; Other Building Accessories |
| Tools & Equipment | 9 — Introduction; Medical Equipment; Tungsten Grinding; Industrial Equipment; Oil and Gas Equipment; Construction Tools; Mining Equipment; Automotive Tools; Electrical Equipment |

Reference screenshots: `nav-desktop-closed-1440.png`, `nav-desktop-dropdown-*-1440.png`.

### 2.3 Breakpoint & mobile navigation

- Desktop horizontal navigation uses Tailwind `xl:flex`; the hamburger is `xl:hidden`. **Switch happens around 1280px** (Tailwind `xl`).
- Mobile header (390px): top strip ~49px with logo at left (x≈16, y≈4) and social icons at right (Facebook, Instagram, LinkedIn, WhatsApp; 16px icons from x≈202 onward); sticky nav row ~36px at y≈49–85 with hamburger `36×36` at left and phone + email icons at right. No theme toggle visible on mobile top bar.
- Hamburger opens a **right-side sheet drawer** (Radix dialog) 239px wide (x≈151–390), full height, white background, page dimmed by a dark overlay. Shows `Menu` heading (~16px bold), circular-ish close `×` button at top right, then nine nav rows 32px tall; `Home` active in pale-rose pill; expandable parents show `+` at right and expand inline to show sublinks (12px text, 32px rows indented ~32px).
- Drawer fits the full Power Generators expansion in 844px height; no scrollable inner container was needed in that state. The floating green WhatsApp button remains visible above/over the bottom-right of the drawer (`z-index` above overlay).
- There is **no bottom sticky Call/WhatsApp bar** on mobile; the persistent contact element is the round WhatsApp bubble fixed at bottom-right (~48px green circle with white WhatsApp glyph).
- Mobile menu trigger has `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` from Radix; carousel/arrow buttons observed without explicit text or aria labels.

Reference screenshots: `nav-mobile-closed-390.png`, `nav-mobile-open-390.png`, `nav-mobile-power-generators-390.png`.

---

## 3. Visual design system

### 3.1 Colour palette

Values below are computed from live CSS custom properties / rendered styles. CSS variables are stored as bare HSL triplets.

| Role | Observed value | Usage |
|---|---|---|
| Background | `0 0% 100%` → `#ffffff` | Page background, cards |
| Foreground | `0 0% 3.9%` → `#0a0a0a` | Headings, body text |
| Primary red | `0 72.2% 50.6%` → `rgb(220,38,38)` / `#dc2626` | Buttons, active nav text, links/accents, icons, tags |
| Primary foreground | `0 85.7% 97.3%` → `#fef2f2` | Text on red buttons |
| Secondary / muted / accent | `0 0% 96.1%` → `#f5f5f5` | Section backgrounds, chips, input fills, top utility bar |
| Secondary foreground | `0 0% 9%` → `#171717` | Text on muted surfaces |
| Muted foreground | `0 0% 45.1%` → `#737373` | Body/lede copy, footnotes, secondary labels |
| Border / input | `0 0% 89.8%` → `#e5e5e5` | Card/input borders, dividers |
| Pale rose active/tint | `rgba(220,38,38,0.2)` and Tailwind rose tints (e.g. `#fdf2f2`, `#fee2e2`-like) | Active nav pill, sidebar header strips, info card headers |
| Soft gradient | `linear-gradient(to bottom right, rgba(220,38,38,0), rgba(220,38,38,0.15), rgba(220,38,38,0))` | Join Our Team band |
| Footer texture | Black `#000` with `/images/bg2.webp` absolute image at 50% opacity | Maroon/dark-red textured footer |
| Dark mode | Body background `rgb(10,10,10)` | Toggled with `dark` class on `<html>`; header/hero darken, card surfaces adapt |

Other recurring colours come from imagery/gradients: vivid gradient icon tiles (blue, orange, green, red, purple, cyan), white card surfaces, grey icon/map backgrounds. Page-banner pattern is a fine red/pink dot grid fading to white on inner pages.

### 3.2 Typography

Observed computed stack: `ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"`. The initial HTML links **Roboto 400/500/700** from Google Fonts, but those webfonts were **unloaded** in this capture environment and the rendered screenshots use the system sans stack. Treat the measurements as the rendered system-font experience; on a live connection with Google Fonts available, Roboto would slightly alter glyph widths.

| Element | Desktop (1440) | Mobile (390) | Weight / notes |
|---|---|---|---|
| Hero H1 | 36px / 40px line-height | 30px / 37.5px | 700, near-black `#0a0a0a`, no letter-spacing; left column width 616px at 1440; four lines on hero slide |
| Section H2 | 30px / 36px | 24px / 32px | 700, centered in most home sections; page content headings often red |
| Card H3 | 18px / 28px | 18px / 28px | 600; blog titles ~16–18px bold; product names ~18px |
| Hero lede/paragraph | 18px / 28px | 16px / 24px | 400, muted `#737373`; desktop width 616px |
| Body copy | 14–16px, line-height ~1.5–1.7 | 14–16px | Grey `#737373` or near-black depending on card |
| Navigation links | 16px regular | drawer 16px / sublinks 12px | active red; chevrons |
| Button labels | 14px / 20px | 14px / 20px | 500; e.g. `Learn More`, `Get a Quote` |
| Eyebrow/skip labels | 14px uppercase bold in hero chip (`4px 16px` padding, radius 6px) | same | Red text on light pill/rose; page section eyebrows like "ABOUT US" small bold dark |
| Footer | headings ~12px uppercase semibold, links ~14px, copyright ~12px | stacked | Grey text on dark textured maroon |

Typography uses strong weight contrast (700 headings vs 400 body) and short, centered section intros (max ~700–800px) on home.

### 3.3 Layout, grid & spacing

- **Container:** content sits in a centered `max-width: 1280px` container; at 1440 the hero copy starts at x=80 and the H1 column is 616px wide; cards span x≈96–1344. Inner page grids include a 280px left sidebar plus main column.
- **Gutters:** Tailwind responsive padding (`px-4` 16px mobile, `sm:px-6` 24px, `lg:px-8` 32px). At 390 content margin is 16px (hero H1 x=16, w=358). At 1440 H1 x=80 (container + padding). 
- **Vertical rhythm:** standard homepage sections are `py-6 md:py-12` → 24px mobile / 48px desktop top and bottom. Some sections use `py-12` (48px) at both. Hero itself uses 16px padding and `min-h-[calc(100vh-89px)]` desktop → 811px at 900 viewport height; mobile hero measured 992px tall (min-height 755px + content). Inner content sections often `py-6`/`py-12`.
- **Grid patterns:** hero 2-column `lg:grid-cols-2` (text left, 3×3 diamond collage right); featured services 1-col mobile / 4-col desktop (`sm:grid-cols-2 lg:grid-cols-4`, gap 24px); insights 3-col desktop; testimonial single large centered card; clients horizontal logo slider; join team 3-col desktop; contact form/info 2-col; footer 4 columns desktop (`xl` 4-col composition inside a 3-col macro grid).
- **Radii:** buttons/inputs/eyebrow chips `6px`; base token `--radius: .5rem` (8px); service/blog/testimonial/product cards `12px` (Tailwind `rounded-xl`); some panels `rounded-2xl` (~16px); hero diamond image tiles `rounded-3xl` (24px), circular testimonial portrait `rounded-full`.
- **Shadows/borders:** very light borders (`#e5e5e5`), subtle `shadow-md` on sticky header, soft shadows on testimonial/blog cards, no heavy dark sections except footer/dark theme. Hover raises/color-fills cards.
- **Dotted inner-page banner:** across page top below header (~y=89–256, ~166px tall): white/cream background with fine red/pink dotted grid pattern fading downward; centered bold page title (30px desktop / ~24px mobile), centered grey subtitle max-width ~580px; bottom border light grey.

### 3.4 Homepage section rhythm (desktop heights at 1440×900)

| # | Section | Y start | Height | Surface / composition |
|---|---|---|---|---|
| 1 | Hero (`#home`) | 89 | 811 | White bg + full-bleed hero image at 20% opacity; 2-col text and rotated diamond photo grid; pause/play button top-right |
| 2 | About intro strip (`Excellence in Engineering`) | 1000 approx | ~158 | Centered eyebrow `ABOUT US`, H2, 4-line paragraph, max-width ~700px, white bg |
| 3 | Featured Services | 1158 | 776 | Muted `#f5f5f5`; centered H2 + subtitle; 4×2 grid of 302×240 white cards with icon tiles overlapping top edge; red `Explore More` pill buttons |
| 4 | Latest Insights | 1934 | 626 | White; 3 blog cards with 16:9 photos, title, 2-line excerpt, calendar date, red `Read More` button |
| 5 | What Our Clients Say | 2560 | 534 | Muted `#f5f5f5`; centered heading/intro; one wide white rounded testimonial card with portrait, quote icon, italic quote, name/role; arrows and 3 dots |
| 6 | Our Clients | 3094 | 441 | White; centered heading/intro; horizontal slick carousel of logo cards with border/shadow, captions under logos; arrows at sides |
| 7 | Join Our Team | 3535 | 672 | Transparent with red-tinted diagonal gradient; centered heading/paragraph; 3 white cards with pale red icon squares, headings and lists; red CTA `Explore Open Positions` |
| 8 | Contact Us | 4207 | 768 | White; centered heading/intro; `Send Us a Message` form left with grey-filled inputs and full-width red submit; right stack of contact methods with pale icon squares + address |
| 9 | Footer | 4975 | 417 | Black bg with dark-red maroon texture image at 50% opacity; 4 columns Solutions/Company/Legal/Newsletter, social icons, copyright, theme moon and credit |

Total desktop document height: **5,392px at 1440px**, **5,572px at 1920px**, and **10,708px at 390px** (nearly 2× the desktop length; 12.7 mobile viewport heights at 844px).

---

## 4. Photographic & imagery treatment

- **High-resolution source photos:** WebP service images (`1903×980`, `1920×1080`, `2953×2088`, `1024×731`, etc.) and Cloudinary blog imagery (`2048×2048` etc.) are used across cards and heroes. All images loaded natively; no broken images observed.
- **Hero:** large generator/industrial photo as faded full-bleed background (computed opacity `0.2`) over white, producing a high-key pastel wash; plus **seven rotated photo tiles** arranged as a 3×3 minus two corner cells, rotated `-45deg` as a group with each tile counter-rotated `45deg`, rounded `24px`, varying scale/rotation/z-index, drop shadows. Tiles include equipment, control rooms, cables, workers' hands/people. Hovering a tile reveals a centered label overlay (`scale-0` → `scale-100`) on translucent background; carousel labels (e.g. `Diesel Generators`) appear on the active tile.
- **Human presence:** Damaan uses engineers/technicians/people in hero imagery (laptop/white shirt person, hands, workers), job/team imagery, and testimonial headshots. This is the opposite of AMET's no-generic-people preference; do not reuse or imitate the people-based imagery.
- **Product/card imagery:** Card photos are cropped to wide 16:9-ish frames; product listing photos are studio/cut-out imagery on light backgrounds; product detail uses isolated equipment on white card; client logos sit in white bordered cards on white/grey.
- **Background texture:** Footer uses `images/bg2.webp` stretched full-bleed behind black at `opacity: 50%`, creating a dark maroon brushed/marbled texture with light grey text. Hero background in dark mode reveals darker photo contrast.
- **Image framing:** blog cards image fills top of card, no rounding on image itself but card clips via overflow/rounded; product images plain white; hero tiles bold rounded geometry offset against otherwise conventional cards.
- **Rights:** all Damaan imagery is third-party/proprietary client asset; reference screenshots are for internal study only, not for extraction or reuse.

---

## 5. Component patterns & interactive details

### 5.1 Buttons / CTA language

- **Primary:** solid `#dc2626`, near-white `#fef2f2` text, `40px` height, `0 32px` padding, `6px` radius, subtle shadow, label `14px`/500, optional arrow icon (`↗` or arrow-right in links). Hover: class pattern `hover:bg-primary/90`, hover scale `1.05`.
- **Secondary:** white fill, `#e5e5e5` border, black text, `6px` radius, same height/padding, `shadow-sm`; e.g. `Get a Quote`.
- **Pill category tags:** pale rose background, red bold `12–14px` text, `4px 16px` padding, `6px` radius (e.g. hero `DIESEL GENERATORS`, page hero eyebrow).
- **Card action pills:** red `Explore More ↗` / `Read More →` / `Request Quote` / `View Details`, 32–40px tall, rounded 6px–999px depending on section (screenshot pills appear pill-ish ~999px radius on cards; buttons measured 6px in hero; treat as mixed 6px/pill variants).
- **Text/back links:** red `Back` with left arrow on product detail; red section headings in inner pages.

### 5.2 Cards & icon tiles

- **Featured services:** 302×240px white cards on `#f5f5f5`; `12px` radius; subtle/no shadow at rest; heading left 18px/600; body grey 14px; 4px grid gap 24px. At top center/right of each card a ~56px gradient rounded-square icon tile sits half-outside the card, with white line icon. Hover on a card fills the entire card red, text turns white and the `Explore More` button inverts to white fill/red text (see `hover-featured-service-card-1440.png`).
- **Blog cards:** white rounded cards, top image (16:9), title ~18px bold, grey excerpt, small calendar icon + date (`Oct 9, 2025`, `Mar 14, 2025`), red `Read More →` button bottom right/left.
- **Testimonial card:** wide white rounded card (`~965px` wide in 1440), soft shadow, left square-ish portrait photo, pink quote glyph, italic dark quote, bold name and grey role; height grows slightly for longer quote (section 534px → 562px on slide 3).
- **Client cards:** white bordered cards ~130px wide with logo centered and caption below; slick track shows 8 cards at 1440, 2 visible at mobile.
- **Career cards:** pale translucent/white cards on soft red gradient, pale-rose icon tile top-left, bold heading and bullet/number list, small inline text.
- **Sidebar navigation (inner pages):** 280px wide pale-rose column from banner bottom to footer, items 16px, active item lighter rose with red left border and red text. On mobile the sidebar becomes a stacked list above content.
- **Content cards on detail pages:** white bordered rounded box with pale-rose header strip and light border; inner subcards on pale rose with borders.

### 5.3 Forms

- Inputs/textarea: light grey `#f5f5f5` fill, subtle border, ~40px height, `6px` radius, placeholder grey `#9ca3af`-like; full-width stacked.
- Contact page: full-width red `Send Message` button; map in rounded card right; three top contact cards (pale grey `#f5f5f5` bg, red solid icon, bold label, grey value).
- Newsletter footer: white email input + red `Subscribe` button side-by-side; social icons below.
- Floating green WhatsApp button bottom-right on all pages; homepage chat widget also includes hidden chat footer/form in DOM but collapsed visually.

### 5.4 Sliders, animations & hover states

1. **Hero auto-slider:** rotates through service category slides (observed Diesel Generators → Inspection Services) on a crossfade/slide cycle of roughly 5.4s (measured content opacity transitioning around 6.8–7.8s after initial networkidle). Background image swaps at opacity 0.2 and content (eyebrow chip, H1, paragraph, two CTAs) transitions via Framer Motion opacity/translate. A pause/play icon button at hero top-right (x≈1410, y≈114 desktop; hidden/behind header on mobile) toggles auto-play. Screenshots include paused slide 1 (Diesel Generators) and slide 2 (Inspection Services).
2. **Hero entrance/motion:** Framer Motion animates hero content upward/sideways and diamond grid scale/rotate/fade on mount; section headings/cards elsewhere use `whileInView` reveal from `opacity:0` with `translateY(±20px)` to visible state when scrolled into view. Offscreen sections can remain hidden at scroll top until triggered.
3. **Testimonial carousel (custom React, not slick):** arrow buttons left/right (36×36px at x≈168 and x≈1236, y≈2865), three dot buttons (12px circles, active solid red, inactive red/30%). Clicking next or dot swaps quote/portrait/name; section height changes slightly with quote length.
4. **Clients logo slider:** `slick-slider` with `.slick-prev`/`.slick-next` arrows; track translates to the next group of logos; no dots observed. One card clipped at left in some states indicates continuous/carousel track.
5. **Featured service card hover:** fills solid red, text and link invert; icon tile remains gradient; transition classes (`duration-300`).
6. **Hero diamond tile hover:** image tile scales/rotates slightly (`hover:scale-105 hover:rotate-1 hover:shadow-2xl hover:z-10`) and reveals centered label overlay (`scale-0` to `scale-100`, 300ms).
7. **Button/link hover:** primary buttons scale to 1.05; nav links and footer links transition to primary red; dropdowns on hover.
8. **Theme toggle:** top-bar moon button toggles `dark` class on `<html>`; dark screenshot shows body bg `#0a0a0a`, dark header/hero scrim and light text; moon icon switches to sun. This is an interactive state worth noting for contrast testing, though AMET is not required to add dark mode.
9. **Mobile drawer motion:** Radix sheet slides in from right over overlay; content accordion expands inline with `+` rotating/expanding to sublinks; floating WhatsApp bubble stays above overlay.
10. **Scroll reveal capture note:** for full-page images, reveal states were forced to final visible values after scrolling so the full document is inspectable; viewport/fold/section captures show authentic triggered states.

---

## 6. Inner-page patterns

Common chrome: same two-row header, dotted page banner with centered title + subtitle, footer; inner pages use a two-column body from y≈256: pale-rose sidebar (≈280px wide, x≈80–360 at 1440) + white main content (x≈416–1320).

- **About (`/about`):** observed live page rendered banner `About DAMAAN`, sidebar links, but **blank main column** on both desktop and mobile. The populated content is at **`/about/intro`**: red `Introduction` heading, pale-rose-headed intro card (`DAMAAN, CUTTING-EDGE TECHNOLOGY LEADER IN PAKISTAN MARKET`) with paragraphs, 5 capability cards in 2-col grid (`Power Generators`, `Control Systems`, `Inspection Services`, `Consultancy Services`, `Building Accessories`), and a row of value chips (`Innovation`, `Reliability`, `Excellence`, `Sustainability`, `Customer-Centric`).
- **Power Generators services (`/power-generators/services`):** sidebar with 6 items; main `Our Services` red heading; large stacked cards each with pale-rose title strip and white body: Project Service; Maintenance Services (contains 2×2 pale-rose subcards: Repair and Overhaul, Operation and Maintenance Contracts (O&M), Annual Maintenance Contracts (AMC), Supply of Genuine Parts); Performance Optimization Services; Training Services; Energy Services. Paragraphs are long; cards stack tall on mobile (5,160px full height).
- **Inspection Services (`/inspection-services`):** observed live page similarly rendered banner + sidebar with **blank main column** in capture; treat `/control-systems/panels` or `/power-generators/services` as populated inner content examples.
- **Control Systems / HT & LT Panels (`/control-systems/panels`):** sidebar with 4 links (active HT / LT Panels); red heading `HT / LT Panels`; `About HT / LT Panels` card with paragraphs and bold inline phrases; `Our Product Range` card containing a 3-column × 2-row product grid (6 visible cards of 12 total across 4 pages): product image on light background, bold title, red `View Details` button; pagination bar with `Previous`, `Page 1 of 4`, `Next`. Mobile stacks cards; full height 4,838px.
- **Product detail (`/product/ats-amf-panel`):** banner title `Synchronization Panels`; `← Back` red link; top 2-col: left product photo in white card with shadow (tall cabinet image), right H3 `ATS / AMF Panel`, pale-rose category chip `Synchronization Panels`, grey description, red `Request Quote` button; below: ghost segment tabs `Applications` | `Features`, bordered white content panel with heading `Applications` / helper text and red chevron bullet list (5 bullets). No pricing, stock, specs table or cart; CTA routes to contact/quote.
- **Contact (`/contact-us`):** banner `Get in Touch`; 3 pale-grey contact cards in a row (red telephone/mail/pin icon, bold label, grey value); below, left `Send Us a Message` heading + intro + vertical form (Name, Email, Contact Number, Subject, Message, full-width red submit); right large embedded Google Map with rounded corners and location pin/card; WhatsApp bubble intersects map edge; mobile stacks cards/form/map (2,894px).

---

## 7. Responsive behaviour

- **Breakpoints observed via Tailwind classes/behaviour:** base mobile; `sm` 640px (2-col service/blog cards, typography step-up); `md` 768px (section padding 24→48px, footer inner grid); `lg` 1024px (hero 2-column grid, 4-col services); `xl` 1280px (full horizontal nav vs hamburger; footer 4-col layout). No custom arbitrary breakpoint beyond these detected.
- **Navigation:** desktop dropdown hover panels become a right-side drawer with tap-to-expand accordions below 1280px.
- **Typography scaling:** hero H1 36→30px, line-height 40→37.5px; H2 30→24px, line-height 36→32px (hero/body copy 18→16px, line-height 28→24px). Section padding 48→24px for most home bands (`Contact` stayed 48px mobile in computed styles).
- **Home layout:** featured service grid 4 cols → 2 cols (`sm`) → 1 col (mobile) with 358×200 cards; testimonials card shrinks to container width (358px), arrows/dots remain; client slider shows ~2 cards; Join cards single column; contact section stacks.
- **Page length:** desktop 5,392px at 1440 vs mobile 10,708px at 390. Large contributors: Featured Services 2,337px, Latest Insights 1,595px, Join Team 1,485px, Contact 1,409px, Footer 1,014px.
- **Mobile issues to avoid copying:** hero grid diamond collage pushes total hero section to 992px, so on a 844px viewport only the top of the collage is visible; some page sections remain very long; a 4px initial horizontal overflow (`scrollWidth 394` vs `clientWidth 390`) was observed on first load before scrolling/settling, though screenshots at 390 capture the viewport; `/about` has an empty main column on mobile and desktop; `/styles.css` 404 console error is present from a leftover HTML link.
- **Touch targets:** many controls are 32–36px high (nav items 32px, mobile menu rows 32px, arrows 36px), below typical 44px recommendation — an accessibility contrast lesson for AMET.

---

## 8. Technical observations

- **Stack signatures:** React/Vite bundle (`assets/index-*.js`, `assets/index-*.css`), Tailwind CSS utility classes (including custom `container`, shadcn/ui-style tokens: `--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent`, `--border`, `--radius`), Radix UI dialog/accessibility attributes (`aria-haspopup`, `data-state`), Framer Motion inline `style="opacity:…; transform:…; will-change: transform;"`, `slick-carousel` for client logos, Lucide React icons, Google Maps embed on contact page, floating WhatsApp/chat widget component (`styles-module_*` classes), Google Fonts Roboto link (font unloaded in capture environment).
- **Header scroll behaviour:** only the 32px nav row is sticky via `sticky top-0 z-30`; top utility row scrolls away.
- **Console/network:** every page logged one console error: `Refused to apply style from 'https://www.damaan.com.pk/styles.css' because its MIME type ('text/html') is not a supported stylesheet MIME type...`. No broken image responses; all 136 images on home had natural width > 0 after load. No failed same-origin network responses.
- **Source hierarchy:** home DOM has `main > div.min-h-screen > div (topbar) + header + div (sections) + footer + floating widget`. Animations/reveal elements are inside content wrapper rather than direct `<main>` children; full-page capture tooling must handle inline reveal styles anywhere inside `main` (excluding hero and slick tracks).

---

## 9. Transferable principles for AMET (do not copy)

**Useful principles worth adapting in AMET's own identity:**
1. Make the **seven top-level destinations immediately visible** with service/product submenus grouped by buyer-recognised categories; use concise dropdown panels with clear link labels.
2. Give equipment and services **separate but cross-linked paths**: category cards → category/product listing → product detail with applications/specs/quote action.
3. Show **photographic context early** on the homepage and prove capability with real (for AMET: client-approved original) imagery. Never label stock as AMET work.
4. Keep the **sticky navigation slim** and contact routes persistent (AMET already has phone/WhatsApp mobile bar; preserve that instead of a floating chat bubble only).
5. Use **structured tabs/blocks for applications and scope** on product/service detail pages so commercial buyers can scan technical fit quickly.
6. Provide clear **category overview cards**, then substantial detail beneath; keep breadcrumb/back paths obvious.
7. Offer **multiple contact modes** (form/quote, phone, WhatsApp, map) and structured footer navigation, but keep AMET's footer concise and four-column with no repeated CTA walls.
8. Make scroll/interaction states deliberate (hover feedback, carousel controls, pause control for auto-motion) and respect reduced-motion.

**Do not copy:**
- Damaan's red/black colour identity, logo, typography pairing/asset, rounded card icon-tile style, diamond hero collage, dotted page banners, textured maroon footer or exact layouts.
- Damaan photography (especially workers/people/portraits), client logos, client names, testimonials, certifications, years/counts/claims, project/case content or product models/specs.
- Its overly long mobile page (~10.7k px), small touch targets (32–36px rows), auto-moving hero without always-visible control, blank `/about` state or 404 CSS console error.
- Any code, SVG/icon sets, CSS values or markup lifted directly from the site.

---

## 10. Capture method & caveats

- **Tooling:** Playwright Core + local Chromium headless shell; HTTP errors ignored only for TLS certificate chain of the public site; full JS/CSS/media execution; network idle wait; scroll-through at 520–560px steps; image load wait; scroll back to top.
- **Hero stability:** In the hero, an auto-playing slider crossfades every ~5.4s. For stable captures the pause control was invoked programmatically; the mobile pause button is behind/overlapped in normal hit-testing, so programmatic `.click()` via DOM was used and then waited until hero title/chip opacity reached 1. Hero slide 1/2 interaction captures were taken by pausing, resuming to next slide, pausing again.
- **Reveal states:** Content below the fold starts at inline `opacity:0` and `translateY(±20px)` until scrolled into view (Framer Motion). Full-page captures were taken after scrolling through and forcing remaining offscreen reveal inline states to their final visible values (`opacity:1`, no transform) so each full page shows all sections. Individual section screenshots were taken scrolled into view. Viewport/fold captures reflect natural first-load states.
- **Mobile initial overflow:** Before scrolling, `/` measured 394px scroll width at 390px viewport; after settle it measured 390px. The capture remains a 390px-wide viewport (`home-mobile-390-*.png` exactly 390px wide).
- **About & Inspection Services blank main:** observed live twice during probe and capture; `/about/intro` was added to provide the intended About content. No DOM injection was used to fabricate missing content.
- **Fonts:** Roboto from Google Fonts is requested in HTML but remained unloaded in the capture browser (`document.fonts` statuses `unloaded`), so rendered type is the `ui-sans-serif, system-ui` fallback stack. Measurements correspond to that rendered state.
- **Screenshot inventory:** `67` PNGs, originals only (no resizing/compression/watermarking), listed with dimensions/captions in `screenshots-manifest.json` and rendered in `index.html`.
- **Rights:** internal design research only. Do not publish this branch into main or reuse any Damaan asset/copy/identity in the AME website.
