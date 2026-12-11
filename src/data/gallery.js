// Imágenes de la galería.
// Las imágenes actuales son ilustraciones REFERENCIALES. Para usar fotos reales:
// 1) copia tus fotos a public/images/ (idealmente .webp, ~1200 px de ancho)
// 2) cambia "src" y "alt" de cada entrada. No hay que tocar ningún componente.
// "size" controla la composición del mosaico: 'wide' | 'tall' | 'normal'.

export const galleryCategories = [
  'Reparaciones realizadas',
  'Mantenciones',
  'Motocicletas atendidas',
  'Repuestos y accesorios',
  'Instalaciones del taller',
]

export const gallery = [
  {
    id: 'g1',
    category: 'Reparaciones realizadas',
    src: '/images/reparacion.webp',
    alt: 'Referencia de reparaciones realizadas: engranajes metálicos ilustrados',
    size: 'wide',
  },
  {
    id: 'g2',
    category: 'Mantenciones',
    src: '/images/mantencion.webp',
    alt: 'Referencia de mantenciones: rueda de motocicleta y gota de aceite ilustradas',
    size: 'normal',
  },
  {
    id: 'g3',
    category: 'Motocicletas atendidas',
    src: '/images/motos-atendidas.webp',
    alt: 'Referencia de motocicletas atendidas: motocicleta ilustrada',
    size: 'tall',
  },
  {
    id: 'g4',
    category: 'Repuestos y accesorios',
    src: '/images/repuestos.webp',
    alt: 'Referencia de repuestos: piñón, disco de freno y cadena ilustrados',
    size: 'normal',
  },
  {
    id: 'g5',
    category: 'Instalaciones del taller',
    src: '/images/taller.webp',
    alt: 'Referencia de instalaciones del taller: estantes con componentes ilustrados',
    size: 'wide',
  },
  {
    id: 'g6',
    category: 'Repuestos y accesorios',
    src: '/images/accesorios.webp',
    alt: 'Referencia de accesorios: casco de motociclista ilustrado',
    size: 'normal',
  },
  {
    id: 'g7',
    category: 'Reparaciones realizadas',
    src: '/images/detalle-mecanico.webp',
    alt: 'Referencia de detalle mecánico: bujía y engranajes ilustrados',
    size: 'normal',
  },
  {
    id: 'g8',
    category: 'Mantenciones',
    src: '/images/electrico.webp',
    alt: 'Referencia de revisión eléctrica: rayo, batería y cableado ilustrados',
    size: 'wide',
  },
]
