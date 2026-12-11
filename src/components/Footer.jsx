import { Instagram, Facebook, MapPin, MessageCircle, Mail } from 'lucide-react'
import Logo from './Logo'
import { business, fullAddress, navLinks, whatsappUrl, emailUrl, mapsUrl } from '../data/business'
import { services } from '../data/services'

export default function Footer() {
  const { instagram, facebook } = business.social
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo variant="dark" />
          <p>
            Taller de motocicletas en Molina. Reparación, mantención, repuestos, accesorios y
            diagnóstico de fallas eléctricas.
          </p>
          {(instagram || facebook) && (
            <div className="footer__social">
              {instagram && (
                <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Servimoto Molina">
                  <Instagram size={22} aria-hidden="true" />
                </a>
              )}
              {facebook && (
                <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook de Servimoto Molina">
                  <Facebook size={22} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        <nav className="footer__col" aria-label="Enlaces del sitio">
          <h2>Navegación</h2>
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2>Servicios</h2>
          <ul>
            {services.map((s) => (
              <li key={s.id}>
                <a href="#servicios">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h2>Contacto</h2>
          <ul className="footer__contact">
            <li>
              <MapPin size={16} aria-hidden="true" />
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer">{fullAddress}</a>
            </li>
            <li>
              <MessageCircle size={16} aria-hidden="true" />
              <a href={whatsappUrl(business.messages.general)} target="_blank" rel="noopener noreferrer">
                {business.whatsapp.display}
              </a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={emailUrl}>{business.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <p>© {year} {business.name}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
