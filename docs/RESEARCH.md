# Research: what high-end architecture, builder and developer sites do

Prepared Dec 15, 2026 for the distinctcontract.com rebuild. Every exemplar below was opened on Dec 15, 2026. Notes marked "measured" come from the page HTML fetched that day. The rest are design observations.

## Exemplars (11)

| # | Site | What makes it work | What we take |
|---|------|--------------------|--------------|
| 1 | [Olson Kundig](https://olsonkundig.com) | The home page is a stack of short manifesto lines ("practicality and function create poetry and beauty"), each one linking into a section (projects, team, culture, process). Photography is full-bleed. Measured: 339 images on the home page, every one with `srcset`. | Short declarative lines as navigation. Responsive images everywhere. |
| 2 | [Lake Flato](https://www.lakeflato.com) | Leads with a video hero and a one-sentence belief. Below it, a press ticker (NYT, Forbes, TIME, Wallpaper*) acts as social proof without any boasting copy. | Trust through named, verifiable proof rather than adjectives. |
| 3 | [Feldman Architecture](https://www.feldmanarchitecture.com) | One sentence of positioning, then "Featured Projects" as large image cards with names only, then "Our Process" as numbered steps (Discovery ...). Images served from an image CDN with format=auto and crop params. | Hero, then projects, then process: this is our home page order. Named projects, not "Project 1". |
| 4 | [Bates Masi Architects](https://www.batesmasi.com) | Recognition rail (publications, films, monograph, "260+ design awards") runs as a quiet list. Measured: serves WebP and uses `srcset`, DM Sans. | A quiet proof rail. Modern image formats. |
| 5 | [Norm Architects](https://normcph.com) | Scandinavian minimalism: big image, huge whitespace, tiny uppercase labels, almost no color. | The white sections should feel like this: few words, big air. |
| 6 | [Snøhetta](https://www.snohetta.com) | A grid of project images where the image is the link. Typography stays small so the work is the hero. Measured: `srcset` on all 36 images. | Gallery cards with no borders or shadows: the image is the card. |
| 7 | [BIG / Bjarke Ingels Group](https://www.big.dk) | A dense, playful project index: hundreds of thumbnails as a filterable catalog. It proves volume and personality. | A trades index that lets people filter by craft. |
| 8 | [Sawyer / Berson](https://www.sawyerberson.com) | Minimal nav (Portfolio, Studio, Press, Contact). Selected projects carry discipline tags (Architecture, Landscape, Interiors). Ends with "Inquire: Every project starts in conversation with the client." | Discipline tags on project cards. A soft "Inquire" close in place of a hard sell. |
| 9 | [Revival Construction](https://www.revivalconstruction.com) (design-build) | Five nav words (Portfolio, Profile, People, Recognition, Case Study) plus "Inquire". Italic tagline "Building Beautiful Homes and Lasting Relationships". | A builder can look like an architecture studio. Short nav. "Inquire" wording. |
| 10 | [Lindal Homes](https://www.lindal.com) (custom builder) | A clear promise ("The Home Your Land Has Been Waiting For"), collections, a style quiz as a conversion tool, client stories, and family history since 1945. | An interactive first step (our estimate form and waitlist), plus client stories once we have them. |
| 11 | [Bedrock](https://www.bedrockdetroit.com) (Michigan developer) | A developer sells place and mission: "We believe in the power of place", "Committed to the communities we call home". | Distinct's developer voice: Holland-specific, community-first, long-term owner. |
| + | [Awwwards: architecture category](https://www.awwwards.com/websites/architecture/) | A benchmark gallery. The winners share full-bleed photography, restrained type, generous whitespace and subtle scroll motion. | A calibration reference only. |

## Findings by topic

**Typography.** Top studios use one confident display face plus a quiet text face, or one grotesk family alone. Display sizes are huge (64 to 120px) with tight tracking (-0.02 to -0.04em). Body text sits at 16 to 18px with line-height 1.5 to 1.7 and a measure of 60 to 75 characters. Small uppercase or mono labels (11 to 13px, +0.08 to +0.2em tracking) give an "architectural drawing" feel. The current site uses Manrope + Cormorant Garamond, a very common pairing on template sites, and it is banned for the rebuild anyway.

**Grid and whitespace.** Use a 12-column grid with wide gutters. Sections get 120 to 200px of vertical padding on desktop. Images break the grid to full-bleed. Text blocks are deliberately narrow and offset (for example columns 2 to 7) instead of centered.

**Color.** Near-monochrome palettes with one restrained accent. Dark sections make photography glow. Neutral gray is cool or true, never cream.

**Photography-led layout.** The image is the card: no borders or shadows. Every image has a set ratio (3:2 landscape, 4:5 portrait) so the grid stays calm. Captions are short and factual (craft, place).

**Motion.** Subtle fades and 8 to 16px rises on scroll, slow image scale on hover (1.0 to 1.03), and a clip reveal on the hero. Animate only transform and opacity, respect `prefers-reduced-motion`, and never block content behind animation.

**IA and conversion.** Navs have 4 to 6 items with one persistent CTA. Proof comes from named facts (press, awards, numbers, real projects), not adjectives. Each page has one primary CTA and one secondary. Forms are short and labelled, and confirm inline.

**Accessibility (WCAG 2.2 AA).** Body text needs 4.5:1 contrast and large text 3:1. Show a visible focus ring, keep tap targets at least 44x44, give every input a real label, give images meaningful alt text, provide a skip link, use a focus-trapped lightbox with Esc to close, and make sure no information depends on color alone.

**Core Web Vitals.** Targets: LCP under 2.5s, CLS under 0.1, INP under 200ms. The hero image is preloaded with `fetchpriority="high"` and never lazy-loaded. Everything below the fold uses `loading="lazy" decoding="async"`. Use `<picture>` with WebP (AVIF optional) and a JPG fallback, `srcset`/`sizes`, and width/height attributes on every image. Fonts are self-hosted woff2 with `font-display: swap` and a preload for the display weight. Measured on Dec 15, 2026: the live home page has 11 `<img>` tags and only 2 use `srcset`, and no WebP is served.

**Local SEO.** Use schema.org JSON-LD: `Organization` for Distinct Contracting LLC and `HomeAndConstructionBusiness` (a LocalBusiness subtype) for Walters, with areaServed Holland, MI / Ottawa County, plus `BreadcrumbList`, `FAQPage` where FAQs exist, and `ImageObject` captions. Titles stay under about 60 characters with the place name, and meta descriptions run 140 to 160 characters. Give each page one H1, and use descriptive file names and alt text ("white shaker kitchen Holland MI"). Keep sitemap.xml and robots.txt current. No phone number may be added, so NAP consistency rests on name, city and email.

## Audit of the live site (987f5f9, Dec 15, 2026)

Pages: index, about, walters, work, projects, subcontractors, contact, privacy, terms, 404, plus redirect stubs (gallery, how-it-works, packages, services).

What reads as amateur or template:
1. **Type.** Manrope + Cormorant italics with brass `<em>` accents is the default "luxury template" look and must go (Sage's rule too).
2. **Sameness.** Every page is page-hero, then section, then section "tinted", then footer, with the same centered heading-and-paragraph rhythm. There's no visual hierarchy or signature moment.
3. **Thin hero imagery.** The same gray-kitchen-wide photo appears on index, walters and work (3, 3 and 2 references), so the site feels like it has one photo.
4. **Weak deck and fence shots.** Sage hates deck-brick-front (also used on projects.html) and the fence hero. Both are replaced in v3.
5. **Phone-snapshot photos.** The v2 retouches are flat, tilted and dim. v3 fixes verticals, exposure and crops.
6. **Brass accent on white** (#6e5834) reads muddy, and "tinted" sections look like cream/off-white bands.
7. **Small-caps buttons with 2px radius** at 12px with letter-spacing look generic, and the 12px text hurts legibility.
8. **Thin proof.** No project names, locations or scope facts on work cards. The trades strip is a row of equal tiles.
9. **Performance.** Few srcsets, JPG only, no width/height on some images, and no preload on the hero.
10. **Copy.** Several headings are vague ("The kind of work we build toward", "Plain answers"). Contact's H1 is an email address.
