# MANIFEST: redesign assets v3 (Dec 15, 2026)

Outputs: gallery/ (28 photos x -1600/-600 x JPG q85/WebP), trades/ (heroes 1600w 3:2, details 1200x1500 4:5, JPG+WebP), trades/candidates/ (deck and fence A/B), before-after-contact-sheet.jpg, deck-fence-candidates.jpg. Scripts in _work/ (retouch3.py, cfg.json, xfer.py, trades3.py, contact3.py).

## Gallery

| name | size | source | perspective | notes |
|---|---|---|---|---|
| kitchen | 1280x1600 | 52-122100767067001168.jpg | vp 3.3H rot 0.94deg n=8 | removed TV remote on island by inpainting |
| gray-kitchen-wide | 1280x1600 | 02156181ebfbd22c6b647572a921cf3b89b02978df92ea875e2b91d44f93c9ad.jpeg | vp 1.9H rot -3.18deg n=34 | cropped left ~7.5% to remove clutter in adjacent room |
| living-barn-doors | 1280x1600 | 9f514168ec309ef28e808e65e85fb3d24edf62ca6f772b1a4b758462f75ee6f7.jpeg | vp 1.2H rot -3.10deg n=21 | cardboard on wall and tool bag/drill removed with a GenerateImage edit (crop could not fix) |
| bedroom-plank-floor | 1600x1066 | 1-bedroom.jpeg | vp too close (-0.50H) |  |
| deck-backyard | 1280x1600 | 08-122137475361001168.jpg | vp 32.8H rot -0.03deg n=13 | left 14% cropped to remove garden hose |
| fence-long-run | 1600x1066 | 05-122137475625001168.jpg | no lines |  |
| shaker-door | 1280x1600 | 27-122100928569001168.jpg | vp 5.5H rot -1.63deg n=34 | removed blue painter's tape on wall right of door by inpainting |
| deck-brick-front | 1600x1067 | 47-122100772431001168.jpg | vp 25.2H rot -0.89deg n=37 |  |
| gray-kitchen-range | 1280x1600 | 79fe36d832bf36b2554bf76584921785866a11d541970be47dcc216fa544afe3.jpeg | off | cropped right ~11.5% to remove person at edge |
| gray-kitchen-sink | 1280x1600 | 5528d184ff0e91e0fdadd640cdf56b90b8774b872f5e85c57381320d10b5a7ff.jpeg | vp 1.0H rot -6.58deg n=35 | cropped bottom ~11.5% to remove debris/cloth on floor |
| tile-backsplash-corner | 1280x1600 | 38b015ad6f604b5a11a19879d0a9ed08fa7fb95c434dc5bec0275b8b889159bb.jpeg | vp 5.1H rot -3.67deg n=23 |  |
| entry-console | 1600x1067 | 2-entry.jpeg | off |  |
| hallway-plank-floor | 1600x1066 | 3-hallway.jpeg | vp -1.4H rot -1.22deg n=38 |  |
| stair-landing | 1280x1600 | 5-landing.jpeg | no lines |  |
| sage-room-opening | 1280x1600 | 6-sage-opening.jpeg | vp 1.3H rot -4.06deg n=18 |  |
| sage-room | 1280x1600 | 7-sage-room.jpeg | vp 1.1H rot -1.23deg n=27 |  |
| barn-door | 1280x1600 | 28-122100928527001168.jpg | vp 7.3H rot -3.11deg n=14 |  |
| baseboard-trim | 1280x1600 | 25-122100928611001168.jpg | off |  |
| door-trim-floor | 1280x1600 | 22-122100928719001168.jpg | off |  |
| deck-brick-corner | 1600x1066 | 46-122100772467001168.jpg | vp 8.4H rot -1.91deg n=63 |  |
| deck-boards-slider | 1600x1066 | 48-122100772419001168.jpg | vp 2.8H rot -4.02deg n=28 |  |
| deck-stair-side | 1280x1600 | 49-122100772395001168.jpg | vp 8.1H rot -1.86deg n=76 |  |
| deck-stairs | 1280x1600 | 09-122137475313001168.jpg | vp 3.6H rot -0.79deg n=31 | hose end inpainted out (bottom-right) |
| deck-cottage-wrap | 1600x1067 | deck-cottage-wrap.jpeg | off | full-res original (batch3); recomposed 3:2 on deck + cottage, bare dirt cropped |
| deck-lake-view | 1280x1600 | deck-lake-view.jpeg | vp 6.7H rot -2.81deg n=28 | base = cropped site version from main 7b0496d (not redone) |
| fence-paver-walk | 1280x1600 | 03-122137475709001168.jpg | no lines | left 10% cropped (yellow pole) |
| fence-beside-house | 1280x1600 | 04-122137475667001168.jpg | vp 2.7H rot -5.20deg n=12 | yellow scrap inpainted out |
| fence-gate | 1600x1066 | 06-122137475583001168.jpg | no lines |  |

