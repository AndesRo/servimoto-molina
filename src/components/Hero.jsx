import { MessageCircle, ArrowDown } from 'lucide-react'
import { business, whatsappUrl } from '../data/business'
import { usePrefersReducedMotion } from '../hooks'
import OpenStatus from './OpenStatus'

export default function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        {reduced ? (
          <img className="hero__poster" src="/images/principal.jpg" alt="" width="1280" height="720" fetchpriority="high" />
        ) : (
          <video
            className="hero__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-poster.webp"
            tabIndex={-1}
          >
            <source src="/videos/video 2.mp4" type="video/mp4" />
            <source src="/videos/hero-loop.webm" type="video/webm" />
          </video>
        )}
        <div className="hero__overlay" />
      </div>

      <div className="hero__content">
        <p className="hero__badge">{business.badge}</p>
        <h1 id="hero-title" className="hero__title">
          SERVIMOTO <span>MOLINA</span>
        </h1>
        <p className="hero__tagline">{business.tagline}</p>
        <p className="hero__text">{business.description}</p>
        <p className="hero__text hero__text--extra">{business.descriptionExtra}</p>
        <div className="hero__actions">
          <a className="btn btn--primary btn--lg" href="#servicios">
            Conocer nuestros servicios
            <ArrowDown size={20} aria-hidden="true" />
          </a>
          <a
            className="btn btn--outline btn--lg"
            href={whatsappUrl(business.messages.general)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} aria-hidden="true" />
            Contactar por WhatsApp
          </a>
        </div>
        <OpenStatus className="open-status--hero" />
      </div>
      <div className="hero__stripe" aria-hidden="true" />
    </section>
  )
}