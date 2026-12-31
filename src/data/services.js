
import { Wrench, Settings, Cog, ShoppingBag, Zap } from 'lucide-react'
import { business } from './business'

export const services = [
  {
    id: 'reparacion',
    number: '01',
    title: 'Reparación de motocicletas',
    description:
      'Reparación de problemas mecánicos y revisión de motocicletas para ayudarte a recuperar su buen funcionamiento.',
    message: business.messages.repair,
    icon: Wrench,
    image: '/images/rep.png',
    alt: 'Ilustración referencial de engranajes metálicos en tonos naranjo y amarillo',
  },
  {
    id: 'mantencion',
    number: '02',
    title: 'Mantención de motocicletas',
    description:
      'Mantención de motos para conservar sus componentes en buenas condiciones y contribuir a un funcionamiento seguro.',
    message: business.messages.maintenance,
    icon: Settings,
    image: '/images/mantencion.jpg',
    alt: 'Ilustración referencial de una rueda de motocicleta y una gota de aceite',
  },
  {
    id: 'repuestos',
    number: '03',
    title: 'Repuestos para motocicletas',
    description:
      'Venta de repuestos para motos. Consulta por disponibilidad y encuentra lo que necesitas directamente en nuestro local en Molina.',
    message: business.messages.parts,
    icon: Cog,
    image: '/images/repuestos.jpg',
    alt: 'Ilustración referencial de un piñón, un disco de freno y eslabones de cadena',
  },
  {
    id: 'accesorios',
    number: '04',
    title: 'Accesorios para motociclistas',
    description:
      'Accesorios y complementos para motociclistas. Consulta por los productos disponibles en nuestro taller.',
    message: business.messages.accessories,
    icon: ShoppingBag,
    image: '/images/accesorios.jpg',
    alt: 'Ilustración referencial de un casco de motociclista',
  },
  {
    id: 'electrico',
    number: '05',
    title: 'Diagnóstico eléctrico de motocicletas',
    description:
      'Revisión y diagnóstico de fallas eléctricas en motos para identificar posibles problemas en sus sistemas eléctricos.',
    message: business.messages.electrical,
    icon: Zap,
    image: '/images/electricidad.jpg',
    alt: 'Ilustración referencial de un rayo, una batería y cableado',
  },
]