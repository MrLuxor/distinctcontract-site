# Work photographs

The gallery on `work.html` reads `list.js`. Every photograph there is finished work by Walters Home Repair & Renovations. Only finished work is shown: no tools, trash bags, covered furniture, cones, ladders, or construction mess.

The approved set is 28 photos in `walters/` (the original 15, 7 finished flooring photos, and 6 photos added in batch 3). Each photo carries a `trades` list used by the trade filter on `work.html`; the trade names and ids are in `window.DC_TRADES`. Each has a `-1600.jpg` (max 1800 px on the long edge) and an `-800.jpg` for the srcset:

- `kitchen` (cleaned kitchen-52)
- `deck-brick-front` (raw 47), `deck-brick-corner` (raw 46), `deck-boards-slider` (raw 48), `deck-stair-side` (raw 49)
- `deck-backyard` (cleaned 08), `deck-stairs` (cleaned 09)
- `fence-paver-walk` (cleaned 03), `fence-beside-house` (cleaned 04), `fence-long-run` (05), `fence-gate` (06)
- `shaker-door` (cleaned 26), `barn-door` (27), `door-trim-floor` (21), `baseboard-trim` (24)
- Batch 3: `gray-kitchen-wide`, `gray-kitchen-range`, `gray-kitchen-sink`, `tile-backsplash-corner`, `deck-cottage-wrap`, `deck-lake-view`
- Flooring job: `bedroom-plank-floor`, `entry-console`, `hallway-plank-floor`, `living-barn-doors` (cleaned), `stair-landing`, `sage-room-opening`, `sage-room`

To add or replace a photo:

1. Check it shows only finished work.
2. Export a JPEG with the long edge at most 1800 px and another about 800 px. Do not enlarge a smaller original.
3. Put them in `walters/` and add or edit one object in `list.js`.
4. Set `title`, `caption`, and `alt` to describe what the photo actually shows.

The home page Holland card features `kitchen`. The Holland project page features `deck-brick-front` and `kitchen`. Those are Walters' finished work, not photographs of the proposed townhomes. Concept drawings stay in `img/concepts/`.
