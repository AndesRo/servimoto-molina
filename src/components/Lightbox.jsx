import { useEffect, useRef } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ items, index, onChange, onClose }) {
  const closeRef = useRef(null)
  const item = items[index]
  const prev = () => onChange((index - 1 + items.length) % items.length)
  const next = () => onChange((index + 1) % items.length)

  useEffect(() => {
    const trigger = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      trigger?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Imagen ampliada: ${item.category}`}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        className="lightbox__close"
        aria-label="Cerrar imagen ampliada"
        onClick={onClose}
      >
        <X size={30} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="lightbox__nav lightbox__nav--prev"
        aria-label="Imagen anterior"
        onClick={(e) => {
          e.stopPropagation()
          prev()
        }}
      >
        <ChevronLeft size={34} aria-hidden="true" />
      </button>
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.alt} />
        <figcaption>
          {item.category} · {index + 1} / {items.length}
        </figcaption>
      </figure>
      <button
        type="button"
        className="lightbox__nav lightbox__nav--next"
        aria-label="Imagen siguiente"
        onClick={(e) => {
          e.stopPropagation()
          next()
        }}
      >
        <ChevronRight size={34} aria-hidden="true" />
      </button>
    </div>
  )
}
