# BUILD BRIEF: distinctcontract.com v3 rebuild

**For:** the coding agent. **Branch to start from:** `redesign-assets` (contains the assets and these docs). Build on a new branch `redesign-v3` off it and open a PR. **Never push to main**; Sage approves the merge.

Read `docs/DESIGN-SYSTEM.md` first. It is the spec. This file covers order and acceptance.

## Hard rules (fail the build if broken)
1. No off-white/cream/beige background anywhere. Backgrounds are only #FFFFFF, #0D0E0E, #17191A.
2. Manrope, Cormorant Garamond, Instrument Serif and Inter Tight must not be loaded or referenced. Fonts are Bricolage Grotesque, Hanken Grotesk and IBM Plex Mono only, self-hosted.
3. No phone number, no license number. Dennis by first name only, as owner of Walters. Never "co-owner(s)".
4. Walters scope wording: licensed and insured; self-performs everything except plumbing and electrical (licensed partners).
5. Every form keeps its id, class, data-kind, method, enctype and all `name=` attributes. `config.js` endpoint unchanged, and submit logic in `main.js`/`intake.js` unchanged. Forms must still post to the same Apps Script endpoint.
6. Neon waitlist counter still renders the live count (`[data-count-for]`).
7. Don't use `deck-brick-front` or the old fence hero as a hero, feature or OG image.

## Assets (already committed)
- `assets/v3/gallery/<name>-1600.jpg|webp` and `-600.jpg|webp`: the 28 retouched gallery photos (same base names as v2, so `assets/work/list.js` paths change from `v2` to `v3` only).
- `assets/v3/trades/trade-*-hero.jpg|webp` (1600 wide, 3:2) and `trade-*-detail*.jpg|webp` (1200x1500, 4:5).
  - Note the rename: v2 `trade-decks-detail-railing` is now `trade-decks-detail`.
  - `assets/v3/trades/candidates/`: A/B options for the deck and fence hero/detail. **A is the default** and is already copied to the main names. If Sage picks B, copy B over the main name.
- `assets/v3/truck/walters-truck-variant-1|2-1600|600.jpg` (copied from v2).
- See `assets/v3/MANIFEST.md` for every file, its source and its edits.

## Build order
1. **Foundation.** Add the fonts (download woff2 from Google Fonts with their OFL files into /fonts), then rewrite the `:root` tokens, base typography, grid and utilities in `styles.css` per section 1 and 2 of the design system. Delete the old font-face rules and unused v1/v2 styles. Keep the class hooks the JS uses (listed in the design system).
2. **Global components.** Header/nav (with the mobile overlay), footer, mobile action bar, buttons, dimension rule, reveal motion (a tiny vanilla IntersectionObserver in main.js, appended and not touching existing logic), and the focus styles.
3. **Home** (index.html): hero with the blueprint grid, trades index with the hover preview, process, featured project with the neon counter, the Walters split, employer housing, trust band, CTA band.
4. **Work** (work.html): filters, the fixed-ratio grid, the `<dialog>` lightbox (keyboard, swipe, focus return). Swap list.js image paths to v3 and use `<picture>` with srcset.
5. **Walters** (walters.html) with the restyled estimate form.
6. **Projects** (projects.html) with the renter form and FAQ (+ FAQPage JSON-LD).
7. **About, Subcontractors, Contact, Privacy, Terms, 404.**
8. **SEO pass:** titles, meta descriptions, canonical, OG images (v3 JPGs), JSON-LD per section 7, sitemap.xml lastmod.
9. **Performance and accessibility pass**, then the QA checklist below.

## Acceptance criteria
- [ ] Visual: matches the design-system tokens. Grep `styles.css` for colors: only token hex values (plus rgba of them), and no #f6f3ee, #d9d3c8 or other warm off-whites.
- [ ] `grep -ri "manrope\|cormorant\|instrument serif\|inter tight" .` returns nothing outside OFL/license files that are deleted.
- [ ] `grep -ri "co-own\|tel:\|license #\|(616)" *.html` returns nothing.
- [ ] Each form submits successfully in a live test against the existing endpoint: estimate (with a photo), subcontractor (with a file), renter waitlist and employer housing. A row lands in the sheet and the thank-you state shows. If live submission is not possible, prove with a diff that the form attributes and names are unchanged.
- [ ] The neon counter shows a number on projects.html (and on home if used).
- [ ] The work page filter via `work.html#trade-decks` etc. preselects correctly, and the lightbox works with mouse, keyboard (← → Esc, focus trap and return) and touch swipe.
- [ ] The nav overlay is keyboard-accessible, Esc closes it, and the skip link works.
- [ ] Lighthouse mobile on index, work and walters: Performance 90 or higher, Accessibility 95 or higher, Best Practices 95 or higher, SEO 100. CLS under 0.05.
- [ ] Every `<img>` has width/height and alt. Below-the-fold images are lazy, and the hero is preloaded with fetchpriority=high.
- [ ] `prefers-reduced-motion` disables all animation.
- [ ] Layout checked at 360, 768, 1024, 1440 and 1920 widths with no horizontal scroll.
- [ ] Each page has exactly one H1, the JSON-LD validates (no telephone property), and the titles are unique.
- [ ] Old v2 image references are fully replaced by v3. Leave the v2 folder in place until the merge is approved.

## Out of scope / don't
- Don't change the Apps Script code or the endpoint.
- Don't invent testimonials, ratings, project numbers or awards.
- Don't add analytics or third-party scripts.
- Framing, multifamily and new-build trades remain text-only until Sage supplies photos.
