// TODO: Replace with client detail — approve editorial headings, calls to action and buyer messages.
export const headings = {
  documentary: ['Our process', 'From quarry to container'],
  facility: ['Inside the facility', 'Stone in the making'],
  collection: ['The collection', 'Explore by stone'],
  records: ['Trade documentation', 'Certifications & compliance'],
  story: ['Our story', 'Stone from India'],
  standards: ['Export standards', 'Why Sujavix Global'],
  team: ['Our team', 'Meet the export desk'],
  freight: ['Export logistics', 'Packing & freight'],
  gallery: ['In the yard', 'Machinery & facilities'],
  quote: ['Trade enquiry', 'Request a quote'],
  faq: ['Buyer FAQs', 'Before you order'],
}
export const actions = {
  quote: 'Get a Quote',
  explore: 'Explore Stone Collection',
  enquire: 'WhatsApp Enquiry',
  watch: 'Watch Film',
  process: 'Explore process',
  status: 'View status',
  stones: 'Explore Stones',
  video: 'Arrange a video call',
  document: 'View Document',
  source: 'Request sourcing',
  whatsapp: 'Enquire on WhatsApp',
  sendChat: 'Send via WhatsApp',
  sendMail: 'Send via Email',
  home: 'Return Home',
}
export const showroom = {
  expand: 'Expand Full Slab',
  preview: 'Texture preview',
  note: 'Actual slabs vary.',
}
export const enquiry = {
  greeting: 'Hello Sujavix Global,',
  request: 'I would like a quote for the following enquiry.',
  inspection: 'Hello Sujavix Global, I would like to arrange a live HD slab inspection.',
  handoff: (email) =>
    'Your draft is ready. Review and send it in ' +
    (email ? 'your email app' : 'WhatsApp') +
    '. If it didn’t open, check your app or browser settings.',
  map: 'Contact the export desk for directions.',
  desk: 'Export desk',
  locations: ['Admin office', 'Yard / Warehouse', 'Business hours'],
}
export const footer = {
  links: 'Quick Links',
  collection: 'Stone Collection',
  desk: 'Global Contact',
  copyright: (name) => '© 2026 ' + name + '. All rights reserved.',
}
