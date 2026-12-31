import { prepareDraft } from '../data/enquiry'
import { actions, enquiry } from '../data/copy'
import { useState } from 'react'
import { Copy, Mail, Plus, Minus, MapPin } from 'lucide-react'
import { siteConfig as site, fields } from '../data/siteConfig'
import { categories } from '../data/products'
import { ContactLinks } from '../components/Footer'
import SectionHeading, { Banner, WhatsApp } from '../components/SectionHeading'

function Enquiry() {
  const [errors, set] = useState({})
  const [status, notify] = useState('')
  function send(e) {
    e.preventDefault()
    const form = e.currentTarget
    const email = e.nativeEvent.submitter?.value === 'email'
    const { errors, url } = prepareDraft(new FormData(form), email)
    set(errors)
    notify('')
    const first = Object.keys(errors)[0]
    if (first) {
      form.elements.namedItem(first).focus()
      return
    }
    if (email) window.location.href = url
    else window.open(url, '_blank', 'noopener,noreferrer')
    notify(enquiry.handoff(email))
  }
  return (
    <form noValidate onSubmit={send}>
      <SectionHeading section="quote" />
      <div className="field-grid">
        {fields.map(([id, label, type = 'text', required], i) => {
          const props = {
            name: id,
            required,
            'aria-invalid': !!errors[id],
            'aria-describedby': errors[id] ? id + '-error' : undefined,
            onChange: () => {
              set((old) => ({ ...old, [id]: null }))
              notify('')
            },
          }
          return (
            <label key={id} className={i > 7 ? 'full' : ''}>
              <span>
                {label}
                {required ? ' *' : ''}
              </span>
              {type === 'select' ? (
                <select {...props}>
                  <option value="">Select a category</option>
                  {[...categories, 'Multiple / Other'].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              ) : type === 'textarea' ? (
                <textarea {...props} rows="4" maxLength="800" />
              ) : (
                <input {...props} type={type} maxLength="100" />
              )}
              {errors[id] && <small id={id + '-error'}>{errors[id]}</small>}
            </label>
          )
        })}
      </div>
      <div className="actions">
        <button className="btn gold" value="whatsapp">
          <WhatsApp />
          {actions.sendChat}
        </button>
        <button className="btn outline" value="email">
          <Mail />
          {actions.sendMail}
        </button>
      </div>
      <div role="status">{status}</div>
    </form>
  )
}
function Desk() {
  const [copy, set] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      set('Email copied')
    } catch {
      set('Copy this address manually — ' + site.email)
    }
  }
  return (
    <aside className="dark desk">
      <h2>{enquiry.desk}</h2>
      <ContactLinks>
        <button aria-label="Copy email address" onClick={copyEmail}>
          <Copy size={17} />
        </button>
      </ContactLinks>
      <span role="status">{copy}</span>
      {enquiry.locations.map((title, i) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{[site.admin, site.yard, site.hours][i]}</p>
        </div>
      ))}
    </aside>
  )
}
function Question({ item: [q, a] }) {
  const [expanded, set] = useState(false)
  return (
    <div>
      <button aria-expanded={expanded} onClick={() => set(!expanded)}>
        {q}
        {expanded ? <Minus /> : <Plus />}
      </button>
      {expanded && <p>{a}</p>}
    </div>
  )
}
export default function Contact() {
  return (
    <>
      <Banner />
      <div className="wrap section">
        <div className="contact">
          <Enquiry />
          <Desk />
        </div>
        <div className="map">
          {site.maps ? (
            <iframe title="Head office map" loading="lazy" src={site.maps} />
          ) : (
            <>
              <MapPin />
              <p>{site.office}</p>
              <small>{enquiry.map}</small>
            </>
          )}
        </div>
        <section className="faq">
          <SectionHeading section="faq" />
          {site.faqs.map((item) => (
            <Question key={item[0]} item={item} />
          ))}
        </section>
      </div>
    </>
  )
}
