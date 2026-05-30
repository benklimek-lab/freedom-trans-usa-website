# Handoff: Freedom Trans USA — Marketing Website

## Overview
A complete, multi-page marketing website for **Freedom Trans USA**, an asset-based 3PL
trucking & logistics company. The design is an authoritative, premium "American
transportation authority" brand built on deep navy, vivid freedom-red, white, and a
steel-blue accent. It includes a homepage plus ~30 inner pages (About cluster, Shippers,
Carriers, Technology, Careers, Drivers + application, News, Contact, Quote, and 16
service/industry leaf pages), a mega-menu header, a multi-step quote modal, scroll-reveal
animations, a custom SVG coverage map, and contact/quote/driver/newsletter forms.

## About the Design Files
The files in this bundle are **design references created in HTML + in-browser React (Babel)**.
They are prototypes that show the intended look, layout, copy, and behavior — **not
production code to ship as-is**. The current build transpiles JSX in the browser via Babel,
which is great for design iteration but **not** acceptable for production (slow load, no SEO,
no build step).

**Your task:** recreate these designs in a real, production codebase using its established
patterns. If no codebase exists yet (this is greenfield), scaffold a modern framework
(recommendation below) and rebuild the pages there, porting the design tokens and components
faithfully. Treat the HTML/JSX as the source of truth for **visual design, layout, spacing,
copy, and interactions**.

## Fidelity
**High-fidelity (hifi).** Colors, typography, spacing, shadows, radii, hover/active states,
and interactions are final and intentional. Recreate the UI pixel-faithfully. The exact
design tokens are listed below and defined in `styles/colors_and_type.css`.

## Recommended Production Stack
- **Framework:** Next.js (App Router) with React + TypeScript — gives SSR/SSG for SEO, a
  real build, file-based routing that maps cleanly to the existing page structure, and easy
  deploy to Vercel/Netlify. (Astro is an excellent alternative if you prefer mostly-static.)
- **Styling:** Tailwind CSS with the tokens below mapped into `tailwind.config`, OR plain CSS
  variables (the prototype already uses CSS custom properties — they port 1:1).
- **Icons:** `lucide-react` (the prototype uses Lucide).
- **Fonts:** Montserrat, Inter, Roboto Condensed via `next/font` (Google Fonts).
- **Forms:** a form backend — Formspree/Basin/Netlify Forms for the fast path, or a custom
  API route + email (Resend/SendGrid) / CRM webhook for full control.
- **Hosting:** Vercel, Netlify, or Cloudflare Pages on the real domain with HTTPS.

## Page / Route Map
Map each HTML file to a route. Shared chrome (header/footer/quote modal) wraps every page.

| Route | Source file | Notes |
|---|---|---|
| `/` | `index.html` + `site/app.jsx` | Homepage. Hero (4 variants; **emblem** is default), trust bar, shipper/carrier split, services, why-us, process, fleet, technology, safety, industries, coverage map, brand banner, testimonials, carrier callout, news, final CTA (inline quote form) |
| `/about` | `about.html` + `site/pages/about.jsx` | Who we are + winged-logo emblem |
| `/history` | `history.html` | Timeline |
| `/core-values` | `core-values.html` | Value cards |
| `/community` | `community.html` | Giving back |
| `/shippers` | `shippers.html` | Mode + commodity link grids |
| `/carriers` | `carriers.html` | Carrier setup steps |
| `/technology` | `technology.html` | Tech feature grid |
| `/careers` | `careers.html` | Open roles list |
| `/drivers` | `drivers.html` | Recruiting + pay stats |
| `/drivers/apply` | `driver-application.html` | Driver application form |
| `/news` | `news.html` | Article grid (featured + cards) |
| `/contact` | `contact.html` | Contact form + info |
| `/quote` | `quote.html` | Full quote request form |
| `/ship/<commodity>` | `ship/*.html` (8) | Food & Beverage, Automotive Parts, Manufacturing, Pharmaceuticals, Healthcare, Construction Materials, Retail & Consumer, Electronics. All generated from one template (`site/pages/leaf.jsx`) + per-page data |
| `/mode/<service>` | `mode/*.html` (8) | Full Truckload, LTL, Flatbed & Open Deck, Refrigerated, Temperature Control, Expedited, Power Only, Port Drayage. Same leaf template |

