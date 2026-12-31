import { siteConfig, fields, getWhatsAppUrl, enquirySubject } from './siteConfig.js'
import { enquiry } from './copy.js'

export function prepareDraft(values, email) {
  const errors = {}
  const body = [enquiry.greeting, enquiry.request, '']
  for (const [id, label, type, required] of fields) {
    const value = values.get(id)?.trim() || ''
    if (required && !value) errors[id] = 'Please enter ' + label.toLowerCase() + '.'
    else if (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      errors[id] = 'Enter a valid email address.'
    else if (
      type === 'tel' &&
      value &&
      (!/^[+\d() .-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g, '')))
    )
      errors[id] = 'Enter a phone number with 7–15 digits.'
    if (value) body.push(label + ': ' + value)
  }
  if (Object.keys(errors).length) return { errors }
  const text = body.join('\n')
  const url = email
    ? 'mailto:' +
      siteConfig.email +
      '?subject=' +
      encodeURIComponent(enquirySubject) +
      '&body=' +
      encodeURIComponent(text)
    : getWhatsAppUrl(text)
  return { errors, url }
}
