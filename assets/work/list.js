/* Walters Home Repair & Renovations jobs. Edit this list to change the gallery.
   Photos are Walters' own finished work from their Facebook page. Every photo
   shows finished work only. Each photo has a -1600.jpg (max 1800px long edge)
   and an -800.jpg size for the srcset. "trades" tags each photo for the trade
   filter on work.html and walters.html (ids are listed in window.DC_TRADES). */

/* Trades in display order. holland: true marks trades whose photos are not
   published yet and that link to the proposed Holland townhomes instead. */
window.DC_TRADES = [
  { id: "kitchens", label: "Kitchens and full remodels" },
  { id: "flooring", label: "Flooring" },
  { id: "millwork", label: "Millwork and trim" },
  { id: "tile", label: "Tile" },
  { id: "decks", label: "Decks and rails" },
  { id: "fences", label: "Fences" },
  { id: "framing", label: "Framing" },
  { id: "multifamily", label: "Multifamily", holland: true },
  { id: "newbuild", label: "New construction", holland: true }
];

window.DC_WORK = [
  {
    src: "/assets/work/walters/kitchen-1600.jpg",
    srcset: "/assets/work/walters/kitchen-800.jpg 600w, /assets/work/walters/kitchen-1600.jpg 864w",
    width: 864,
    height: 1152,
    alt: 'Finished kitchen with white shaker cabinets, brass hardware, a patterned backsplash, and a white island with woven stools under a skylight. Walters Home Repair & Renovations.',
    title: 'Finished kitchen',
    caption: 'White shaker cabinets, brass hardware, and an island with seating.',
    trades: ["kitchens", "tile"]
  },
  {
    src: "/assets/work/walters/gray-kitchen-wide-1600.jpg",
    srcset: "/assets/work/walters/gray-kitchen-wide-800.jpg 600w, /assets/work/walters/gray-kitchen-wide-1600.jpg 864w",
    width: 864,
    height: 1152,
    alt: 'Wide view of a finished kitchen remodel with gray shaker cabinets, white quartz counters, a gray glass mosaic backsplash, stainless range and microwave, and a blue-gray peninsula. Walters Home Repair & Renovations.',
    title: 'Gray kitchen remodel',
    caption: 'Gray shaker cabinets, quartz counters, a mosaic backsplash, and a blue-gray peninsula.',
    trades: ["kitchens", "tile", "flooring"]
  },
  {
    src: "/assets/work/walters/gray-kitchen-range-1600.jpg",
    srcset: "/assets/work/walters/gray-kitchen-range-800.jpg 600w, /assets/work/walters/gray-kitchen-range-1600.jpg 864w",
    width: 864,
    height: 1152,
    alt: 'Finished gray kitchen with shaker cabinets around a stainless gas range and microwave, a mosaic backsplash, quartz counters, and the peninsula in the foreground. Walters Home Repair & Renovations.',
    title: 'Range and peninsula',
    caption: 'Gray shaker cabinets around the range, with the peninsula in front.',
    trades: ["kitchens", "tile", "flooring"]
  },
  {
    src: "/assets/work/walters/gray-kitchen-sink-1600.jpg",
    srcset: "/assets/work/walters/gray-kitchen-sink-800.jpg 600w, /assets/work/walters/gray-kitchen-sink-1600.jpg 864w",
    width: 864,
    height: 1152,
    alt: 'Finished gray kitchen sink wall with shaker cabinets, a gray glass mosaic backsplash, quartz counters, a stainless dishwasher, and a window above the sink. Walters Home Repair & Renovations.',
    title: 'Sink wall',
    caption: 'Gray shaker cabinets, a mosaic backsplash, and the sink under the window.',
    trades: ["kitchens", "tile"]
  },
  {
    src: "/assets/work/walters/tile-backsplash-corner-1600.jpg",
    srcset: "/assets/work/walters/tile-backsplash-corner-800.jpg 600w, /assets/work/walters/tile-backsplash-corner-1600.jpg 864w",
    width: 864,
    height: 1152,
    alt: 'Corner of a kitchen with a gray glass mosaic tile backsplash between blue-gray shaker cabinets and a white quartz countertop with brushed metal pulls. Walters Home Repair & Renovations.',
    title: 'Tile backsplash corner',
    caption: 'Glass mosaic tile backsplash above a quartz corner counter.',
    trades: ["tile", "kitchens"]
  },
  {
    src: "/assets/work/walters/bedroom-plank-floor-1600.jpg",
    srcset: "/assets/work/walters/bedroom-plank-floor-800.jpg 800w, /assets/work/walters/bedroom-plank-floor-1600.jpg 1800w",
    width: 1800,
    height: 1350,
    alt: 'Staged bedroom with a new wide plank floor, a gray upholstered headboard, nightstands, and a bay window. Walters Home Repair & Renovations.',
    title: 'Bedroom flooring',
    caption: 'Wide plank floor in a staged bedroom with a bay window.',
    trades: ["flooring"]
  },
  {
    src: "/assets/work/walters/entry-console-1600.jpg",
    srcset: "/assets/work/walters/entry-console-800.jpg 800w, /assets/work/walters/entry-console-1600.jpg 1800w",
    width: 1800,
    height: 1350,
    alt: 'Entry with a new plank floor, a wood console table, a cowhide rug, and a sliding glass door to the deck. Walters Home Repair & Renovations.',
    title: 'Entry flooring',
    caption: 'Plank floor by the entry, with a wood console and sliding door.',
    trades: ["flooring"]
  },
  {
    src: "/assets/work/walters/deck-brick-front-1600.jpg",
    srcset: "/assets/work/walters/deck-brick-front-800.jpg 800w, /assets/work/walters/deck-brick-front-1600.jpg 1800w",
    width: 1800,
    height: 1800,
    alt: 'Finished pressure-treated deck on a brick house, with vertical board skirting, a wood railing, and stairs at the right. Walters Home Repair & Renovations.',
    title: 'Deck and skirting',
    caption: 'Pressure-treated deck with vertical board skirting and stairs.',
    trades: ["decks"]
  },
  {
    src: "/assets/work/walters/deck-brick-corner-1600.jpg",
    srcset: "/assets/work/walters/deck-brick-corner-800.jpg 800w, /assets/work/walters/deck-brick-corner-1600.jpg 1800w",
    width: 1800,
    height: 1800,
    alt: 'Finished deck with vertical skirting and railings wrapping the back corner of a brick house, seen from the side. Walters Home Repair & Renovations.',
    title: 'Corner deck',
    caption: 'Deck wrapped around the back corner of a brick house.',
    trades: ["decks"]
  },
  {
    src: "/assets/work/walters/deck-boards-slider-1600.jpg",
    srcset: "/assets/work/walters/deck-boards-slider-800.jpg 800w, /assets/work/walters/deck-boards-slider-1600.jpg 1800w",
    width: 1800,
    height: 1800,
    alt: 'New deck boards and a wood railing beside a sliding glass door on a brick house. Walters Home Repair & Renovations.',
    title: 'Deck boards',
    caption: 'New deck boards and railing beside a sliding door.',
    trades: ["decks"]
  },
  {
    src: "/assets/work/walters/deck-stair-side-1600.jpg",
    srcset: "/assets/work/walters/deck-stair-side-800.jpg 800w, /assets/work/walters/deck-stair-side-1600.jpg 1800w",
    width: 1800,
    height: 1800,
    alt: 'Side view of finished deck stairs with wood railings rising to a railed deck on a brick house. Walters Home Repair & Renovations.',
    title: 'Deck stairs',
    caption: 'Stairs with railings rising to the deck.',
    trades: ["decks"]
  },
  {
    src: "/assets/work/walters/deck-backyard-1600.jpg",
    srcset: "/assets/work/walters/deck-backyard-800.jpg 600w, /assets/work/walters/deck-backyard-1600.jpg 864w",
    width: 864,
    height: 1152,
    alt: 'Finished raised wood deck with black balusters and railings behind a house with large windows. Walters Home Repair & Renovations.',
    title: 'Backyard deck',
    caption: 'Raised deck with black balusters behind the house.',
    trades: ["decks"]
  },
  {
    src: "/assets/work/walters/deck-stairs-1600.jpg",
    srcset: "/assets/work/walters/deck-stairs-800.jpg 600w, /assets/work/walters/deck-stairs-1600.jpg 864w",
    width: 864,
    height: 1152,
    alt: 'Finished wood deck landing and steps with black baluster railings and a string of lights. Walters Home Repair & Renovations.',
    title: 'Deck landing and stair',
    caption: 'Wood steps and black baluster railings.',
    trades: ["decks"]
  },
  {
    src: "/assets/work/walters/deck-cottage-wrap-1600.jpg",
    srcset: "/assets/work/walters/deck-cottage-wrap-800.jpg 600w, /assets/work/walters/deck-cottage-wrap-1600.jpg 1350w",
    width: 1350,
    height: 1800,
    alt: 'New raised wood deck with wood posts and black balusters wrapping a blue cottage with large windows, surrounded by trees. Walters Home Repair & Renovations.',
    title: 'Cottage deck',
    caption: 'New deck with black balusters wrapping a cottage.',
    trades: ["decks"]
  },
  {
    src: "/assets/work/walters/deck-lake-view-1600.jpg",
    srcset: "/assets/work/walters/deck-lake-view-800.jpg 600w, /assets/work/walters/deck-lake-view-1600.jpg 1350w",
    width: 1350,
    height: 1800,
    alt: 'New wood deck along a cottage, with a black baluster rail looking out to a lake. Walters Home Repair & Renovations.',
    title: 'Lake view deck',
    caption: 'Deck with a lake view and a black baluster rail.',
    trades: ["decks"]
  },
  {
    src: "/assets/work/walters/fence-paver-walk-1600.jpg",
    srcset: "/assets/work/walters/fence-paver-walk-800.jpg 600w, /assets/work/walters/fence-paver-walk-1600.jpg 864w",
    width: 864,
    height: 1152,
    alt: 'Finished horizontal-board cedar privacy fence along a paver walk under shade trees. Walters Home Repair & Renovations.',
    title: 'Privacy fence',
    caption: 'Horizontal cedar boards along a paver walk.',
    trades: ["fences"]
  },
  {
    src: "/assets/work/walters/fence-beside-house-1600.jpg",
    srcset: "/assets/work/walters/fence-beside-house-800.jpg 600w, /assets/work/walters/fence-beside-house-1600.jpg 864w",
    width: 864,
    height: 1152,
    alt: 'Finished horizontal cedar privacy fence running beside a house along a paver walk. Walters Home Repair & Renovations.',
    title: 'Fence beside the house',
    caption: 'Horizontal cedar fence running along the side yard.',
    trades: ["fences"]
  },
  {
    src: "/assets/work/walters/fence-long-run-1600.jpg",
    srcset: "/assets/work/walters/fence-long-run-800.jpg 800w, /assets/work/walters/fence-long-run-1600.jpg 1800w",
    width: 1800,
    height: 1350,
    alt: 'Long run of finished horizontal cedar privacy fence along a shaded paver walk between houses. Walters Home Repair & Renovations.',
    title: 'Long fence run',
    caption: 'Horizontal cedar fence down a shaded side yard.',
    trades: ["fences"]
  },
  {
    src: "/assets/work/walters/fence-gate-1600.jpg",
    srcset: "/assets/work/walters/fence-gate-800.jpg 800w, /assets/work/walters/fence-gate-1600.jpg 1800w",
    width: 1800,
    height: 1350,
    alt: 'Finished horizontal cedar fence with a matching gate and black hinges, framed by plants. Walters Home Repair & Renovations.',
    title: 'Fence gate',
    caption: 'Matching gate with black hinges, framed by plants.',
    trades: ["fences"]
  },
  {
    src: "/assets/work/walters/shaker-door-1600.jpg",
    srcset: "/assets/work/walters/shaker-door-800.jpg 800w, /assets/work/walters/shaker-door-1600.jpg 1024w",
    width: 1024,
    height: 1024,
    alt: 'Finished white two-panel shaker interior door with brushed nickel hardware and white trim. Walters Home Repair & Renovations.',
    title: 'Shaker door',
    caption: 'White two-panel door with brushed nickel hardware.',
    trades: ["millwork"]
  },
  {
    src: "/assets/work/walters/barn-door-1600.jpg",
    srcset: "/assets/work/walters/barn-door-800.jpg 800w, /assets/work/walters/barn-door-1600.jpg 1800w",
    width: 1800,
    height: 1800,
    alt: 'Finished white sliding barn door on a black track, beside a light wood dresser in a bedroom. Walters Home Repair & Renovations.',
    title: 'Barn door',
    caption: 'White sliding barn door on black hardware.',
    trades: ["millwork"]
  },
  {
    src: "/assets/work/walters/door-trim-floor-1600.jpg",
    srcset: "/assets/work/walters/door-trim-floor-800.jpg 800w, /assets/work/walters/door-trim-floor-1600.jpg 1800w",
    width: 1800,
    height: 1800,
    alt: 'White door casing and baseboard meeting new light wood-look plank flooring. Walters Home Repair & Renovations.',
    title: 'Trim and flooring',
    caption: 'Door casing and baseboard meeting new plank flooring.',
    trades: ["millwork", "flooring"]
  },
  {
    src: "/assets/work/walters/baseboard-trim-1600.jpg",
    srcset: "/assets/work/walters/baseboard-trim-800.jpg 800w, /assets/work/walters/baseboard-trim-1600.jpg 1800w",
    width: 1800,
    height: 1800,
    alt: 'New white baseboard and door casing on light wood-look plank flooring, beside a tiled shower curb. Walters Home Repair & Renovations.',
    title: 'Baseboard and trim',
    caption: 'New baseboard, door casing, and plank flooring.',
    trades: ["millwork", "flooring"]
  },
  {
    src: "/assets/work/walters/hallway-plank-floor-1600.jpg",
    srcset: "/assets/work/walters/hallway-plank-floor-800.jpg 800w, /assets/work/walters/hallway-plank-floor-1600.jpg 1800w",
    width: 1800,
    height: 1350,
    alt: 'Hallway with a new gray-brown plank floor, white baseboards, and white paneled doors. Walters Home Repair & Renovations.',
    title: 'Hallway flooring',
    caption: 'New plank floor running down a hallway with white trim.',
    trades: ["flooring", "millwork"]
  },
  {
    src: "/assets/work/walters/living-barn-doors-1600.jpg",
    srcset: "/assets/work/walters/living-barn-doors-800.jpg 600w, /assets/work/walters/living-barn-doors-1600.jpg 864w",
    width: 864,
    height: 1152,
    alt: 'Open living room with a new plank floor, sliding barn doors with glass panels, ceiling fans, and a glass door to the outside. Walters Home Repair & Renovations.',
    title: 'Living room flooring',
    caption: 'Open living room with plank flooring, barn doors, and ceiling fans.',
    trades: ["flooring", "millwork"]
  },
  {
    src: "/assets/work/walters/stair-landing-1600.jpg",
    srcset: "/assets/work/walters/stair-landing-800.jpg 600w, /assets/work/walters/stair-landing-1600.jpg 1350w",
    width: 1350,
    height: 1800,
    alt: 'Step-up landing with a new plank floor, a stair nosing, white baseboards, and a white door. Walters Home Repair & Renovations.',
    title: 'Landing and stair',
    caption: 'Plank floor on a step-up landing with stair nosing and baseboard.',
    trades: ["flooring", "millwork"]
  },
  {
    src: "/assets/work/walters/sage-room-opening-1600.jpg",
    srcset: "/assets/work/walters/sage-room-opening-800.jpg 600w, /assets/work/walters/sage-room-opening-1600.jpg 1350w",
    width: 1350,
    height: 1800,
    alt: 'Sage-green room with a new plank floor and white baseboards, opening through a wide doorway into the living room. Walters Home Repair & Renovations.',
    title: 'Sage-green room',
    caption: 'New plank floor in a sage-green room opening into the living room.',
    trades: ["flooring"]
  },
  {
    src: "/assets/work/walters/sage-room-1600.jpg",
    srcset: "/assets/work/walters/sage-room-800.jpg 600w, /assets/work/walters/sage-room-1600.jpg 1350w",
    width: 1350,
    height: 1800,
    alt: 'Small sage-green room with a new plank floor and white baseboards, seen from the doorway. Walters Home Repair & Renovations.',
    title: 'Small sage-green room',
    caption: 'Small sage-green room finished with new plank flooring.',
    trades: ["flooring"]
  }
];