The leaf pages (`ship/*`, `mode/*`) are **data-driven** — one component, 16 data objects.
Recreate as a single dynamic route (`/ship/[slug]`, `/mode/[slug]`) backed by a data file.

## Shared Components (in `site/`)
- **`ui.jsx`** — atoms: `Icon` (Lucide wrapper), `Reveal` (IntersectionObserver fade+rise),
  `Eyebrow`, `Button` (variants: primary/secondary/ghost/ghost-light/link), `Section`,
  `Head`. Also the `IMG` map (placeholder photo URLs) and `LINKS` route map.
- **`chrome.jsx`** — `MegaHeader` (navy utility bar + white sticky nav, mega-menu dropdown
  for Shippers, mobile sheet), `PageBanner` (inner-page hero with breadcrumbs).
- **`footer.jsx`** — `SiteFooter` (newsletter, link columns, certs, social SVGs).
- **`blocks.jsx`** — reusable page blocks: `SplitImage`, `FeatureCards`, `StatRow`,
  `CTABand`, `RelatedGrid`, `Prose`, `BrandBanner`.
- **`hero.jsx`** — 4 hero variants: **emblem** (default; winged logo + tagline), cinematic,
  split, centered. Plus `TrustBar`, `Recognitions`.
- **`services.jsx`** — `Services` (6 mode cards), `WhyFreedom`.
- **`process-fleet.jsx`** — `Process` (4-step band), `Fleet`.
- **`safety-industries.jsx`** — `Safety`, `Industries` (image cards).
- **`coverage.jsx`** — `Coverage`: a self-contained **SVG dot-map of the US** with glowing
  hubs and animated lanes. Pure SVG/JS, no dependency — port as-is.
- **`proof-carrier.jsx`** — `Testimonials`, `CarrierCallout`.
- **`extras.jsx`** — `ShipperCarrier`, `Technology`, `News`.
- **`cta-footer.jsx`** — `FinalCTA` (homepage inline quote form).
- **`quote.jsx`** — `QuoteModal` (multi-step) + `QuoteHost` (listens for a global
  `ft-open-quote` event; any "Request a Quote" button fires `openQuote()`).
- **`app.jsx`** — homepage composition + a **Tweaks** dev panel (design-time only —
  **remove in production**).

## Design Tokens (from `styles/colors_and_type.css`)
**Colors**
- Navy (primary): `#0B1F3A` · navy-900 (footers/depth): `#081729` · navy-700 (raised): `#14304f`
- Freedom Red (action): `#CC0B18` · red-700 (hover/press): `#A50914`
- Steel-blue accent (eyebrow ticks, hairlines, icons-on-navy, map): `#4E82C0` · pressed `#3A6399`
- Slate (secondary text): `#475569` · Steel (muted/icons): `#64748B`
- Hairline border: `#E2E8F0` · stronger divider: `#CBD5E1`
- White `#FFFFFF` · light section bg `#F8FAFC` · card-hover `#F1F5F9`
- Muted text on navy: `#AFC0D6`

**Typography**
- Display/headings: **Montserrat** 700/800, letter-spacing -0.02em, Title Case
- Body: **Inter** 400/500/600, line-height 1.6–1.65
- Stats/numbers: **Roboto Condensed** 700 (industrial dashboard feel)
- Scale: display `clamp(48px,6vw,76px)` · h1 `clamp(40px,4.4vw,56px)` · h2 `clamp(30px,3.2vw,40px)`
  · h3 22px · h4 18px · body 17px · body-lg 19px · small 14px · stat `clamp(44px,5vw,64px)`
  · eyebrow 13px UPPERCASE, 0.18em tracking, red text with a steel-blue tick before it

**Spacing / layout**
- 8pt scale (4/8/12/16/24/32/48/64/96/128). Section padding `--section-y: clamp(64px,9vw,128px)`.
  Content max-width **1280px**. Gutter `clamp(20px,5vw,80px)`.

**Radii (squared = authority):** xs 2 · sm 4 · md 6 · lg 10 · pill 999

**Shadows (navy-tinted, never gray-black):**
- sm `0 1px 2px rgba(11,31,58,.06), 0 1px 3px rgba(11,31,58,.08)`
- md `0 4px 12px rgba(11,31,58,.08), 0 2px 4px rgba(11,31,58,.06)`
- lg `0 18px 40px rgba(11,31,58,.16), 0 6px 12px rgba(11,31,58,.08)`
- navy `0 24px 60px rgba(8,23,41,.45)`

