import { useOpenStatus } from '../hooks'

// Indicador según el horario habitual (no considera feriados).
export default function OpenStatus({ className = '' }) {
    const status = useOpenStatus()
    return (
        <p className={`open-status ${status.open ? 'is-open' : 'is-closed'} ${className}`} role="status">
            <span className="open-status__dot" aria-hidden="true" />
            {status.text}
        </p>
    )
}