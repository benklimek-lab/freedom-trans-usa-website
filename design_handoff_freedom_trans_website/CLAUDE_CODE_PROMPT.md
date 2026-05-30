# Claude Code Prompt — Build the Freedom Trans USA Website

Copy everything in the fenced block below and paste it into **Claude Code**, run from the
folder that contains this design bundle (the `index.html`, `site/`, `styles/`, and `assets/`
files, plus this `design_handoff_freedom_trans_website/` folder).

> Before you start: decide how forms should work. The prompt assumes **Formspree** for speed
> (no backend). If you'd rather send via your own API + email, or push to a CRM/TMS, say so
> and adjust Step 7.

---

```
You are building the production website for Freedom Trans USA, an asset-based 3PL trucking
and logistics company. This folder contains a complete, high-fidelity DESIGN PROTOTYPE built
in HTML + in-browser React (Babel). Your job is to faithfully recreate that design as a real,
production-grade website — not to ship the prototype as-is.

READ FIRST
- Read design_handoff_freedom_trans_website/README.md in full. It documents the page map,
  components, design tokens, interactions, and what is static vs. needs a backend.
- Read styles/colors_and_type.css and styles/site.css for the exact tokens, base type
  classes, keyframes, mega-menu styles, and responsive breakpoints.
- Read index.html and every file in site/ to understand layout, copy, and behavior. Treat
  these as the source of truth for visual design, spacing, copy, and interactions.
- The pages in ship/ and mode/ are data-driven from site/pages/leaf.jsx — recreate them as
  ONE dynamic route each, backed by a data file.

TECH STACK
- Next.js (App Router) + React + TypeScript.
- Tailwind CSS. Port the design tokens from colors_and_type.css into tailwind.config (colors,
  fontFamily, fontSize, spacing, borderRadius, boxShadow). Keep CSS custom properties too if
  it's faster — the prototype already uses them.
- lucide-react for icons.
- Fonts via next/font/google: Montserrat (display, 500/600/700/800), Inter (body, 400/500/600),
  Roboto Condensed (stats, 400/700).
- Do NOT include the Babel runtime, and do NOT port tweaks-panel.jsx — it is a design-time tool.

WHAT TO BUILD (match the prototype pixel-faithfully)
1. Project scaffold: Next.js + TS + Tailwind + ESLint/Prettier. Set up the fonts and global
   CSS (reset, keyframes for fade/pulse/dash, the .ft-* base classes ported to Tailwind
   @layer or globals.css). Recreate the responsive breakpoints (1024/920/860/560).
2. Design tokens: navy #0B1F3A, navy-900 #081729, navy-700 #14304f, red #CC0B18,
   red-700 #A50914, steel-blue accent #4E82C0 / #3A6399, slate #475569, steel #64748B,
   line #E2E8F0, line-strong #CBD5E1, light #F8FAFC, light-200 #F1F5F9, muted-on-navy #AFC0D6.
   Radii 2/4/6/10. Navy-tinted shadows (see README). Motion 220ms cubic-bezier(.22,.61,.36,1),
   fade + rise on scroll-in, NO parallax/bounce.
3. Shared chrome as components:
   - MegaHeader: navy utility bar (constant height — never resize the sticky header on scroll;
     only add a subtle shadow) + white sticky nav with the color logo, a hover mega-menu
     (Shippers = two-column "What We Ship / How We Ship"), and a mobile burger → accordion sheet.
   - SiteFooter: newsletter signup, link columns, certifications row, social SVG icons,
     DOT/MC line, white-knockout logo on navy.
   - QuoteModal (multi-step) + a global "open quote" context/provider so any "Request a Quote"
     button opens it (the prototype dispatches an ft-open-quote event).
   - Reusable atoms (Button variants, Eyebrow, Reveal via IntersectionObserver, Section, Head)
     and blocks (SplitImage, FeatureCards, StatRow, CTABand, RelatedGrid, Prose, BrandBanner,
     PageBanner).
4. Routes — recreate every page from the README's route table:
   /, /about, /history, /core-values, /community, /shippers, /carriers, /technology,
   /careers, /drivers, /drivers/apply, /news, /contact, /quote, plus dynamic /ship/[slug]
   and /mode/[slug] (8 each) generated from a typed data file. Keep all copy from the prototype.
5. Homepage: build section-by-section to match site/app.jsx composition — emblem hero
   (winged logo LEFT, text RIGHT, gradient + faint diagonal texture), Recognitions, TrustBar,
   ShipperCarrier, Services, WhyFreedom, Process, Fleet, Technology, Safety, Industries,
   Coverage (port the SVG dot-map + animations as-is), BrandBanner, Testimonials,
   CarrierCallout, News, FinalCTA, SiteFooter.
6. Scroll-reveal: reusable Reveal component (IntersectionObserver, fade + translateY, staggered
   by a delay prop). Respect prefers-reduced-motion.
7. FORMS — make these actually submit (they are fake-submit in the prototype): the Quote modal,
   /quote, /contact, /drivers/apply, and the newsletter. Use Formspree (one form per endpoint)
   OR a Next.js route handler that emails via Resend. Add client + server validation, loading
   state, success state (match the prototype's success UI), and error handling. Spam-protect
   (honeypot + basic rate limit).
8. Images: keep the logos in assets/ (freedom-logo-2026-color.png, -white.png,
   freedom-eagle-2026-color.png as favicon, freedom-wing-2026-color.png). Photography in the
   prototype is Unsplash placeholders (URLs in IMG in site/ui.jsx) — wire them through
   next/image with a config that allows images.unsplash.com, and leave clear TODO markers so
   the client can swap in real fleet photos. Same for placeholder stats and the DOT/MC numbers.
9. SEO + meta: per-page title/description/OpenGraph, JSON-LD LocalBusiness (Freedom Trans USA,
   905 Grove Street, Gainesville, GA 30501, 678-207-0710), sitemap.xml, robots.txt, favicon.
   Add an analytics placeholder (e.g. GA4 / Plausible) gated behind an env var.
10. Accessibility: semantic landmarks, focus-visible states, alt text, color-contrast checks,
    keyboard-operable mega-menu and modal (focus trap + Esc to close).

DELIVERABLES
- A running `npm run dev` Next.js app that visually matches the prototype across desktop,
  tablet, and mobile.
- A README with setup, the env vars needed (form provider keys, analytics), how to swap
  photos/stats, and deploy steps for Vercel (or Netlify).
- A short list of TODOs for the client: real photography, real stats, DOT/MC numbers, form
  provider credentials, Track-Freight integration, and (optional) a CMS for News.

WORK INCREMENTALLY: scaffold + tokens + chrome first, get the homepage pixel-matching, then
inner pages, then the dynamic leaf routes, then wire forms, then SEO/a11y/deploy. After each
milestone, run the dev server and visually diff against the corresponding prototype HTML file.
```

---

## After Claude Code finishes
1. **Create the form endpoints** (Formspree forms or Resend API key) and put the keys in
   `.env.local`.
2. **Swap placeholders:** real fleet/terminal/driver photos, real stats, real USDOT/MC numbers,
   real email/social links.
3. **Deploy** to Vercel/Netlify and point `freedomtransusa.com` at it (HTTPS auto).
4. **Phase 2 (optional):** Track-Freight integration, shipper/carrier portals, a CMS for News.
