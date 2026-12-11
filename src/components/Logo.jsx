// Logotipo original: símbolo de rueda/engranaje + nombre. Funciona sobre fondo oscuro y claro.
export default function Logo({ variant = 'dark', className = '' }) {
  const text = variant === 'dark' ? '#FFFFFF' : '#0B0B0B'
  return (
    <svg
      className={`logo ${className}`}
      viewBox="0 0 300 64"
      role="img"
      aria-label="SERVIMOTO MOLINA"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(32 32)">
        <circle r="26" fill="none" stroke="#FF6A00" strokeWidth="6" />
        <g stroke="#F2B705" strokeWidth="4.5" strokeLinecap="round">
          <path d="M0-24V-10M0 10V24M-24 0H-10M10 0H24" />
          <path d="M-17-17l8 8M9 9l8 8M17-17l-8 8M-9 9l-8 8" strokeWidth="3" />
        </g>
        <circle r="6" fill={text} />
      </g>
      <text
        x="72"
        y="31"
        fill={text}
        fontFamily="'Barlow Condensed','Arial Narrow',Arial,sans-serif"
        fontWeight="800"
        fontSize="30"
        letterSpacing="2"
      >
        SERVIMOTO
      </text>
      <text
        x="73"
        y="54"
        fill="#FF6A00"
        fontFamily="'Barlow Condensed','Arial Narrow',Arial,sans-serif"
        fontWeight="700"
        fontSize="21"
        letterSpacing="9"
      >
        MOLINA
      </text>
    </svg>
  )
}
