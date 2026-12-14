// Preguntas frecuentes. Solo usan datos confirmados del negocio (business.js).
// Las respuestas son texto plano porque también alimentan el JSON-LD FAQPage para Google.
import { business, fullAddress } from './business.js'

const hoursText = business.hours.map((h) => `${h.days}: ${h.time}.`).join(' ')

export const faq = [
    {
        question: '¿Dónde está SERVIMOTO MOLINA?',
        answer: `Estamos en ${fullAddress}.`,
    },
    {
        question: '¿Cuál es el horario de atención?',
        answer: hoursText,
    },
    {
        question: '¿Qué servicios ofrecen?',
        answer:
            'Reparación de motocicletas, mantención de motocicletas, venta de repuestos, venta de accesorios y diagnóstico de fallas eléctricas.',
    },
    {
        question: '¿Cómo consulto por un repuesto o accesorio?',
        answer: `Consulta por disponibilidad directamente con nosotros: escríbenos por WhatsApp al ${business.whatsapp.display} o visítanos en el local.`,
    },
    {
        question: '¿Hacen diagnóstico de fallas eléctricas?',
        answer:
            'Sí. Ofrecemos revisión y detección de problemas eléctricos en motocicletas. Escríbenos por WhatsApp para consultar.',
    },
    {
        question: '¿Cómo puedo contactar al taller?',
        answer: `Por WhatsApp al ${business.whatsapp.display}, por correo a ${business.email} o visitando el local.`,
    },
    {
        question: '¿Se pueden comprar repuestos por internet?',
        answer:
            'No. Este sitio es informativo: no vendemos por internet ni mostramos precios. Consulta la disponibilidad por WhatsApp o directamente en el local.',
    },
]