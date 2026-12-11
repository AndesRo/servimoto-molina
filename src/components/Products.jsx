import { MessageCircle } from 'lucide-react'
import { productImages } from '../data/products'
import { business, whatsappUrl } from '../data/business'

export default function Products() {
  return (
    <section id="repuestos" className="products" aria-labelledby="repuestos-title">
      <div className="products__grid">
        <div className="products__text" data-reveal>
          <p className="eyebrow eyebrow--dark">Repuestos y accesorios</p>
          <h2 id="repuestos-title" className="section__title section__title--dark">
            ENCUENTRA LO QUE <span>TU MOTO</span> NECESITA
          </h2>
          <p className="products__lead">
            Consulta por disponibilidad de repuestos y accesorios directamente con nosotros.
          </p>
          <a
            className="btn btn--dark btn--lg"
            href={whatsappUrl(business.messages.parts)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} aria-hidden="true" />
            Consultar por WhatsApp
          </a>
        </div>

        <figure className="products__img products__img--a" data-reveal>
          <img src={productImages[0].src} alt={productImages[0].alt} loading="lazy" width="1200" height="900" />
          <figcaption>{productImages[0].caption}</figcaption>
        </figure>
        <figure className="products__img products__img--b" data-reveal>
          <img src={productImages[1].src} alt={productImages[1].alt} loading="lazy" width="1200" height="900" />
          <figcaption>{productImages[1].caption}</figcaption>
        </figure>
        <figure className="products__img products__img--c" data-reveal>
          <img src={productImages[2].src} alt={productImages[2].alt} loading="lazy" width="1200" height="900" />
          <figcaption>{productImages[2].caption}</figcaption>
        </figure>
      </div>
    </section>
  )
}
