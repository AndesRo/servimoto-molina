import { Plus, MessageCircle } from 'lucide-react'
import { faq } from '../data/faq'
import { business, whatsappUrl } from '../data/business'

export default function Faq() {
    return (
        <section id="preguntas" className="section faq" aria-labelledby="preguntas-title">
            <div className="container faq__grid">
                <header className="faq__head" data-reveal>
                    <p className="eyebrow">Dudas frecuentes</p>
                    <h2 id="preguntas-title" className="section__title">
                        PREGUNTAS <span>FRECUENTES</span>
                    </h2>
                    <p className="faq__lead">¿No encuentras lo que buscas? Consúltanos directamente.</p>
                    <a
                        className="link-arrow"
                        href={whatsappUrl(business.messages.general)}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <MessageCircle size={18} aria-hidden="true" />
                        Consultar por WhatsApp
                    </a>
                </header>

                <div className="faq__list" data-reveal>
                    {faq.map((item) => (
                        <details key={item.question} className="faq__item">
                            <summary>
                                <span>{item.question}</span>
                                <Plus className="faq__icon" size={26} aria-hidden="true" />
                            </summary>
                            <p className="faq__answer">{item.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}