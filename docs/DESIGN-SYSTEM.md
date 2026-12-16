# Distinct Contracting: Design System v3, "Lakeshore Monograph"

For the coding agent rebuilding www.distinctcontract.com. Follow it exactly. Where it is silent, choose restraint.

**Direction in one line:** an architectural monograph for a Holland, MI developer and its builder. Basalt-dark and pure-white sections, one copper accent, a contemporary grotesk at display size, drawing-sheet mono labels, and photography carrying the luxury.

**Hard rules (from the owner):**
- Luxurious yet minimal.
- No off-white, cream, beige or "tinted" warm backgrounds. Backgrounds are only #FFFFFF or the dark tokens below.
- Never use Manrope, Cormorant Garamond, Instrument Serif or Inter Tight (current and old fonts). Delete their @font-face rules and stop loading /fonts/manrope*, /fonts/cormorant*.
- No license number, no phone number. Dennis appears by first name only, as owner of Walters. Sage and Dennis are never called co-owners.
- Walters is "licensed and insured" and self-performs everything except plumbing and electrical, which licensed partners handle.
- Contemporary and distinctive, not template-looking.

---

## 1. Tokens

```css
:root {
  /* color: dark */
  --basalt: #0D0E0E;      /* primary dark background */
  --carbon: #17191A;      /* raised dark surface, cards on dark, footer */
  --graphite: #2A2D2F;    /* dark hairlines, input borders on dark */
  /* color: light */
  --white: #FFFFFF;       /* the ONLY light background */
  --ink: #0D0E0E;         /* headings on white */
  --text: #2B2F31;        /* body on white (14.0:1) */
  --steel: #6B7276;       /* muted text on white (4.9:1, AA) */
  --hairline: #E3E6E8;    /* 1px rules on white (cool gray, decorative only) */
  --mist: #C9CED1;        /* body/muted text on dark (12:1) */
  --frost: #F4F6F7;       /* text/headings on dark; NEVER a background */
  /* accent: copper, one per view, sparingly */
  --copper: #B4643A;      /* large display accents, rules, icons on white (3.6:1: large text/graphics only) */
  --copper-text: #9A5230; /* copper for small text/links on white (5.8:1) */
  --copper-dark: #E0935F; /* copper on basalt (7.9:1) */
  /* status */
  --neon: #39FF6A;        /* ONLY the waitlist counter (kept from current site) */
  --ok: #2F7D4F; --error: #B3261E;
  --focus: #E0935F;       /* focus ring on both themes: 2px solid + 2px offset */

  /* type */
  --font-display: "Bricolage Grotesque", "Helvetica Neue", Arial, sans-serif;
  --font-text: "Hanken Grotesk", "Helvetica Neue", Arial, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;

  /* fluid type scale (min 360px viewport, max 1440px) */
  --t-mega: clamp(3.25rem, 1.6rem + 7.4vw, 8.5rem);   /* home hero only, 52 to 136px */
  --t-h1:   clamp(2.75rem, 1.8rem + 4.2vw, 5.5rem);   /* 44 to 88 */
  --t-h2:   clamp(2.125rem, 1.5rem + 2.8vw, 4rem);    /* 34 to 64 */
  --t-h3:   clamp(1.5rem, 1.2rem + 1.3vw, 2.25rem);   /* 24 to 36 */
  --t-h4:   clamp(1.1875rem, 1.1rem + .4vw, 1.4375rem);/* 19 to 23 */
  --t-lead: clamp(1.1875rem, 1.05rem + .6vw, 1.5rem); /* 19 to 24 */
  --t-body: 1.0625rem;  /* 17px */
  --t-small: .9375rem;  /* 15px */
  --t-label: .75rem;    /* 12px mono labels, uppercase, +0.14em */

  /* spacing (4px base) */
  --s-1: .25rem; --s-2: .5rem; --s-3: .75rem; --s-4: 1rem; --s-5: 1.5rem; --s-6: 2rem;
  --s-7: 3rem; --s-8: 4rem; --s-9: 6rem; --s-10: 8rem; --s-11: 12rem;
  --section-y: clamp(5rem, 3rem + 8vw, 11rem);
  --gutter: clamp(1.25rem, .6rem + 2.6vw, 3rem);
  --max: 90rem;          /* 1440 content */
  --measure: 38rem;      /* about 66ch body measure */

  /* shape */
  --r-0: 0; --r-1: 2px; --r-pill: 999px;  /* images square-cornered (0). inputs 2px. pills only for filter chips */
  /* elevation: almost none. shadows only on lightbox and floating mobile bar */
  --shadow-float: 0 18px 50px -12px rgba(0,0,0,.45);
  --shadow-menu: 0 8px 30px rgba(0,0,0,.18);

  /* motion */
  --ease-out: cubic-bezier(.2,.7,.1,1);
  --ease-inout: cubic-bezier(.65,0,.35,1);
  --d-fast: 180ms; --d-base: 320ms; --d-slow: 700ms; --d-reveal: 1100ms;
}
```

