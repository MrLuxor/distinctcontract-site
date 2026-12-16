# MANIFEST: distinctcontract.com image assets (v2)

Generated Dec 15, 2026. Scope of this pass: gallery retouch, living-barn-doors cleanup, trade crops, before/after sheet. Truck images (truck/) and About Us copy (about/) are handled by another worker and are not covered here.

Pipeline: _work/retouch2.py (float grading: gentle midtone white balance, mild black/white point, shadow lift only on dark photos, soft S-curve, luminance clarity, light vibrance, fine sharpen, 1-level dither to avoid banding). Cleanup happens before grading. Trade crops: _work/trades.py + _work/trade_crops.json (crops are taken from the full-resolution retouched image, then downscaled with light output sharpening). Contact sheet: _work/contact.py.

## retouched/ : 28 gallery photos, same filenames as list.js

Each photo has -1600.jpg (long edge 1600, q90) and -600.jpg (long edge 600, q85).

| photo | 1600 file | size | 600 file | size | source | cleanup / notes |
|---|---|---|---|---|---|---|
| barn-door | retouched/barn-door-1600.jpg | 1600x1600, 380 KB | retouched/barn-door-600.jpg | 600x600, 50 KB | /workspace/walters-photos/raw/28-122100928527001168.jpg | grade only |
| baseboard-trim | retouched/baseboard-trim-1600.jpg | 1600x1600, 304 KB | retouched/baseboard-trim-600.jpg | 600x600, 44 KB | /workspace/walters-photos/raw/25-122100928611001168.jpg | grade only |
| bedroom-plank-floor | retouched/bedroom-plank-floor-1600.jpg | 1600x1200, 481 KB | retouched/bedroom-plank-floor-600.jpg | 600x450, 57 KB | /workspace/walters-photos/new-flooring/1-bedroom.jpeg | grade only |
| deck-backyard | retouched/deck-backyard-1600.jpg | 1200x1600, 912 KB | retouched/deck-backyard-600.jpg | 450x600, 122 KB | /workspace/walters-photos/raw/08-122137475361001168.jpg | grade only |
| deck-boards-slider | retouched/deck-boards-slider-1600.jpg | 1600x1600, 1111 KB | retouched/deck-boards-slider-600.jpg | 600x600, 157 KB | /workspace/walters-photos/raw/48-122100772419001168.jpg | grade only |
| deck-brick-corner | retouched/deck-brick-corner-1600.jpg | 1600x1600, 1255 KB | retouched/deck-brick-corner-600.jpg | 600x600, 173 KB | /workspace/walters-photos/raw/46-122100772467001168.jpg | grade only |
| deck-brick-front | retouched/deck-brick-front-1600.jpg | 1600x1600, 1120 KB | retouched/deck-brick-front-600.jpg | 600x600, 155 KB | /workspace/walters-photos/raw/47-122100772431001168.jpg | grade only |
| deck-cottage-wrap | retouched/deck-cottage-wrap-1600.jpg | 1080x900, 562 KB | retouched/deck-cottage-wrap-600.jpg | 600x500, 157 KB | /workspace/site-assets-v2/_src_repo/assets/work/walters/deck-cottage-wrap-1600.jpg | base = cropped site version from main 7b0496d (not redone) |
| deck-lake-view | retouched/deck-lake-view-1600.jpg | 1200x1600, 828 KB | retouched/deck-lake-view-600.jpg | 450x600, 115 KB | /workspace/site-assets-v2/_src_repo/assets/work/walters/deck-lake-view-1600.jpg | base = cropped site version from main 7b0496d (not redone) |
| deck-stair-side | retouched/deck-stair-side-1600.jpg | 1600x1600, 1078 KB | retouched/deck-stair-side-600.jpg | 600x600, 153 KB | /workspace/walters-photos/raw/49-122100772395001168.jpg | grade only |
| deck-stairs | retouched/deck-stairs-1600.jpg | 1200x1600, 843 KB | retouched/deck-stairs-600.jpg | 450x600, 117 KB | /workspace/walters-photos/raw/09-122137475313001168.jpg | grade only |
| door-trim-floor | retouched/door-trim-floor-1600.jpg | 1600x1600, 300 KB | retouched/door-trim-floor-600.jpg | 600x600, 44 KB | /workspace/walters-photos/raw/22-122100928719001168.jpg | grade only |
| entry-console | retouched/entry-console-1600.jpg | 1600x1200, 468 KB | retouched/entry-console-600.jpg | 600x450, 51 KB | /workspace/walters-photos/new-flooring/2-entry.jpeg | grade only |
| fence-beside-house | retouched/fence-beside-house-1600.jpg | 1200x1600, 766 KB | retouched/fence-beside-house-600.jpg | 450x600, 105 KB | /workspace/walters-photos/raw/04-122137475667001168.jpg | grade only |
| fence-gate | retouched/fence-gate-1600.jpg | 1600x1200, 1034 KB | retouched/fence-gate-600.jpg | 600x450, 145 KB | /workspace/walters-photos/raw/06-122137475583001168.jpg | grade only |
| fence-long-run | retouched/fence-long-run-1600.jpg | 1600x1200, 772 KB | retouched/fence-long-run-600.jpg | 600x450, 107 KB | /workspace/walters-photos/raw/05-122137475625001168.jpg | grade only |
| fence-paver-walk | retouched/fence-paver-walk-1600.jpg | 1200x1600, 899 KB | retouched/fence-paver-walk-600.jpg | 450x600, 126 KB | /workspace/walters-photos/raw/03-122137475709001168.jpg | grade only |
| gray-kitchen-range | retouched/gray-kitchen-range-1600.jpg | 1062x1600, 413 KB | retouched/gray-kitchen-range-600.jpg | 398x600, 50 KB | /home/box/sand-data/agents/a5024418-4505-4a0f-9d00-1fa8355d4da3/attachments/79fe36d832bf36b2554bf76584921785866a11d541970be47dcc216fa544afe3.jpeg | cropped right ~11.5% to remove person at edge |
| gray-kitchen-sink | retouched/gray-kitchen-sink-1600.jpg | 1356x1600, 513 KB | retouched/gray-kitchen-sink-600.jpg | 509x600, 65 KB | /home/box/sand-data/agents/a5024418-4505-4a0f-9d00-1fa8355d4da3/attachments/5528d184ff0e91e0fdadd640cdf56b90b8774b872f5e85c57381320d10b5a7ff.jpeg | cropped bottom ~11.5% to remove debris/cloth on floor |
| gray-kitchen-wide | retouched/gray-kitchen-wide-1600.jpg | 1110x1600, 388 KB | retouched/gray-kitchen-wide-600.jpg | 416x600, 48 KB | /home/box/sand-data/agents/a5024418-4505-4a0f-9d00-1fa8355d4da3/attachments/02156181ebfbd22c6b647572a921cf3b89b02978df92ea875e2b91d44f93c9ad.jpeg | cropped left ~7.5% to remove clutter in adjacent room |
| hallway-plank-floor | retouched/hallway-plank-floor-1600.jpg | 1600x1200, 504 KB | retouched/hallway-plank-floor-600.jpg | 600x450, 57 KB | /workspace/walters-photos/new-flooring/3-hallway.jpeg | grade only |
| kitchen | retouched/kitchen-1600.jpg | 1200x1600, 446 KB | retouched/kitchen-600.jpg | 450x600, 67 KB | /workspace/walters-photos/raw/52-122100767067001168.jpg | removed TV remote on island by inpainting |
| living-barn-doors | retouched/living-barn-doors-1600.jpg | 1200x1600, 519 KB | retouched/living-barn-doors-600.jpg | 450x600, 59 KB | /home/box/sand-data/agents/a5024418-4505-4a0f-9d00-1fa8355d4da3/attachments/9f514168ec309ef28e808e65e85fb3d24edf62ca6f772b1a4b758462f75ee6f7.jpeg | cardboard on back wall and tool bag/drill by the barn door removed by compositing the pre-cleaned /workspace/walters-photos/new-flooring/4-living-barn-doors-cleaned.jpg into the high-res original; remaining wall streak fixed with cv2.inpaint + low-frequency tone correction + grain match (see lfix.py); saved as _work/living_ai_clean.png |
| sage-room | retouched/sage-room-1600.jpg | 1200x1600, 582 KB | retouched/sage-room-600.jpg | 450x600, 60 KB | /workspace/walters-photos/new-flooring/7-sage-room.jpeg | grade only |
| sage-room-opening | retouched/sage-room-opening-1600.jpg | 1200x1600, 589 KB | retouched/sage-room-opening-600.jpg | 450x600, 67 KB | /workspace/walters-photos/new-flooring/6-sage-opening.jpeg | grade only |
| shaker-door | retouched/shaker-door-1600.jpg | 1600x1600, 198 KB | retouched/shaker-door-600.jpg | 600x600, 33 KB | /workspace/walters-photos/raw/27-122100928569001168.jpg | removed blue painter's tape on wall right of door by inpainting |
| stair-landing | retouched/stair-landing-1600.jpg | 1200x1600, 587 KB | retouched/stair-landing-600.jpg | 450x600, 57 KB | /workspace/walters-photos/new-flooring/5-landing.jpeg | grade only |
| tile-backsplash-corner | retouched/tile-backsplash-corner-1600.jpg | 1200x1600, 295 KB | retouched/tile-backsplash-corner-600.jpg | 450x600, 39 KB | /home/box/sand-data/agents/a5024418-4505-4a0f-9d00-1fa8355d4da3/attachments/38b015ad6f604b5a11a19879d0a9ed08fa7fb95c434dc5bec0275b8b889159bb.jpeg | grade only |

