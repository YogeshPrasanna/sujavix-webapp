import { footer } from '../data/copy'
import { useState } from 'react'
import { Link } from 'react-router'
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'
import { siteConfig as site, getWhatsAppUrl, pages } from '../data/siteConfig'
import { categories } from '../data/products'
import { Logo } from './Navbar'
import { WhatsApp } from './SectionHeading'
import Dialog from './Dialog'

export function ContactLinks({ children }) {
  return (
    <div className="contacts">
      <a href={'tel:' + site.phone.replaceAll(' ', '')}>
        <Phone />
        {site.phone}
      </a>
      <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
        <WhatsApp />
        WhatsApp
      </a>
      <div className="flex items-center gap-3">
        <a href={'mailto:' + site.email}>
          <Mail />
          {site.email}
        </a>
        {children}
      </div>
      <p>
        <MapPin />
        {site.office}
      </p>
      {Object.entries(site.socials).map(
        ([name, url]) =>
          url && (
            <a key={name} href={url} rel="noreferrer" target="_blank">
              {name}
              <ArrowUpRight />
            </a>
          ),
      )}
    </div>
  )
}
export default function Footer() {
  const [policy, set] = useState('')
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            {/* Replace the white emblem and JPEG-derived logo with the white-text transparent SVG when available. */}
            <Logo />
            <p className="micro">{site.tagline}</p>
            <p>{site.promise}</p>
          </div>
          <div>
            <h3>{footer.links}</h3>
            {Object.entries(pages).map(([path, [label]]) => (
              <Link to={path} key={path}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>{footer.collection}</h3>
            {categories.map((cat) => (
              <Link key={cat} to={'/products?category=' + cat}>
                {cat}
              </Link>
            ))}
          </div>
          <div>
            <h3>{footer.desk}</h3>
            <ContactLinks />
          </div>
        </div>
        <div className="copyright">
          <span>{footer.copyright(site.name)}</span>
          {Object.keys(site.policies).map((label) => (
            <button key={label} onClick={() => set(label)}>
              {label}
            </button>
          ))}
        </div>
        {policy && (
          <Dialog title={policy} close={() => set('')}>
            <p className="p-8">{site.policies[policy]}</p>
          </Dialog>
        )}
      </div>
    </footer>
  )
}
