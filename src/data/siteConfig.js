import { gallery, media, stages } from './process.js'

export const siteConfig = {
  name: 'SUJAVIX GLOBAL',
  tagline: 'CONNECTING VALUE. BUILDING TRUST.',
  domain: 'www.sujavix.com',
  email: 'vikas@sujavix.com',
  phone: '+91 70267 51365',
  office: 'Mrutyunjaya Layout, Tiptur, Tumakuru District, Karnataka, India – 572201',
  admin:
    '#11, Akhilesh Nivasa, 3rd Main, Opp. Pillar 38, Shakambarinagar, Bangalore, Karnataka, India – 560070',
  logo: '/assets/brand/logo.png',
  // TODO: Replace with client detail — illustrative factory, not a site photograph.
  backdrop: '/media/showroom-factory.webp',
  // TODO: Replace with client detail — confirm WhatsApp, yard, hours, coordinates, profiles and team bios.
  whatsapp: '917026751365',
  yard: 'Contact us for the collection address and a yard appointment.',
  hours: 'Please arrange calls and visits in advance (India Standard Time).',
  maps: '',
  socials: { Instagram: '', LinkedIn: '', Facebook: '', YouTube: '', IndiaMART: '' },
  team: [
    {
      name: 'Vikas R',
      role: 'International Business Development',
      bio: 'For stone selection, trade enquiries and export coordination.',
      photo: '',
    },
  ],
  // TODO: Replace with client detail — approve all draft brand and service copy.
  promise: 'Indian natural stone, selected at source and prepared for projects worldwide.',
  story: [
    'From our base in Tiptur, Karnataka, we connect buyers around the world with Indian granite, marble, limestone and sandstone.',
    'A sample can show a colour. It takes a full slab to see how the veins meet, how the grain shifts and how a finish catches the light. We help you make those decisions while the stone is still in India.',
  ],
  vision: 'Make Indian natural stone easier to specify and source for projects around the world.',
  mission:
    'Keep buyers close to their stone, from the first block selection to the last bundle in the container.',
  pillars: [
    ['Source-Level Control', 'Compare blocks at the quarry against a project reference.'],
    ['Made to Specification', 'Plan forms, dimensions and finishes around your drawings.'],
    ['Calibrated Precision', 'Check slab thickness and surface consistency by batch.'],
    ['Live Pre-Dispatch Inspection', 'Review your actual bundles on a live HD call.'],
    ['Seaworthy Packaging', 'Protect edges, brace slabs and check each load.'],
    [
      'Seamless Export Paperwork',
      'Coordinate the packing list and trade documents with your shipment.',
    ],
  ],
  trust: [
    'Direct Quarry Sourcing',
    'Export-Grade Finishing',
    'Live HD Video Slab Inspection',
    'Global Container Dispatch',
  ],
  hero: stages.map(({ label }, i) => ({
    label,
    ...media('/media/' + label.toLowerCase()),
    eyebrow: [
      'From the quarries of India',
      'Precision block cutting',
      'Surface finishing',
      'Worldwide dispatch',
    ][i],
    headline: [
      ['India’s Finest', 'Natural Stone.'],
      ['Every Cut,', 'Considered.'],
      ['The Art of', 'Finishing.'],
      ['From India,', 'to the World.'],
    ][i],
    subtitle: 'CONNECTING VALUE. BUILDING TRUST.',
  })),
  mosaic: [
    { ...gallery[5], ...media('/media/cutting') },
    { ...gallery[6], ...media('/media/polishing') },
    { stone: 'granite-blue-dunes' },
    { promise: 'Precision-Graded. Export Ready.' },
    gallery[7],
    { stone: 'granite-black-forest' },
    { ...gallery[9], ...media('/media/dispatch') },
  ],
  quote: 'Every slab holds a piece of India’s landscape, shaped for the spaces you build.',
  callout: 'Tell us what you’re building.',
  invitation: 'Share your drawings, quantities or reference photos for a tailored export quote.',
  // TODO: Replace with client detail — confirm commercial responses and policies.
  faqs: [
    [
      'What is the minimum order quantity (MOQ)?',
      'It depends on the stone, format and freight route. Send your preferred size and quantity for a lot-specific minimum.',
    ],
    [
      'Which thicknesses and sizes are available?',
      'Ask for current slab dimensions and calibrated thicknesses. For cut-to-size orders, include drawings and tolerances.',
    ],
    [
      'Can you dispatch a sample box?',
      'Send a shortlist of stones and finishes with your delivery postcode. We’ll confirm sample availability and courier costs.',
    ],
    [
      'Can I inspect slabs on a live video call?',
      'Yes. Arrange an HD video call to check the grain, finish, dimensions and bundle numbers before dispatch.',
    ],
    [
      'Which shipping terms do you offer (FOB / CIF)?',
      'Request an FOB quote at the loading port or a CIF quote including freight and insurance to the named destination port.',
    ],
    [
      'What is the typical production and dispatch lead time?',
      'Stock, cutting, finishing and sailing schedules all affect timing. The export desk will confirm a schedule with your quotation.',
    ],
  ],
  policies: {
    Privacy:
      'This form prepares a draft in WhatsApp or your email app. You choose whether to send it. Contact the export desk with privacy questions. Full policy pending review.',
    Terms:
      'Images are indicative. Confirm the selected lot, dimensions, packaging and delivery terms in a written quotation. Full trading terms pending review.',
  },
}
export const getWhatsAppUrl = (
  message = 'Hello Sujavix Global, I’d like to enquire about natural stone for export.',
) => 'https://wa.me/' + siteConfig.whatsapp + '?text=' + encodeURIComponent(message)

export const pages = {
  '/': ['Home', 'Indian Natural Stone Exports', siteConfig.promise],
  '/products': [
    'Products',
    'Stone Collection',
    'Explore granite, limestone, marble and sandstone for your project.',
  ],
  '/process': [
    'Process',
    'Process & Infrastructure',
    'One team follows your stone from quarry selection to the loading port.',
  ],
  '/about': ['About', 'About Sujavix Global', 'Connecting Value. Building Trust.'],
  '/certifications': [
    'Certifications',
    'Certifications & Compliance',
    'Check the status of trade documents and request the records you need for import.',
  ],
  '/contact': [
    'Contact',
    'Contact Our Export Desk',
    'Share your requirements for stone selection, availability and export pricing.',
  ],
}
export const fields = [
  ['name', 'Full Name', 'text', true],
  ['company', 'Company Name'],
  ['city', 'Country / City', 'text', true],
  ['email', 'Email', 'email', true],
  ['phone', 'Phone / WhatsApp', 'tel'],
  ['category', 'Stone Category', 'select', true],
  ['stone', 'Preferred Stone Name / Reference'],
  ['finish', 'Finish & Thickness'],
  ['quantity', 'Approx. Quantity / Container Requirement'],
  ['message', 'Project Message', 'textarea'],
]
export const enquirySubject = 'Natural stone trade enquiry'
