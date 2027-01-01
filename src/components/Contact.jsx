import { MessageCircle, Mail, MapPin, Clock } from 'lucide-react'
import {
  business,
  fullAddress,
  mapsUrl,
  emailUrl,
  whatsappUrl,
} from '../data/business'
import OpenStatus from './OpenStatus'
import Storefront from './Storefront'

export default function Contact() {
  return (
    <section id="contacto" className="contact" aria-labelledby="contacto-title">
      <div className="container">
        <header className="contact__head" data-reveal>
          <p className="eyebrow eyebrow--dark">Contacto</p>
          <h2 id="contacto-title" className="section__title section__title--dark">
            VISÍTANOS O <span>ESCRÍBENOS</span>
          </h2>
          <p className="contact__lead">
            ¿Buscas un taller de motos en Molina? Contáctanos para consultar
            por reparación, mantención, repuestos, accesorios y diagnóstico
            eléctrico de motocicletas. Visítanos en nuestro local.
          </p>
        </header>

        <ul className="contact__list">
          <li className="contact__row" data-reveal>
            <MessageCircle className="contact__icon" size={36} aria-hidden="true" />
            <div className="contact__info">
              <h3>WhatsApp</h3>
              <a href={whatsappUrl(business.messages.general)} target="_blank" rel="noopener noreferrer">
                {business.whatsapp.display}
              </a>
            </div>
            <a
              className="btn btn--dark"
              href={whatsappUrl(business.messages.general)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribir por WhatsApp
            </a>
          </li>

          <li className="contact__row" data-reveal>
            <Mail className="contact__icon" size={36} aria-hidden="true" />
            <div className="contact__info">
              <h3>Correo electrónico</h3>
              <a href={emailUrl}>{business.email}</a>
            </div>
            <a className="btn btn--dark" href={emailUrl}>
              Enviar correo
            </a>
          </li>

          <li className="contact__row" data-reveal>
            <MapPin className="contact__icon" size={36} aria-hidden="true" />
            <div className="contact__info">
              <h3>Dirección</h3>
              <address>{fullAddress}</address>
            </div>
            <a className="btn btn--dark" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              Ver en Google Maps
            </a>
          </li>

          <li className="contact__row contact__row--hours" data-reveal>
            <Clock className="contact__icon" size={36} aria-hidden="true" />
            <div className="contact__info">
              <h3>Horarios de atención</h3>
              <OpenStatus />
              <dl className="hours">
                {business.hours.map((h) => (
                  <div key={h.days} className={h.closed ? 'is-closed' : ''}>
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        </ul>
      </div>

      <Storefront />
    </section>
  )
}