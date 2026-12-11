import { MessageCircle } from 'lucide-react'
import { business, whatsappUrl } from '../data/business'

export default function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href={whatsappUrl(business.messages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
    >
      <MessageCircle size={30} aria-hidden="true" />
      <span className="wa-float__label">WhatsApp</span>
    </a>
  )
}
