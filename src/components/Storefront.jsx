import { business, fullAddress } from '../data/business'
import OpenStatus from './OpenStatus'

export default function Storefront() {
    return (
        <div className="storefront" data-reveal>
            <figure className="storefront__img">
                <img
                    src="/images/fachada.jpeg"
                    alt={`Fachada de ${business.shortName}, taller de motocicletas ubicado en ${business.address.street}, Molina`}
                    loading="lazy"
                    width="960"
                    height="708"
                />
            </figure>

            <div className="storefront__text">
                <p className="eyebrow">Así nos encuentras</p>
                <h3 className="storefront__title">Visita nuestro taller en Molina</h3>
                <p>
                    Estamos en {fullAddress}. Busca el letrero de {business.name}
                    y acércate para consultar por reparación, mantención,
                    repuestos y accesorios para motocicletas.
                </p>
                <OpenStatus />
            </div>
        </div>
    )
}