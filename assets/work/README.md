# Work photographs

The gallery on `work.html` reads `list.js`. Every photograph there is finished work by Walters Home Repair & Renovations. Only finished work is shown: no tools, trash bags, covered furniture, cones, ladders, or construction mess.

The approved set is 28 photos in `assets/v3/gallery/` (the original 15, 7 finished flooring photos, and 6 photos added in batch 3), retouched. Each photo carries a `trades` list used by the trade filter on `work.html`; the trade names and ids are in `window.DC_TRADES`. Each has a `-1600.jpg` and a `-600.jpg` for the srcset. `deck-cottage-wrap-1600.jpg` stays 1080×900 and is not enlarged:

- `kitchen` (cleaned kitchen-52)
- Brick-house decks (`deck-brick-front`, `deck-brick-corner`, `deck-boards-slider`, `deck-stair-side`) are not published.
- `deck-backyard` (cleaned 08), `deck-stairs` (cleaned 09)
- `fence-paver-walk` (cleaned 03), `fence-beside-house` (cleaned 04), `fence-long-run` (05), `fence-gate` (06)
- `shaker-door` (cleaned 26), `barn-door` (27), `door-trim-floor` (21), `baseboard-trim` (24)
- Batch 3: `gray-kitchen-wide`, `gray-kitchen-range`, `gray-kitchen-sink`, `tile-backsplash-corner`, `deck-cottage-wrap`, `deck-lake-view`
- Flooring job: `bedroom-plank-floor`, `entry-console`, `hallway-plank-floor`, `living-barn-doors` (cleaned), `stair-landing`, `sage-room-opening`, `sage-room`

To add or replace a photo:

1. Check it shows only finished work.
2. Export a JPEG at the size you have, and a smaller `-600` file. Do not enlarge a smaller original.
3. Put them in `assets/v3/gallery/` and add or edit one object in `list.js`.
4. Set `title`, `caption`, and `alt` to describe what the photo actually shows.

The home page and the Holland project page feature the pool-deck hero and a finished kitchen. Those are Walters' finished work, not photographs of the proposed townhomes. Concept drawings stay in `img/concepts/`. Add gallery photos by dropping files in `assets/v3/gallery/` and adding one object to `list.js`.
