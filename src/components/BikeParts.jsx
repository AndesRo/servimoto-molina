import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { parts } from '../data/bikeParts'
import { whatsappUrl } from '../data/business'

// Posición de cada punto numerado sobre la ilustración (coordenadas del viewBox 900 x 480).
const spots = {
    neumaticos: [776, 386],
    frenos: [734, 314],
    suspension: [628, 222],
    motor: [484, 300],
    transmision: [292, 322],
    electrico: [298, 268],
    luces: [660, 176],
    escape: [352, 408],
    admision: [418, 266],
    controles: [556, 132],
}

export default function BikeParts() {
    const [activeId, setActiveId] = useState('motor')
    const active = parts.find((p) => p.id === activeId)
    const activeIndex = parts.findIndex((p) => p.id === activeId) + 1
    const cls = (id) => `bike-part${id === activeId ? ' is-active' : ''}`

    return (
        <section id="conoce-tu-moto" className="section bike" aria-labelledby="bike-title">
            <div className="container">
                <header className="bike__head" data-reveal>
                    <p className="eyebrow">Conoce tu moto</p>
                    <h2 id="bike-title" className="section__title">
                        PARTES Y <span>FALLAS COMUNES</span>
                    </h2>
                    <p className="bike__lead">
                        Toca un punto de la moto, o elige una parte de la lista, para ver qué hace y qué señales
                        suelen avisar que necesita revisión.
                    </p>
                </header>

                <div className="bike__layout" data-reveal>
                    <div className="bike__visual">
                        <svg
                            className="bike__svg"
                            viewBox="60 96 800 370"
                            role="group"
                            aria-label="Ilustración de una motocicleta con sus partes principales"
                        >
                            <defs>
                                <linearGradient id="bk-metal" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0" stopColor="#e9e9e9" />
                                    <stop offset="0.5" stopColor="#9a9a9a" />
                                    <stop offset="1" stopColor="#5e5e5e" />
                                </linearGradient>
                                <linearGradient id="bk-tank" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0" stopColor="#ff8a33" />
                                    <stop offset="1" stopColor="#e85d00" />
                                </linearGradient>
                                <linearGradient id="bk-engine" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0" stopColor="#4a4a4a" />
                                    <stop offset="1" stopColor="#262626" />
                                </linearGradient>
                            </defs>

                            {/* sombra en el suelo */}
                            <ellipse cx="450" cy="448" rx="400" ry="9" fill="rgba(255,255,255,0.07)" />

                            {/* guardabarros trasero */}
                            <path d="M104 292 Q196 214 302 282" fill="none" stroke="#1f1f1f" strokeWidth="9" strokeLinecap="round" />

                            {/* neumático y llanta trasera */}
                            <g className={cls('neumaticos')}>
                                <circle cx="200" cy="340" r="86" fill="none" stroke="#101010" strokeWidth="28" />
                                <circle cx="200" cy="340" r="99" fill="none" stroke="#3b3b3b" strokeWidth="1.5" />
                                {[0, 1, 2, 3, 4, 5].map((i) => (
                                    <path key={i} d="M200 262v-9" stroke="#2a2a2a" strokeWidth="5" strokeLinecap="round" transform={`rotate(${i * 60 + 18} 200 340)`} />
                                ))}
                            </g>
                            <g>
                                <circle cx="200" cy="340" r="68" fill="#161616" stroke="#b9b9b9" strokeWidth="5" />
                                {[0, 1, 2, 3, 4].map((i) => (
                                    <path key={i} d="M200 340 L 193 282 L 207 282 Z" fill="#8d8d8d" stroke="#bdbdbd" strokeWidth="1.5" transform={`rotate(${i * 72 + 20} 200 340)`} />
                                ))}
                                <circle cx="200" cy="340" r="13" fill="#d0d0d0" stroke="#666" strokeWidth="3" />
                            </g>

                            {/* brazo oscilante */}
                            <path d="M360 296 L206 334 L206 350 L366 324 Z" fill="#262626" stroke="#8a8a8a" strokeWidth="3" strokeLinejoin="round" />

                            {/* cadena y piñones */}
                            <g className={cls('transmision')}>
                                <circle cx="200" cy="340" r="38" fill="none" stroke="#c9b84a" strokeWidth="6" strokeDasharray="4 3" />
                                <circle cx="398" cy="352" r="18" fill="#8d8d8d" stroke="#c9b84a" strokeWidth="4" strokeDasharray="3 2" />
                                <path d="M398 334 L 204 302" stroke="#d9c85a" strokeWidth="5" strokeDasharray="4 3" />
                                <path d="M398 370 L 204 378" stroke="#d9c85a" strokeWidth="5" strokeDasharray="4 3" />
                            </g>

                            {/* amortiguador trasero */}
                            <g className={cls('suspension')}>
                                <path d="M392 306 L346 238" stroke="#cfcfcf" strokeWidth="6" strokeLinecap="round" />
                                <path d="M388 300 L350 244" stroke="#ff6a00" strokeWidth="17" strokeLinecap="round" strokeDasharray="4 5" />
                                <circle cx="392" cy="306" r="6" fill="#222" />
                                <circle cx="346" cy="238" r="6" fill="#222" />
                            </g>

                            {/* chasis */}
                            <g fill="none" stroke="#ff6a00" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M612 190 L470 238 L352 270" />
                                <path d="M600 214 L548 330 L372 340" />
                                <path d="M520 232 L548 330 M440 252 L470 338" strokeWidth="4" />
                            </g>

                            {/* escape */}
                            <g className={cls('escape')}>
                                <path d="M516 346 C 530 402, 462 408, 410 400" fill="none" stroke="url(#bk-metal)" strokeWidth="14" strokeLinecap="round" />
                                <rect x="296" y="388" width="130" height="32" rx="15" fill="url(#bk-metal)" stroke="#444" strokeWidth="2" />
                                <rect x="296" y="388" width="14" height="32" rx="7" fill="#1a1a1a" />
                                <path d="M340 392v24M392 392v24" stroke="#555" strokeWidth="3" />
                            </g>

                            {/* motor */}
                            <g className={cls('motor')}>
                                <path d="M392 298 L546 298 L564 352 L528 380 L410 380 L384 338 Z" fill="url(#bk-engine)" stroke="#6b6b6b" strokeWidth="2.5" strokeLinejoin="round" />
                                <path d="M452 304 L434 232 L508 220 L532 300 Z" fill="url(#bk-engine)" stroke="#6b6b6b" strokeWidth="2.5" strokeLinejoin="round" />
                                <path d="M441 262 L516 252 M445 276 L522 266 M449 290 L527 280" stroke="#777" strokeWidth="3" />
                                <rect x="428" y="212" width="86" height="16" rx="4" fill="#555" stroke="#888" strokeWidth="2" transform="rotate(-6 471 220)" />
                                <circle cx="434" cy="342" r="28" fill="#3a3a3a" stroke="#9a9a9a" strokeWidth="3" />
                                <circle cx="434" cy="342" r="11" fill="#555" stroke="#999" strokeWidth="2" />
                                <path d="M492 356 L 540 356" stroke="#777" strokeWidth="3" />
                            </g>

                            {/* caja de aire */}
                            <g className={cls('admision')}>
                                <path d="M384 238 L452 236 L456 282 L392 290 Z" fill="#202020" stroke="#7a7a7a" strokeWidth="2.5" strokeLinejoin="round" />
                                <path d="M396 250 L446 248 M397 260 L449 258 M398 270 L451 268" stroke="#7a7a7a" strokeWidth="3" />
                            </g>

                            {/* batería / tapa eléctrica */}
                            <g className={cls('electrico')}>
                                <rect x="262" y="250" width="68" height="40" rx="6" fill="#202020" stroke="#8a8a8a" strokeWidth="2.5" />
                                <path d="M300 256 L284 274 H296 L290 286 L312 266 H300 Z" fill="#e6e26a" />
                            </g>

                            {/* colín y luz trasera */}
                            <g className={cls('luces')}>
                                <rect x="140" y="214" width="20" height="12" rx="4" fill="#e11d1d" transform="rotate(-14 150 220)" />
                            </g>
                            <path d="M150 210 C 196 198, 250 208, 262 224 L 254 258 C 214 256, 178 244, 150 228 Z" fill="#161616" stroke="#2f2f2f" strokeWidth="2" />

                            {/* asiento */}
                            <path d="M254 220 C 304 206, 366 214, 432 232 L 428 252 C 364 254, 304 256, 250 250 Z" fill="#0e0e0e" stroke="#3a3a3a" strokeWidth="2" />

                            {/* tanque */}
                            <path d="M424 196 C 462 138, 574 138, 610 170 L 598 214 C 540 200, 480 214, 424 238 Z" fill="url(#bk-tank)" stroke="#9a3a00" strokeWidth="2" strokeLinejoin="round" />
                            <path d="M460 176 C 510 150, 566 156, 590 176" fill="none" stroke="#0b0b0b" strokeWidth="9" strokeLinecap="round" opacity="0.85" />

                            {/* horquilla */}
                            <g className={cls('suspension')}>
                                <path d="M604 168 L658 264" stroke="#555" strokeWidth="20" strokeLinecap="round" />
                                <path d="M604 168 L658 264" stroke="#2c2c2c" strokeWidth="14" strokeLinecap="round" />
                                <path d="M600 170 L654 266" stroke="#8a8a8a" strokeWidth="2" strokeLinecap="round" />
                                <path d="M658 264 L700 340" stroke="#e8e8e8" strokeWidth="15" strokeLinecap="round" />
                                <path d="M658 264 L700 340" stroke="#8d8d8d" strokeWidth="8" strokeLinecap="round" />
                            </g>

                            {/* guardabarros delantero */}
                            <path d="M636 254 Q700 216 768 262" fill="none" stroke="#1f1f1f" strokeWidth="9" strokeLinecap="round" />

                            {/* neumático y llanta delantera */}
                            <g className={cls('neumaticos')}>
                                <circle cx="700" cy="340" r="86" fill="none" stroke="#101010" strokeWidth="28" />
                                <circle cx="700" cy="340" r="99" fill="none" stroke="#3b3b3b" strokeWidth="1.5" />
                                {[0, 1, 2, 3, 4, 5].map((i) => (
                                    <path key={i} d="M700 262v-9" stroke="#2a2a2a" strokeWidth="5" strokeLinecap="round" transform={`rotate(${i * 60 + 18} 700 340)`} />
                                ))}
                            </g>
                            <g>
                                <circle cx="700" cy="340" r="68" fill="#161616" stroke="#b9b9b9" strokeWidth="5" />
                                {[0, 1, 2, 3, 4].map((i) => (
                                    <path key={i} d="M700 340 L 693 282 L 707 282 Z" fill="#8d8d8d" stroke="#bdbdbd" strokeWidth="1.5" transform={`rotate(${i * 72 + 50} 700 340)`} />
                                ))}
                            </g>

                            {/* freno delantero */}
                            <g className={cls('frenos')}>
                                <circle cx="700" cy="340" r="52" fill="rgba(200,200,200,0.12)" stroke="#d6d6d6" strokeWidth="4" />
                                <circle cx="700" cy="340" r="40" fill="none" stroke="#9a9a9a" strokeWidth="2" strokeDasharray="3 5" />
                                <path d="M722 292 L 750 304 L 744 336 L 718 326 Z" fill="#ff6a00" stroke="#7a2f00" strokeWidth="2" strokeLinejoin="round" />
                            </g>
                            <circle cx="700" cy="340" r="13" fill="#d0d0d0" stroke="#666" strokeWidth="3" />

                            {/* carenado y faro */}
                            <g className={cls('luces')}>
                                <path d="M598 132 L644 124 L664 150 L612 150 Z" fill="#2b2b2b" stroke="#6a6a6a" strokeWidth="2" strokeLinejoin="round" />
                                <path d="M612 150 L656 158 L668 196 L622 202 Z" fill="#242424" stroke="#8a8a8a" strokeWidth="3" strokeLinejoin="round" />
                                <path d="M626 164 L652 168 L658 188 L630 192 Z" fill="#e6e26a" />
                                <path d="M630 170 L644 172" stroke="#fff" strokeWidth="3" opacity="0.7" strokeLinecap="round" />
                            </g>

                            {/* manubrio */}
                            <g className={cls('controles')}>
                                <path d="M590 148 L548 128" stroke="#1a1a1a" strokeWidth="9" strokeLinecap="round" />
                                <path d="M552 130 L534 122" stroke="#444" strokeWidth="12" strokeLinecap="round" />
                                <path d="M560 134 L 540 146" stroke="#ff6a00" strokeWidth="5" strokeLinecap="round" />
                                <circle cx="598" cy="152" r="11" fill="#2a2a2a" stroke="#8a8a8a" strokeWidth="2" />
                            </g>

                            {/* puntos interactivos */}
                            {parts.map((p, i) => {
                                const [x, y] = spots[p.id]
                                const on = p.id === activeId
                                return (
                                    <g
                                        key={p.id}
                                        className={`bike-spot${on ? ' is-active' : ''}`}
                                        role="button"
                                        tabIndex={0}
                                        aria-pressed={on}
                                        aria-label={`${i + 1}. ${p.name}`}
                                        onClick={() => setActiveId(p.id)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault()
                                                setActiveId(p.id)
                                            }
                                        }}
                                        transform={`translate(${x} ${y})`}
                                    >
                                        <circle className="bike-spot__pulse" r="16" />
                                        <circle className="bike-spot__dot" r="15" />
                                        <text className="bike-spot__num" textAnchor="middle" dominantBaseline="central">{i + 1}</text>
                                        <circle r="26" fill="transparent" />
                                    </g>
                                )
                            })}
                        </svg>
                        <p className="bike__note">
                            Ilustración genérica y referencial, no corresponde a una marca o modelo específico.
                        </p>
                    </div>

                    <div className="bike__side">
                        <ol className="bike__list" aria-label="Partes de la moto">
                            {parts.map((p, i) => (
                                <li key={p.id}>
                                    <button
                                        type="button"
                                        className={`bike__tab${p.id === activeId ? ' is-active' : ''}`}
                                        aria-pressed={p.id === activeId}
                                        onClick={() => setActiveId(p.id)}
                                    >
                                        <span className="bike__tab-n">{String(i + 1).padStart(2, '0')}</span>
                                        <span>{p.name}</span>
                                    </button>
                                </li>
                            ))}
                        </ol>

                        <article className="bike__detail" aria-live="polite">
                            <p className="bike__detail-n">{String(activeIndex).padStart(2, '0')}</p>
                            <h3>{active.name}</h3>
                            <p className="bike__does">{active.does}</p>
                            <h4>Señales de falla comunes</h4>
                            <ul className="bike__issues">
                                {active.issues.map((issue) => (
                                    <li key={issue}>{issue}</li>
                                ))}
                            </ul>
                            <p className="bike__disclaimer">
                                Orientativo: cada moto es distinta y estas señales no reemplazan una revisión en el taller.
                            </p>
                            <a
                                className="btn btn--primary"
                                href={whatsappUrl(active.message)}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <MessageCircle size={18} aria-hidden="true" />
                                Consultar por WhatsApp
                            </a>
                        </article>
                    </div>
                </div>
            </div>
        </section>
    )
}