// TODO: Replace with client detail — only publish after checking the approved scans and scope.
export const certificates = [
  'GST Registration',
  'IEC — Import Export Code',
  'MSME Udyam Registration',
  'ISO 9001 Quality Compliance',
  'ISPM-15 Export Packaging',
  'Phytosanitary / Fumigation Docs',
  'Trade Association / Chamber Membership',
].map((title) => ({
  title,
  status: 'Sample / Pending Upload',
  note: 'Pending Client PDF / Scan',
  preview: null,
  download: null,
}))
export const assurance = {
  title: 'Independent inspection',
  copy: 'Ask our export desk about SGS or another third-party inspection. We’ll confirm the scope, timing and cost for your order before dispatch.',
}