### Fonts (Google Fonts, self-host as woff2)
| Role | Family | Weights | Settings |
|---|---|---|---|
| Display (H1 to H3, numerals, nav overlay) | **Bricolage Grotesque** (variable, opsz 12 to 96) | 300, 400, 600 | Headings 400 with tracking -0.035em and line-height 0.95 (mega/h1) or 1.05 (h2/h3). Set `font-variation-settings:"opsz" 96` on display sizes. Light 300 for the mega hero. |
| Text (body, UI, buttons, forms) | **Hanken Grotesk** | 400, 500, 600 | Body 400 at 17px, line-height 1.65. UI/buttons 500. |
| Labels (eyebrows, sheet numbers, specs, captions meta) | **IBM Plex Mono** | 400, 500 | 12px, uppercase, letter-spacing 0.14em. |

Download from fonts.google.com (latin subset), put the files in /fonts/ with their OFL.txt, and add `<link rel="preload" as="font" type="font/woff2" crossorigin>` for the Bricolage variable file and Hanken 400. Use `font-display: swap` and a size-adjusted fallback (`@font-face{font-family:"Bricolage Fallback";src:local("Arial");size-adjust:104%;ascent-override:92%}`) to keep CLS under 0.05.

### Type rules
- One H1 per page. Headings in Bricolage 400 sentence case, never all-caps, never italic. Put emphasis in copper color on a single word, not italics.
- Body measure is at most var(--measure). Never justify text.
- Eyebrow above each H2: mono label with sheet number, e.g. `A-02 / BUILT BY WALTERS`.
- Numerals in stats use Bricolage 300 with tabular-nums at --t-h1.

## 2. Layout grid and breakpoints
- 12 columns, gutter = var(--gutter), container max var(--max) with side padding var(--gutter). Full-bleed elements escape the container.
- Breakpoints: **sm 480**, **md 768**, **lg 1024**, **xl 1280**, **2xl 1600**. Mobile-first min-width queries.
- Below md: 4 columns. md to lg: 8 columns. lg and up: 12 columns.
- Default text placement on lg+ is asymmetric: heading spans columns 1 to 7, body spans 2 to 7 or 8 to 12. Avoid centered paragraphs except in the CTA band.
- Section rhythm: padding-block var(--section-y). Sections alternate white and basalt; never two dark sections in a row except hero then trades.
- **Dimension rule** (signature divider, replaces plain <hr>): a 1px line with 7px end ticks and a centered mono label (e.g. `34'-0"` or `HOLLAND, MI · 42.79° N 86.11° W`). Build it with a pseudo-element only. Copper on white, graphite on dark.

## 3. Components

### 3.1 Header / nav
- Fixed, 72px tall (64px below md). It is transparent over the dark hero with frost text. After 80px of scroll it gets a basalt background at 92% opacity with `backdrop-filter: blur(12px)` (or white over light pages, with a hairline bottom border). Transition background over var(--d-base).
- Left: wordmark (existing logo-wordmark SVG recolored via currentColor). Center/right items in Hanken 500 15px: **Projects · Work · Walters · About · Contact**. Primary button **Join the list** (outline on dark, solid ink on light).
- Keep `.nav-toggle`, `#site-nav`, `.skip-link`, the `nav-open` class and `#main`, which main.js relies on. Below lg the menu becomes a full-screen basalt overlay, with links in Bricolage --t-h2 numbered 01 to 05 in mono, links staggered in 40ms apart, and focus trapped. Esc closes it.
- Active page: 1px copper underline 6px below the text.