**Motion:** `220ms cubic-bezier(.22,.61,.36,1)`, fades + 8–18px rise on scroll-in. No
parallax/bounce. Cards lift `translateY(-4px)` into shadow-lg on hover; images scale 1.04–1.06
inside clipped frames.

## Interactions & Behavior
- **Mega-menu:** hover (desktop) opens a white dropdown; Shippers shows a two-column
  "What We Ship / How We Ship" grid. Mobile = burger → full-height accordion sheet.
- **Sticky header:** constant height; only a subtle shadow appears on scroll (do **not**
  resize the header — that caused a layout bounce that was deliberately removed).
- **Quote flow:** every "Request a Quote"/"Get a Quote" button opens the multi-step
  `QuoteModal`. The homepage final CTA and `/quote` also have full inline forms.
- **Scroll reveals:** IntersectionObserver, fade + rise, staggered by `delay`.
- **Coverage map:** animated SVG (pulsing hubs, dashed moving lanes).
- **Forms (currently fake-submit — must be wired):** Quote modal, `/quote`, Contact,
  Driver Application, Newsletter. Each shows a success state today; connect to a real backend.
- **Responsive:** breakpoints at 1024 / 920 / 860 / 560 px (see `styles/site.css`).

## What's Static vs. Needs a Backend
**Static / pure front-end (port directly):** all layouts, mega-menu, hero variants, scroll
reveals, coverage map, quote modal UI, testimonials, news cards.

**Needs backend / 3rd-party service (currently demo only):**
1. **Forms** — Quote (modal + `/quote`), Contact, Driver Application, Newsletter. Wire to a
   form provider or API route; send email + (optionally) push to CRM/TMS.
2. **Track Freight** — header link is a placeholder; integrate your TMS/visibility provider.
3. **News/Insights** — currently hard-coded; optionally back with a CMS (Sanity/Contentful)
   or MDX.
4. **Login/portals** — not present (removed earlier). Add later if you want shipper/carrier
   portals (auth + DB).

## Assets
- **Logos (in `assets/`):** `freedom-logo-2026-color.png` (eagle-roundel lockup, header),
  `freedom-logo-2026-white.png` (white-knockout, footer/dark), `freedom-eagle-2026-color.png`
  (favicon), `freedom-wing-2026-color.png` (winged eagle-over-truck, hero + brand banner).
  These were extracted (background removed) from the client's uploaded JPGs. **Replace with
  official vector/SVG versions when available.**
- **Photography:** all photos are **Unsplash placeholders** (URLs in `IMG` in `site/ui.jsx`).
  Swap for real Freedom Trans fleet/terminal/driver photography before launch.
- **Stats / DOT-MC numbers** (e.g., "100+ Years", "USDOT 0000000", "MC 000000") are
  illustrative placeholders — replace with real values.

## Files
- `design_handoff_freedom_trans_website/gallery.html` — **open this first** for a live visual
  index of every page (scaled previews + links). Use it as your screenshot/reference board.
- `index.html` and the ~30 page HTML files (root, `ship/`, `mode/`)
- `site/*.jsx` — all components (see list above)
- `styles/colors_and_type.css` — design tokens + base type classes (port verbatim)
- `styles/site.css` — base reset, keyframes, mega-menu styles, responsive breakpoints
- `assets/*` — logos
- `tweaks-panel.jsx` — design-time tweak panel (do **not** ship)

## Build Checklist (suggested order)
1. Scaffold Next.js + TS + Tailwind; load the three Google fonts; port tokens into the theme.
2. Build shared chrome: `MegaHeader`, `SiteFooter`, `QuoteModal` + a global open-quote context.
3. Port atoms (`Button`, `Eyebrow`, `Reveal`, `Section`, `Head`) and reusable blocks.
4. Build the homepage section-by-section; then the inner pages; then the two dynamic leaf
   routes from a data file.
5. Wire all forms to your chosen provider; add success/error states + validation.
6. SEO: per-page `<title>`/meta/OG, sitemap, robots, favicon (already designed), structured
   data (LocalBusiness). Add analytics.
7. Swap placeholder photos, stats, and DOT/MC numbers for real content.
8. Accessibility pass (focus states, alt text, contrast, keyboard nav) and deploy.
