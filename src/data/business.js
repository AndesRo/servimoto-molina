// Datos oficiales del negocio. Edita solo este archivo para cambiar la información.

export const business = {
  name: 'SERVIMOTO MOLINA',
  shortName: 'Servimoto Molina',
  tagline: 'TU MOTO EN BUENAS MANOS',
  badge: '',
  description:
    'Taller de motos en Molina especializado en reparación y mantención de motocicletas, venta de repuestos, accesorios y diagnóstico de fallas eléctricas.',
  descriptionExtra:
    'Visítanos en Quechereguas 2353, Molina, Región del Maule.',
  address: {
    street: 'Quechereguas 2353',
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
    { days: 'Lunes a viernes', time: '09:00 a 19:00', closed: false },
    { days: 'Sábado', time: '09:00 a 14:30', closed: false },
    { days: 'Domingo', time: 'Cerrado', closed: true },
  ],
  // Enlaces sociales configurables: si la URL queda vacía, el icono NO se muestra.
  social: {
    instagram: 'https://www.instagram.com/servimoto.molina/',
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

// Horario en formato numérico para el indicador "Abierto ahora" (0 = domingo ... 6 = sábado, hora de Chile).
// Debe coincidir con "hours". null = cerrado todo el día.
export const TIMEZONE = 'America/Santiago'
export const schedule = {
  0: null,
  1: ['09:00', '19:00'],
  2: ['09:00', '19:00'],
  3: ['09:00', '19:00'],
  4: ['09:00', '19:00'],
  5: ['09:00', '19:00'],
  6: ['09:00', '14:30'],
}

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region}, ${business.address.country}`

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`

// Mapa incrustado y ruta: se generan solo con la dirección (sin coordenadas ni ficha comercial inventadas).
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=16&output=embed`

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`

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