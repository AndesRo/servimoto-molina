import { Wrench, Settings, Cog, ShoppingBag, Zap } from 'lucide-react'
import { business } from './business'

export const services = [
  {
    id: 'reparacion',
    number: '01',
    title: 'Reparación de motocicletas',
    description: 'Soluciones para problemas mecánicos y reparaciones de motocicletas.',
    message: business.messages.repair,
    icon: Wrench,
    image: '/images/reparacion.webp',
    alt: 'Ilustración referencial de engranajes metálicos en tonos naranjo y amarillo',
  },
  {
    id: 'mantencion',
    number: '02',
    title: 'Mantención de motocicletas',
    description:
      'Servicios de mantenimiento para ayudar a conservar tu motocicleta en buenas condiciones.',
    message: business.messages.maintenance,
    icon: Settings,
    image: '/images/mantencion.webp',
    alt: 'Ilustración referencial de una rueda de motocicleta y una gota de aceite',
  },
  {
    id: 'repuestos',
    number: '03',
    title: 'Venta de repuestos',
    description:
      'Repuestos para motocicletas. Consulta por disponibilidad directamente en nuestro local.',
    message: business.messages.parts,
    icon: Cog,
    image: '/images/repuestos.webp',
    alt: 'Ilustración referencial de un piñón, un disco de freno y eslabones de cadena',
  },
  {
    id: 'accesorios',
    number: '04',
    title: 'Venta de accesorios',
    description: 'Accesorios y complementos para motociclistas.',
    message: business.messages.accessories,
    icon: ShoppingBag,
    image: '/images/accesorios.webp',
    alt: 'Ilustración referencial de un casco de motociclista',
  },
  {
    id: 'electrico',
    number: '05',
    title: 'Diagnóstico de fallas eléctricas',
    description: 'Revisión y detección de problemas eléctricos en motocicletas.',
    message: business.messages.electrical,
    icon: Zap,
    image: '/images/electrico.webp',
    alt: 'Ilustración referencial de un rayo, una batería y cableado',
  },
]
