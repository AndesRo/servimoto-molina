import { MessageCircle } from 'lucide-react'
import { services } from '../data/services'
import { whatsappUrl } from '../data/business'

export default function Services() {
  return (
    <section id="servicios" className="section services" aria-labelledby="servicios-title">
      <div className="container">
        <header className="section__head" data-reveal>
          <p className="eyebrow">Qué hacemos</p>
          <h2 id="servicios-title" className="section__title">
            NUESTROS <span>SERVICIOS</span>
          </h2>
        </header>
      </div>

      <ol className="services__list">
        {services.map((s, i) => {
          const Icon = s.icon
          return (
            <li key={s.id} className={`service ${i % 2 ? 'service--reverse' : ''}`} data-reveal>
              <div className="service__image">
                <img src={s.image} alt={s.alt} loading="lazy" width="1200" height="900" />
              </div>
              <div className="service__body">
                <span className="service__number" aria-hidden="true">{s.number}</span>
                <Icon className="service__icon" size={34} aria-hidden="true" />
                <h3 className="service__title">{s.title}</h3>
                <p className="service__text">{s.description}</p>
                <a
                  className="link-arrow"
                  href={whatsappUrl(s.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Consultar por WhatsApp: ${s.title}`}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Consultar por WhatsApp
                </a>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
