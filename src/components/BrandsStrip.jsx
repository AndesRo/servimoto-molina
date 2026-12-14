import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { brands, brandsTitle } from '../data/brands'

function BrandList({ hidden = false }) {
    return (
        <ul className="brands__set" aria-hidden={hidden || undefined}>
            {brands.map((b) => (
                <li key={b.name} className="brands__item" style={{ '--h': b.h }}>
                    <img
                        src={b.src}
                        alt={hidden ? '' : b.name}
                        width={b.w}
                        height={b.hh}
                        decoding="async"
                        draggable="false"
                    />
                </li>
            ))}
        </ul>
    )
}

export default function BrandsStrip() {
    const [paused, setPaused] = useState(false)

    return (
        <section className="brands" aria-labelledby="marcas-title">
            <div className="brands__head">
                <h2 id="marcas-title" className="brands__title">{brandsTitle}</h2>
                <button
                    type="button"
                    className="brands__toggle"
                    onClick={() => setPaused((v) => !v)}
                    aria-pressed={paused}
                    aria-label={paused ? 'Reanudar carrusel de marcas' : 'Pausar carrusel de marcas'}
                >
                    {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                </button>
            </div>
            <div className={`brands__viewport ${paused ? 'is-paused' : ''}`}>
                <div className="brands__track">
                    <BrandList />
                    <BrandList hidden />
                </div>
            </div>
        </section>
    )
}