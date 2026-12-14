// Logotipo real de SERVIMOTO MOLINA (el nombre ya forma parte de la imagen, no se agrega texto aparte).
// - variant="dark": versión para fondos oscuros (silueta amarilla). Es la de uso por defecto.
// - variant="light": colores originales (silueta negra) con fondo transparente, para fondos claros.
export default function Logo({ variant = 'dark', className = '' }) {
  const dark = variant === 'dark'
  return (
    <img
      className={`logo ${className}`}
      src={dark ? '/images/logo 2.png' : '/images/logo-servimoto.png'}
      alt="SERVIMOTO MOLINA"
      width="683"
      height="560"
      decoding="async"
    />
  )
}