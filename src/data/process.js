export function media(base) {
  return { clip: base + '.mp4', poster: base + '.jpg' }
}
export const footage = (id) => media('/media/clips/clip_' + String(id).padStart(2, '0'))

// TODO: Replace with client detail — verify equipment, quality checks, inspection and freight terms.
export const stages = [
  {
    label: 'Quarry',
    title: 'Quarry Selection',
    heading: 'Quarry Selection & Block Grading',
    ...footage(0),
    copy: 'A good match starts at the quarry face. We compare the grain, colour and natural movement of each block with your reference before it goes to the cutting yard.',
    machinery: 'Diamond wire saws and block loaders',
    check: 'Block dimensions, fissures and shade consistency',
  },
  {
    label: 'Cutting',
    title: 'Block Cutting',
    heading: 'Gang-Saw & Multi-Wire Block Cutting',
    ...footage(5),
    copy: 'The cut determines how a vein will travel across a wall or floor. We plan the direction and slab thickness around your drawings, then keep adjoining cuts together.',
    machinery: 'Gang saws and multi-wire cutting lines',
    check: 'Cut direction, thickness and usable slab area',
  },
  {
    label: 'Polishing',
    title: 'Precision Polishing & Finishing',
    heading: 'Resin Line, Calibration & Surface Finishing',
    ...footage(6),
    copy: 'A calibrated surface gives the finish an even base. Depending on the stone and its intended use, the slabs pass through resin treatment, polishing or texturing.',
    machinery: 'Resin line, calibrators and multi-head polishers',
    check: 'Surface uniformity, flatness and edge condition',
  },
  {
    label: 'Dispatch',
    title: 'Seaworthy Export Dispatch',
    heading: 'Quality Inspection, ISPM-15 Packing & Container Dispatch',
    ...footage(9),
    copy: 'After you review the slabs, we group them by lot and check the bundle labels against the packing list. The loading team secures each bundle for its journey to port.',
    machinery: 'Gantry cranes and container loading equipment',
    check: 'Bundle IDs, restraint points and loading photographs',
  },
]
export const finishes = {
  Polished: 'A reflective surface that brings out fine veining and deep colour.',
  Honed: 'A smooth, low-sheen face with a soft feel underfoot.',
  Flamed: 'Heat creates a coarse, open texture on suitable stone.',
  Leathered: 'A softly undulating texture that follows the mineral grain.',
  Brushed: 'Brushes soften high points to leave a gently worn surface.',
  Sandblasted: 'A fine, evenly textured face with a muted colour.',
  Tumbled: 'Rounded edges and a weathered surface for an aged appearance.',
  'Natural Cleft': 'The natural relief left when stone is split along its bedding plane.',
}
export const inspection = {
  title: 'See your slabs before they ship.',
  copy: 'Schedule a live HD video inspection with our export desk. Ask for a close look at a vein, check the thickness on camera and match bundle numbers to your order before release.',
}
export const logistics = [
  [
    'Wooden A-frames',
    'Bundled slabs travel upright on braced supports. Confirm ISPM-15 treatment and marks for the destination.',
  ],
  [
    'Surface protection',
    'Foam protects vulnerable edges and corners. Moisture barriers help protect the finished faces in transit.',
  ],
  [
    'Loading & freight',
    'Supervised loading with photographs. Request FOB at the named port of shipment or CIF to your destination port.',
  ],
]
export const gallery = [
  'Quarry panorama',
  'Block handling',
  'Block selection',
  'The block yard',
  'Cutting line',
  'Diamond wire cutting',
  'Polishing line',
  'Slab inspection',
  'Inside the warehouse',
  'Container loading',
  'Container sealing',
].map((title, id) => ({ title, ...footage(id) }))
