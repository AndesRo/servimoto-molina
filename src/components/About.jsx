export default function About() {
  return (
    <section id="nosotros" className="section about" aria-labelledby="nosotros-title">
      <div className="container about__grid">
        <div className="about__text" data-reveal>
          <p className="eyebrow">Nosotros</p>
          <h2 id="nosotros-title" className="section__title">
            CONOCE <span>SERVIMOTO MOLINA</span>
          </h2>
          <p className="about__lead">
            Somos un taller dedicado a la reparación y mantención de motocicletas, además de ofrecer
            repuestos y accesorios. Nuestro objetivo es entregar atención cercana y soluciones para
            los motociclistas de Molina y sus alrededores.
          </p>
          <ul className="about__list">
            <li>Reparación y mantención</li>
            <li>Repuestos y accesorios</li>
            <li>Diagnóstico de fallas eléctricas</li>
          </ul>
        </div>
        <div className="about__image" data-reveal>
          <img
            src="/images/motos-atendidas.webp"
            alt="Ilustración referencial de una motocicleta sobre fondo oscuro con detalles naranjos"
            loading="lazy"
            width="1200"
            height="900"
          />
          <span className="about__stripe" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