### 3.2 Hero (home)
- Full viewport height (min 640, max 980), full-bleed photo (`assets/v3/gallery/kitchen-1600` or the trade-kitchens-hero) with a gradient scrim `linear-gradient(180deg, rgba(13,14,14,.55) 0%, rgba(13,14,14,.15) 40%, rgba(13,14,14,.75) 100%)`.
- Bottom-left: eyebrow `DISTINCT CONTRACTING · HOLLAND, MI`, then the mega H1 on two lines: "Development, construction," / "and ownership." Frost, Bricolage 300.
- Bottom-right (lg+): a 2-line lead (max 30ch) plus two CTAs: primary **View projects** (solid frost button, basalt text) and secondary **Investor & partner inquiries** (text link with arrow).
- **Signature: blueprint grid reveal.** On load, a 12-column grid of 1px frost lines at 8% opacity draws in top to bottom (scaleY 0 to 1, 1100ms, 30ms stagger), then fades to 4%. Decorative only: aria-hidden, CSS only, disabled under reduced motion.
- Image: `<picture>` WebP + JPG, `fetchpriority="high"`, no lazy loading, preloaded in <head>, width/height set.
- Interior page heroes (`.page-hero`): 64vh on dark with photo, or white with no photo where the page is form-led (subcontractors, contact). The H1 at --t-h1 sits at the bottom-left of the grid.

