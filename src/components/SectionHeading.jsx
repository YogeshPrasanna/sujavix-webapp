import { actions, headings } from '../data/copy'
import { Link, useLocation } from 'react-router'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { pages, siteConfig as site, getWhatsAppUrl } from '../data/siteConfig'

export const number = (n) => String(n + 1).padStart(2, '0')
export function WhatsApp({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 17.4a9.8 9.8 0 1 1 3.1 3L2 22l2-4.6Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M8.4 6.9c-.5 0-1.5 1.1-1.5 2.4 0 2.8 4.4 7.6 7.8 7.6 1.3 0 2.6-.9 2.6-2.2 0-.4-2.5-1.7-2.8-1.6-.4 0-.9 1.3-1.4 1.2-1.5-.5-3.2-2.2-3.6-3.3-.1-.5 1-1 1-1.5 0-.2-1-2.5-1.2-2.6Z"
        fill="currentColor"
      />
    </svg>
  )
}
export function Chat({ children = actions.enquire, message, style = 'outline-light' }) {
  return (
    <a className={'btn ' + style} href={getWhatsAppUrl(message)} target="_blank" rel="noreferrer">
      <WhatsApp />
      {children}
    </a>
  )
}
export default function SectionHeading({ index, label, children, section }) {
  const [eyebrow, title] = headings[section] ?? [label, children]
  return (
    <div className="heading">
      <div className="eyebrow">
        {index && <>{index} &nbsp; / &nbsp; </>}
        {eyebrow}
      </div>
      <h2>{title}</h2>
    </div>
  )
}
export function Banner() {
  const [page, title, description] = pages[useLocation().pathname.toLowerCase().replace(/\/+$/, '')]
  return (
    <div
      className="banner dark"
      style={{
        backgroundImage: `linear-gradient(100deg,#061021 5%,#061021c9 60%,#06102166),url(${site.hero[0].poster})`,
      }}
    >
      <div className="wrap">
        <div className="micro flex items-center gap-3">
          <Link to="/">Home</Link>
          <ChevronRight size={13} />
          {page}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  )
}
export function Callout({ products = false }) {
  return (
    <section className="dark callout">
      <div className="wrap">
        <div>
          <h2>{site.callout}</h2>
          <p>{site.invitation}</p>
        </div>
        <div className="actions">
          <Link className="btn gold" to="/contact">
            {actions.quote} <ArrowUpRight />
          </Link>
          {products ? (
            <Link className="btn outline-light" to="/products">
              {actions.stones}
            </Link>
          ) : (
            <Chat />
          )}
        </div>
      </div>
    </section>
  )
}
