import { getWhatsAppUrl } from '../data/siteConfig'
import { WhatsApp } from './SectionHeading'
export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      className="float-chat"
      aria-label="Quick enquiry on WhatsApp"
      target="_blank"
      rel="noreferrer"
    >
      <WhatsApp size={29} />
    </a>
  )
}
