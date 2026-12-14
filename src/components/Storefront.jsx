import { business, fullAddress } from '../data/business'
import OpenStatus from './OpenStatus'

export default function Storefront() {
    return (
        <div className="storefront" data-reveal>
            <figure className="storefront__img">
                <img
                    src="/images/fachada.jpeg"
                    alt={`Fachada del local ${business.name} en ${business.address.street}, Molina, con el letrero negro y amarillo y el cartel de aceite, filtros, neumáticos, accesorios y servicios`}
                    loading="lazy"
                    width="960"
                    height="708"
                />
            </figure>
            <div className="storefront__text">
                <p className="eyebrow">Así nos encuentras</p>
                <h3 className="storefront__title">Busca el letrero</h3>
                <p>
                    Estamos en {fullAddress}. Reconócenos por el letrero de {business.name} en la fachada.
                </p>
                <OpenStatus />
            </div>
        </div>
    )
}