## Trades

| file | size | source | upscale | description |
|---|---|---|---|---|
| trade-kitchens-hero | 1600x1066 | kitchen.jpg | 1.14 | White kitchen, island and brass hardware |
| trade-kitchens-detail | 1200x1500 | gray-kitchen-range.jpg | 0.74 | Range, hood and stacked-stone backsplash |
| trade-flooring-hero | 1600x1067 | bedroom-plank-floor.jpg | 0.44 | Bedroom with new plank floor |
| trade-flooring-detail | 1200x1500 | hallway-plank-floor.jpg | 1.13 | Plank floor and baseboard close-up |
| trade-millwork-hero | 1600x1066 | barn-door.jpg | 1.03 | White sliding barn door, black hardware |
| trade-millwork-detail-shaker-door | 1199x1500 | shaker-door.jpg | 0.76 | Shaker door and casing |
| trade-millwork-trim-detail-baseboard | 1200x1500 | baseboard-trim.jpg | 0.87 | Baseboard and casing close-up |
| trade-millwork-trim-detail-door-casing | 1200x1500 | door-trim-floor.jpg | 0.87 | Door casing meeting baseboard |
| trade-tile-hero | 1600x1066 | tile-backsplash-corner.jpg | 0.41 | Stacked-stone tile backsplash corner |
| trade-tile-detail | 1200x1500 | tile-backsplash-corner.jpg | 0.62 | Tile close-up |
| candidates/trade-decks-hero-A | 1600x1066 | xfer-r50.jpg | 0.88 | Wraparound deck, white rails, wide stairs and pergola (raw 50; ladder and chairs removed with GenerateImage, sky cleaned; real-photo detail re-applied) |
| candidates/trade-decks-hero-B | 1600x1067 | xfer-r51.jpg | 0.8 | Pergola deck with white posts and black balusters looking to the pool (raw 51; ladder, chair, shoes and bags removed) |
| candidates/trade-decks-detail-A | 1200x1500 | 51-122100769251001168.jpg | 1.2 | White rail post, black balusters and deck boards (raw 51, untouched area) |
| candidates/trade-decks-detail-B | 1200x1500 | deck-stairs.jpg | 1.03 | Stair rail with black balusters (raw 09) |
| candidates/trade-fences-hero-A | 1600x1067 | gen-r05b.jpg | 1.49 | Long horizontal privacy fence run beside a white garage, relit to soft even light (raw 05 via GenerateImage) |
| candidates/trade-fences-hero-B | 1600x1067 | xfer-r04.jpg | 1.06 | Horizontal fence with finished end return beside a white house, tree shadows removed (raw 04; real-photo detail re-applied) |
| candidates/trade-fences-detail-A | 1199x1500 | xfer-r04.jpg | 1.3 | Fence end return: boards, posts and cap (raw 04) |
| candidates/trade-fences-detail-B | 1199x1500 | fence-gate.jpg | 1.38 | Gate with black hinges and latch (raw 06) |

Defaults: trade-decks-hero/-detail and trade-fences-hero/-detail are copies of candidate A. Swap in B if preferred.

AI edits (GenerateImage): raw 50 and raw 51 decks (ladder, chairs, shoes and bags removed, sky cleaned; original photo detail re-applied via xfer.py so the real boards and rails are preserved), raw 05 and raw 04 fences (relit to soft even light / tree shadows reduced), and a living-barn-doors wall patch. No structure or craftsmanship was altered.

Truck images: copied unchanged from assets/v2/truck.