Notes:
- deck-cottage-wrap and deck-lake-view use the cropped versions already live on main (commit 7b0496d) as their base. Those crops were not redone, only graded. That is why deck-cottage-wrap-1600 is 1080x900.
- living-barn-doors: the cardboard on the back wall and the tool bag/drill by the barn door were removed by compositing the pre-cleaned /workspace/walters-photos/new-flooring/4-living-barn-doors-cleaned.jpg into the high-res original (_work/living_comp.png). The faint vertical streak left on the wall was then fixed with cv2.inpaint, a low-frequency tone correction and matched grain (_work/lfix.py). The result is saved as _work/living_ai_clean.png, which retouch2.py picks up automatically. No GenerateImage edit was used; the earlier log note saying so was wrong and has been corrected.

## trades/ : trade hero crops and detail close-ups

Heroes are wide (16:9 or 3:2), 1600 px on the long edge. Details are 1200 px on the long edge. All are made from the retouched images.

| file | trade | kind | from | output | description |
|---|---|---|---|---|---|
| trades/trade-kitchens-hero.jpg | kitchens | hero | gray-kitchen-wide | 1600x899, 346 KB | Gray kitchen remodel, wide |
| trades/trade-kitchens-detail.jpg | kitchens | detail | gray-kitchen-range | 1200x800, 246 KB | Range, hood and tile backsplash |
| trades/trade-flooring-hero.jpg | flooring | hero | bedroom-plank-floor | 1600x900, 398 KB | Bedroom with plank floor |
| trades/trade-flooring-detail.jpg | flooring | detail | hallway-plank-floor | 1200x800, 311 KB | Plank floor close-up |
| trades/trade-millwork-hero.jpg | millwork | hero | barn-door | 1600x1066, 250 KB | White sliding barn door |
| trades/trade-millwork-trim-detail-baseboard.jpg | millwork | detail | baseboard-trim | 1200x800, 155 KB | Baseboard and casing close-up |
| trades/trade-millwork-trim-detail-door-casing.jpg | millwork | detail | door-trim-floor | 1200x800, 107 KB | Door casing and baseboard close-up |
| trades/trade-millwork-detail-shaker-door.jpg | millwork | detail | shaker-door | 1200x1200, 107 KB | Shaker door and casing |
| trades/trade-tile-hero.jpg | tile | hero | tile-backsplash-corner | 1600x1067, 285 KB | Stacked stone tile backsplash corner |
| trades/trade-tile-detail.jpg | tile | detail | tile-backsplash-corner | 1200x800, 190 KB | Tile close-up |
| trades/trade-decks-hero.jpg | decks | hero | deck-brick-front | 1600x899, 649 KB | New deck with railing and stairs against brick house |
| trades/trade-decks-detail-railing.jpg | decks | detail | deck-stair-side | 1200x800, 368 KB | Deck railing and stair detail |
| trades/trade-fences-hero.jpg | fences | hero | fence-long-run | 1600x899, 586 KB | Horizontal privacy fence run |
| trades/trade-fences-detail.jpg | fences | detail | fence-paver-walk | 1200x800, 377 KB | Horizontal fence boards and paver walk |

### Gaps

- Framing: raw 26 (/workspace/walters-photos/raw/26-122100928581001168.jpg) was reviewed and rejected as not presentable. It is shot down from the roof edge, and the foreground is dominated by roof sheathing and branded PROARMOR wrap. It also shows a step stool, sawhorses, debris, a basketball hoop and neighboring houses. No clean crop works as a hero. The candidate export was moved to _work/rejected/trade-framing-hero-candidate-raw26.jpg for reference.
- Multifamily and New construction: no suitable photos. These stay as gaps (list.js marks them holland: true).

## Before/after contact sheet

- before-after-contact-sheet.jpg (3820x1450, 1270 KB): 8 transformations. Top row: living-barn-doors, kitchen, gray-kitchen-range, gray-kitchen-sink. Bottom row: shaker-door, fence-paver-walk, deck-backyard, entry-console. BEFORE is the current site image; AFTER is the retouched export.

## Working files

_work/ holds scripts, logs (retouch_log.json, trades_log.json), the living-barn-doors intermediates and review sheets (trades_sheet.jpg, contact_small.jpg).
