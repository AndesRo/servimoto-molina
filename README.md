# SERVIMOTO MOLINA — Landing page

React + Vite + JavaScript. Sin backend, sin e-commerce.

## Desarrollo
```
npm install
npm run dev       # desarrollo
npm run build     # genera dist/
npm run preview   # prueba local de producción
```

## Dónde editar
- `src/data/business.js`: nombre, dirección, WhatsApp, correo, horarios, Google Maps, redes sociales y mensajes de WhatsApp.
  Instagram/Facebook: pega la URL real en `social`; si queda vacía, el icono no se muestra y no se agrega a Schema.org (`sameAs`).
- `src/data/services.js`: los 5 servicios. `src/data/gallery.js`: fotos de la galería. `src/data/products.js`: imágenes de repuestos.
- `public/images/`: imágenes (hoy son ilustraciones REFERENCIALES; reemplázalas por fotos reales, idealmente .webp de ~1200 px).
- `public/videos/hero-loop.mp4` y `.webm` + `public/images/hero-poster.webp`: video del Hero (hoy es una animación abstracta de referencia; reemplázala por video real del taller, corto y liviano, sin audio).
- `public/images/og-image.jpg`: imagen para compartir en redes.

## Publicar en Cloudflare Pages
1. Sube el proyecto a GitHub.
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git.
3. Framework preset: **Vite** · Build command: `npm run build` · Build output directory: `dist`.
4. Dominio oficial: servimotomolina.cl: Pages → Custom domains → Set up a custom domain.
5. El dominio oficial (https://servimotomolina.cl) ya está en `index.html` (canonical, og:url, og:image), `public/sitemap.xml`, `public/robots.txt` y `vite.config.js` (Schema.org). Si algún día cambia, reemplázalo en esos 4 archivos.