### 3.3 Trades strip ("index")
Replaces the equal tiles. It sits on basalt directly under the hero.
- Desktop (lg+): a vertical index list of 6 rows. Each row is: mono number `01` · trade name in Bricolage --t-h3 · a one-line scope in mist · an arrow. Rows are separated by graphite hairlines and are 96px tall.
- **Hover/focus:** the row name shifts 12px right, the arrow turns copper, and a floating 4:5 preview (360px wide, the trade's detail image) fades in near the cursor and follows it with a lerp (transform only, rAF, pointer: fine only). Keyboard focus shows the preview pinned at the right of the row.
- Mobile/touch: rows show a 72px square thumbnail at the left. No floating preview.
- Each row links to `work.html#trade-<id>`, the hash main.js already reads to preselect a filter. Use the exact ids from today's trades tiles: `work.html#trade-decks`, `work.html#trade-fences`, `work.html#trade-flooring`, `work.html#trade-kitchens`, `work.html#trade-millwork`, `work.html#trade-tile`.
- Trades and images (assets/v3/trades/):
  1. Kitchens: trade-kitchens-hero / -detail
  2. Flooring: trade-flooring-hero / -detail
  3. Trim & millwork: trade-millwork-hero, details: shaker-door, trim-detail-baseboard, trim-detail-door-casing
  4. Tile: trade-tile-hero / -detail
  5. Decks & rails: trade-decks-hero / -detail (NEW images; never use deck-brick-front anywhere prominent)
  6. Fences: trade-fences-hero / -detail (NEW images)
  - Framing, Multifamily, New builds: text-only rows marked `IN PROGRESS` in mono steel, with no image until photos exist.

### 3.4 Gallery grid and lightbox (work.html)
- Filter chips (keep `#work-filters`, `#work-filter-status`, `#work-gallery`, `#work-empty`, `#work-credits`). Chips are Hanken 500 14px, pill radius, 1px hairline border, 40px tall (44px tap area via padding). Active state: ink background, white text.
- Grid: masonry-free fixed ratios. lg+ uses 12 columns where landscape (3:2) items span 6 and portrait (4:5) items span 4. Rows are composed in the list order so each row fills (L L, or P P P, or L P plus a caption block). md: 2 columns. sm: 1 column. Gap var(--s-5).
- Card = image only (radius 0, no border or shadow), then a caption row below: mono trade label in copper-text, then a short caption in Hanken 15px steel. Hover: image scale 1.03 over 700ms ease-out inside overflow-hidden, and the caption turns ink.
- Images: `<picture>` with `assets/v3/gallery/<name>-600.webp 600w, -1600.webp 1600w`, JPG fallback, `sizes="(min-width:1024px) 50vw, 100vw"`, `loading="lazy" decoding="async"`, width/height from the file.
- Lightbox: a native `<dialog>` on basalt at 96% opacity. The image is contain-fit at up to 92vh and the caption sits below in mist. Prev/next buttons are 48px circles with graphite borders. Keyboard: ← → Esc. Swipe on touch. Focus returns to the trigger on close. A counter `07 / 28` in mono. Preload the neighbour images.

### 3.5 Project card (projects.html and home "A townhome community")
- On white: a 3:2 image (spans 7 columns) and, next to it, a details column (5 columns) that works like a spec sheet: a mono label list (`LOCATION` Holland, MI east side · `TYPE` Townhomes for rent · `STATUS` Proposed / priority list open · `UNITS` as stated in data/projects.js; do not invent numbers). Under it, the H3 project name, a 2-sentence description, a primary CTA **Join this list**, and the neon counter.
- **Neon waitlist counter** (keep `[data-count-for]`, `.waitlist-count.neon`, `.neon-num`, `.neon-label` and the fetch in main.js): it sits on a small carbon panel (radius 2px, 24px padding) as the "only light in the room". The number is Bricolage 600 at 2.75rem in --neon with the existing glow. The label is mono mist. Respect reduced motion: no flicker animation.

### 3.6 Trust / proof band
- No fake testimonials, ratings or numbers. Use only verifiable statements: "Licensed and insured" · "Crews self-perform framing through finish" · "Plumbing and electrical by licensed partners" · "Based in Holland, MI" · "Built by Walters, owned long-term by Distinct".
- Layout: on white, 4 columns with a top copper 1px rule and short mono heading per column, plus one sentence. Add real client quotes later in the same component (blockquote in Bricolage --t-h3, cite in mono) only when Sage supplies them.

### 3.7 CTA band
- Full-bleed basalt with a 2-column grid. Left: H2 "Hear first, with nothing due today." Right: lead plus buttons. A Walters truck image (assets/v3/truck/walters-truck-variant-1-1600) can sit as a 3:2 image to the right at lg+ on the about/walters variants.
- Buttons: **Primary** has 52px height, 0 24px padding, radius 2px, Hanken 500 16px in sentence case (no tracking or uppercase) and a 16px arrow that slides 4px on hover. On dark it is a frost background with basalt text; on white an ink background with white text. **Secondary**: 1px border in currentColor, transparent background. **Text link**: underline offset 4px, thickness 1px, copper on hover.

### 3.8 Forms (estimate, subcontractor, renter waitlist, employer housing)
- Keep each form's markup contract: the same `id`, `class` (`quote-form js-intake` / `quote-form js-store`), `data-kind`, `method`, `enctype`, every `name=` attribute (including the `_hp` honeypot), `.btn-text`, `.form-status`, `.form-thanks`, `.intake-note`, file inputs, and `[data-project-choices]`/`[data-select-project]`. **Do not change config.js or the Apps Script endpoint URL, and don't touch intake.js/main.js submit logic.** Styling only.
- Layout: 2-column grid at md+ for short fields (name/email), full width for textareas and file inputs. Field spacing var(--s-5).
- Label above the field in Hanken 500 14px ink, with an optional "(optional)" in steel. Input is 52px tall with a 1px #B9BFC3 border (3:1 against white), radius 2px, white background, Hanken 17px. Focus: 2px --focus outline with a 2px offset. Errors: --error text below with `aria-describedby`, plus an icon so color isn't the only signal.
- File input: a dashed hairline drop zone with a mono label "DRAG FILES OR BROWSE". It keeps the native input visually hidden but focusable.
- Checkbox/radio groups as 44px-tall chips.
- Success state (.form-thanks): replaces the form with a check icon in copper, an H3 "Thank you. We have it." and one line of next steps.
- Forms sit in a white section with a sticky left column (lg+) explaining what happens next in 3 numbered mono steps.

### 3.9 Footer
- Carbon background. Top row: the wordmark plus a large Bricolage --t-h2 line "Built in Holland. Kept for the long term." Then 4 columns: **Distinct** (Projects, About, Contact) · **Walters** (Walters, Work, Book an estimate, Subcontractors) · **Contact** (info@distinctcontract.com only, no phone) · **Legal** (Privacy, Terms).
- Bottom row: a dimension rule labelled `HOLLAND, MI · 42.79° N 86.11° W` and "© 2026 Distinct Contracting LLC" in mono 12px mist.
- Keep `.site-footer`, `.footer-nav`, and the mobile action bar `#mbar` / `[data-mbar-hide]` / `mbar-on` (restyle as a carbon pill floating 16px from the bottom with --shadow-float, holding one primary button).

## 4. Motion rules
1. Animate only `transform` and `opacity` (plus `clip-path` on the hero image once). No layout-affecting animation and no scroll-jacking, smooth-scroll libraries or parallax on text.
2. Scroll reveal: elements with `[data-reveal]` start at opacity 0 and translateY(16px), and animate in over 700ms var(--ease-out) when 15% visible (one IntersectionObserver, unobserve after). Siblings stagger 60ms, max 6.
3. Hero image: clip-path inset(8% 8% 8% 8%) to inset(0) plus scale 1.06 to 1 over 1400ms on load. Hero text follows 200ms later.
4. Hover: images scale 1.03 over 700ms. Buttons change color over 180ms with the arrow moving 4px. Links get an underline grow (scaleX) over 320ms.
5. The trades preview follows the cursor with a lerp factor of 0.18 (rAF, pointer:fine only), and its opacity changes over 220ms.
6. `@media (prefers-reduced-motion: reduce)`: disable everything above, show all content immediately, and keep instant color changes only.
7. JS for motion stays under 3 KB, vanilla. No GSAP/Lenis.

## 5. Page-by-page structure
Every page: header, `<main id="main">`, footer, skip link, a unique title and meta description, canonical, OG image (a v3 1600 JPG), and JSON-LD. Sheet labels (A-01 ...) are decorative eyebrows.

### index.html: Home
1. **Hero** (3.2): "Development, construction, and ownership." CTAs View projects / Investor & partner inquiries.
2. **Trades index** (3.3) on basalt with the eyebrow `A-01 / THE WORK` and H2 "Six trades, one crew." Link: "See all work →".
3. **Process** on white: `A-02 / PROCESS`, H2 "From a proposal to a home." 4 numbered steps (keep the existing step content) as columns with copper rules on top.
4. **Featured project** (3.5) on white with the neon counter: "A townhome community in Holland." Join the priority list / Read the proposal.
5. **Built by Walters**: a full-bleed split on basalt with the trade-decks-hero or kitchen image left and copy right: "Built by Walters Home Repair & Renovations." Copy: "Walters is our general contractor, licensed and insured. Its crews self-perform the work from framing to finish; licensed partners handle plumbing and electrical." CTAs Meet Walters / See the work.
6. **Employer housing** on white: "Housing for the people you're hiring." CTA "Write from HR" (mailto info@distinctcontract.com, unchanged).
7. **Trust band** (3.6).
8. **CTA band** (3.7): "Hear first, with nothing due today." Join the list / About the company.

### about.html
1. Page hero (dark, image: the truck variant 1): H1 "Built with care. Kept with pride."
2. A two-company split on white, as two spec-sheet columns: **Distinct Contracting LLC**, "Develops and owns. Plans each community, raises the capital, and keeps the homes as long-term rentals." **Walters Home Repair & Renovations LLC**, "Builds. Licensed and insured general contractor, owned by Dennis. Self-performs everything except plumbing and electrical, which go to licensed partners." Do not use the word co-owner anywhere.
3. Process "From a plan to a home we keep." (existing content).
4. Craft close-ups: a 3-up of the trim detail, tile detail and deck detail (v3 trades), with mono captions.
5. Ownership section (existing copy, tightened; no co-owner wording).
6. CTA band.

### walters.html
1. Page hero (dark, image trade-kitchens-hero, NOT gray-kitchen-wide): eyebrow `GENERAL CONTRACTOR · HOLLAND, MI`, H1 "The builder behind Distinct." CTAs Book an estimate (anchor to #estimate) / See the work.
2. Truck band: the full-bleed truck-variant-1 at 21:9 crop via object-fit, with a caption in mono.
3. Services: "Renovation and new construction." The trades index (light variant on white) plus the scope note: self-performs everything except plumbing and electrical (licensed partners).
4. Finished work: a 6-image curated grid from v3 gallery (kitchen, bedroom-plank-floor, tile-backsplash-corner, deck hero, fence hero, barn-door), then "See all work →".
5. Owner: "Walters is owned by Dennis." One short paragraph about the crew's approach. No photo, phone, license number or surname unless Sage supplies them.
6. Trust band.
7. **Estimate form** (#estimate-form, js-intake, multipart) in the forms layout (3.8), with the H2 "Book an estimate."

### work.html
1. White page hero: H1 "Finished work, by craft." Lead: "Kitchens, floors, trim, tile, decks and fences, built by Walters in and around Holland."
2. Filters plus gallery plus lightbox (3.4), with all 28 v3 gallery images. Order: kitchens, flooring, millwork, tile, decks, fences. deck-brick-front goes last in decks (or is hidden behind filter only).
3. CTA band: "Have a project in mind?" Book an estimate (walters.html#estimate).

### projects.html
1. Dark page hero: H1 "Communities on the priority list." (keep).
2. Project card(s) from data/projects.js (3.5) with the neon counter. Replace the deck-brick-front image with trade-decks-hero or kitchen.
3. Renter waitlist form (#renter-form, js-store; keep project selection hooks): H2 "Tell us you want first news."
4. FAQ (keep `.faq-item` accordion behaviour): retitle "Plain answers." to "Questions, answered." Add FAQPage JSON-LD from the existing Q&As.

### subcontractors.html
1. White page hero: H1 "Work with Walters." Lead: "Licensed, insured trades for framing-to-finish and partner plumbing and electrical work in the Holland area."
2. "What to upload" as a 2-column checklist with mono numbering.
3. The application form (#sub-form, js-intake, multipart, all names unchanged).

### contact.html
1. White page hero: H1 "Talk to us." (not an email address). Lead with info@distinctcontract.com as a large Bricolage text link.
2. Employer housing form (#employer-form, js-store): "Housing for new hires."
3. "Ownership questions" (existing line) as a small 2-column block.

### privacy.html, terms.html
A single text column at --measure, H1 --t-h2, generous spacing, mono "Last updated" label. Content unchanged.

### 404.html
Basalt, H1 "This page isn't on the plans." A dimension rule and two links (Home / Work).

### Redirect stubs (gallery, how-it-works, packages, services)
Leave as-is (meta refresh plus canonical).

## 6. Copy tightening
- Remove every "co-owner", phone number and license number if present (grep for `co-own`, `tel:`, `License #`, `\(616\)`).
- Walters scope sentence, use verbatim: "Licensed and insured. Our crews self-perform everything from framing to finish; plumbing and electrical go to licensed partners."
- Prefer short declarative headings (5 words or fewer). Cut filler adverbs. Don't use the words "luxury", "premier", "best", "#1", "trusted" or invented stats.
- Image alt text: craft + material + place, e.g. "White shaker kitchen with brass pulls and quartz island, Holland, MI. Walters Home Repair & Renovations."

## 7. SEO and performance checklist
- Titles: "Distinct Contracting | Rental Housing Developer in Holland, MI" (home); "Walters Home Repair & Renovations | General Contractor, Holland MI"; "Our Work | Kitchens, Floors, Decks & Fences in Holland, MI"; and so on, each under 60 characters where possible.
- JSON-LD: keep and extend the existing @graph. Organization (Distinct Contracting LLC, url, email, address locality Holland, region MI, areaServed Ottawa County). HomeAndConstructionBusiness (Walters Home Repair & Renovations LLC, areaServed Holland MI, knowsAbout the trades, image the truck, sameAs the Facebook page already referenced). No telephone property.
- Images: `<picture>` WebP then JPG, srcset 600w/1600w, width/height set, lazy below the fold. Hero preloaded. Total home page weight under 1.6 MB on mobile.
- Fonts: 3 families, at most 5 files, about 150 KB total, preloaded.
- Targets (Lighthouse mobile): Performance 90 or higher, Accessibility 95 or higher, Best Practices 95 or higher, SEO 100. LCP under 2.5s, CLS under 0.05, INP under 200ms.
