import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { business, mapsUrl } from './src/data/business.js'
import { faq } from './src/data/faq.js'

// Genera el JSON-LD (Schema.org) a partir de src/data/business.js, así los datos nunca se desincronizan.
function schemaPlugin() {
  return {
    name: 'inject-schema-org',
    transformIndexHtml(html) {
      const SITE = 'https://servimotomolina.cl'
      const sameAs = Object.values(business.social).filter(Boolean)
      const schema = {
        '@context': 'https://schema.org',
        '@type': ['AutoRepair', 'AutoPartsStore'],
        '@id': `${SITE}/#negocio`,
        url: `${SITE}/`,
        image: `${SITE}/images/og-image.jpg`,
        name: business.name,
        description:
          'Taller de motocicletas en Molina, Región del Maule. Reparación, mantención, repuestos, accesorios y diagnóstico de fallas eléctricas.',
        hasMap: mapsUrl,
        areaServed: { '@type': 'City', name: 'Molina, Región del Maule, Chile' },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: business.whatsapp.tel,
          email: business.email,
          availableLanguage: 'es',
        },
        makesOffer: [
          'Reparación de motocicletas',
          'Mantención de motocicletas',
          'Venta de repuestos para motocicletas',
          'Venta de accesorios para motocicletas',
          'Diagnóstico de fallas eléctricas',
        ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
        telephone: business.whatsapp.tel,
        email: business.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: business.address.street,
          addressLocality: business.address.city,
          addressRegion: business.address.region,
          addressCountry: business.address.countryCode,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '19:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '09:00',
            closes: '14:30',
          },
        ],
        ...(sameAs.length ? { sameAs } : {}),
      }
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((q) => ({
          '@type': 'Question',
          name: q.question,
          acceptedAnswer: { '@type': 'Answer', text: q.answer },
        })),
      }
      return html.replace(
        '<!--SCHEMA-->',
        [schema, faqSchema]
          .map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`)
          .join('\n    '),
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), schemaPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})