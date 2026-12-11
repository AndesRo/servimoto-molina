// Datos oficiales del negocio. Edita solo este archivo para cambiar la información.

export const business = {
  name: 'SERVIMOTO MOLINA',
  shortName: 'Servimoto Molina',
  tagline: 'TU MOTO EN BUENAS MANOS',
  badge: 'Servicio especializado en motocicletas',
  description:
    'Reparación, mantención, repuestos y soluciones eléctricas para tu motocicleta en Molina.',
  descriptionExtra:
    'Atención cercana y soluciones para los motociclistas de Molina y sus alrededores.',
  address: {
    street: 'Quechereguas 2356',
    city: 'Molina',
    region: 'Región del Maule',
    country: 'Chile',
    countryCode: 'CL',
  },
  whatsapp: {
    display: '+56 9 8877 2902',
    tel: '+56988772902',
    number: '56988772902',
    base: 'https://wa.me/56988772902',
  },
  email: 'Servimotomolina@gmail.com',
  hours: [
    { days: 'Lunes a viernes', time: '09:30 a 19:00', closed: false },
    { days: 'Sábado', time: '09:30 a 14:30', closed: false },
    { days: 'Domingo', time: 'Cerrado', closed: true },
  ],
  // Enlaces sociales configurables: si la URL queda vacía, el icono NO se muestra.
  social: {
    instagram: '',
    facebook: '',
  },
  messages: {
    general: 'Hola, quisiera hacer una consulta.',
    repair: 'Hola, quisiera consultar por una reparación de motocicleta.',
    maintenance: 'Hola, quisiera consultar por una mantención para mi motocicleta.',
    parts: 'Hola, quisiera consultar por disponibilidad de repuestos.',
    accessories: 'Hola, quisiera consultar por accesorios para motocicletas.',
    electrical: 'Hola, quisiera consultar por un diagnóstico de fallas eléctricas.',
  },
}

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region}, ${business.address.country}`

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`

export const emailUrl = `mailto:${business.email}`

export function whatsappUrl(message = business.messages.general) {
  return `${business.whatsapp.base}?text=${encodeURIComponent(message)}`
}

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'repuestos', label: 'Repuestos y accesorios' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'galeria', label: 'Galería' },
  { id: 'contacto', label: 'Contacto' },
]
