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
      <svg
        className="wa-float__wheel"
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="32" cy="32" r="29" strokeWidth="6" strokeDasharray="5 3" />
        <circle cx="32" cy="32" r="22" strokeWidth="2.5" />
        <g strokeWidth="2.2" strokeLinecap="round">
          <path d="M32 32V10M32 32V54M32 32H10M32 32H54" />
          <path d="M32 32L16.4 16.4M32 32L47.6 47.6M32 32L47.6 16.4M32 32L16.4 47.6" />
        </g>
        <circle cx="32" cy="32" r="5" fill="currentColor" strokeWidth="0" />
      </svg>
      <span className="wa-float__label">WhatsApp</span>
    </a>
  )
}