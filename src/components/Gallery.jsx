import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { gallery } from '../data/gallery'
import Lightbox from './Lightbox'

export default function Gallery() {
  const [index, setIndex] = useState(null)

  return (
    <section id="galeria" className="section gallery" aria-labelledby="galeria-title">
      <div className="container">
        <header className="section__head" data-reveal>
          <p className="eyebrow">Nuestro trabajo</p>
          <h2 id="galeria-title" className="section__title">
            <span>GALERÍA</span>
          </h2>
          <p className="gallery__note">
            Imágenes referenciales. Pronto, fotografías reales del taller.
          </p>
        </header>
      </div>

      <ul className="mosaic">
        {gallery.map((item, i) => (
          <li key={item.id} className={`mosaic__item mosaic__item--${item.size}`}>
            <button
              type="button"
              className="mosaic__btn"
              onClick={() => setIndex(i)}
              aria-label={`Ampliar imagen: ${item.category}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" width="1200" height="900" />
              <span className="mosaic__label">
                {item.category}
                <Maximize2 size={16} aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {index !== null && (
        <Lightbox
          items={gallery}
          index={index}
          onChange={setIndex}
          onClose={() => setIndex(null)}
        />
      )}
    </section>
  )
}
