// ============================================================
// CONFIGURACIÓN CENTRAL – Servimoto Molina
// Edita aquí los datos del negocio, horarios y redes sociales.
// ============================================================

export const SITE_URL = 'https://servimoto-molina.pages.dev' // Ej.: 'https://servimotomolina.cl' (úsalo al conectar el dominio propio)

export const business = {
  name: 'SERVIMOTO MOLINA',
  shortName: 'Servimoto Molina',
  address: 'Quechereguas 2356, Molina, Región del Maule, Chile',
  whatsappNumber: '56988772902',
  whatsappDisplay: '+56 9 8877 2902',
  email: 'Servimotomolina@gmail.com',
  schedule: [
    { days: 'Lunes a viernes', hours: '09:30 – 19:00' },
    { days: 'Sábado', hours: '09:30 – 14:30' },
    { days: 'Domingo', hours: 'Cerrado' },
  ],
}

// Redes sociales: deja '' (vacío) hasta tener la URL real del perfil.
// Mientras estén vacías, los iconos aparecen deshabilitados.
export const social = {
  instagram: '', // Ej.: 'https://www.instagram.com/usuario'
  facebook: '',  // Ej.: 'https://www.facebook.com/usuario'
}

export const DEFAULT_WA_MESSAGE = 'Hola, quisiera consultar por los servicios de Servimoto Molina.'

export const whatsappLink = (message = DEFAULT_WA_MESSAGE) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`

export const mailLink = `mailto:${business.email}`

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'repuestos', label: 'Repuestos y accesorios' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'galeria', label: 'Galería' },
  { id: 'contacto', label: 'Contacto' },
]

export const services = [
  {
    key: 'reparacion',
    icon: 'Wrench',
    title: 'Reparación de motocicletas',
    description: 'Soluciones para problemas mecánicos y reparaciones de motocicletas.',
    message: 'Hola, quisiera consultar por una reparación de motocicleta.',
  },
  {
    key: 'mantencion',
    icon: 'Settings',
    title: 'Mantención de motocicletas',
    description: 'Servicios de mantenimiento para ayudar a conservar tu motocicleta en buenas condiciones.',
    message: 'Hola, quisiera consultar por una mantención para mi motocicleta.',
  },
  {
    key: 'repuestos',
    icon: 'Cog',
    title: 'Venta de repuestos',
    description: 'Repuestos para motocicletas. Consulta por disponibilidad directamente en nuestro local.',
    message: 'Hola, quisiera consultar por disponibilidad de repuestos.',
  },
  {
    key: 'accesorios',
    icon: 'HardHat',
    title: 'Venta de accesorios',
    description: 'Accesorios y complementos para motociclistas.',
    message: 'Hola, quisiera consultar por accesorios para motocicletas.',
  },
  {
    key: 'electrico',
    icon: 'Zap',
    title: 'Diagnóstico de fallas eléctricas',
    description: 'Revisión y detección de problemas eléctricos en motocicletas.',
    message: 'Hola, quisiera consultar por un diagnóstico de fallas eléctricas.',
  },
]

// Para reemplazar fotos: copia tu imagen a public/images/ y cambia "src" (ej. '/images/mi-foto.jpg').
export const images = {
  hero: '/images/fachada.jpeg',
  about: '/images/fachada.jpeg',
  products: [
    { src: '/images/repuestos.jpeg', alt: 'Repuestos para motocicletas (imagen de referencia)' },
    { src: '/images/casco.jpeg', alt: 'Accesorios para motociclistas (imagen de referencia)' },
    { src: '/images/cadena.jpeg', alt: 'Componentes para motocicletas (imagen de referencia)' },
    { src: '/images/aceite liqui.jpeg', alt: 'Productos disponibles en el taller (imagen de referencia)' },
  ],
}

export const gallery = [
  { src: '/images/galeria-1.svg', alt: 'Reparación realizada (imagen de referencia)', caption: 'Reparaciones realizadas' },
  { src: '/images/galeria-2.svg', alt: 'Mantención de motocicleta (imagen de referencia)', caption: 'Mantenciones' },
  { src: '/images/galeria-3.svg', alt: 'Motocicleta atendida en el taller (imagen de referencia)', caption: 'Motocicletas atendidas' },
  { src: '/images/galeria-4.svg', alt: 'Repuestos y accesorios (imagen de referencia)', caption: 'Repuestos y accesorios' },
  { src: '/images/galeria-5.svg', alt: 'Instalaciones del taller (imagen de referencia)', caption: 'Instalaciones del taller' },
  { src: '/images/galeria-6.svg', alt: 'Trabajo en taller (imagen de referencia)', caption: 'Trabajos del taller' },
]
