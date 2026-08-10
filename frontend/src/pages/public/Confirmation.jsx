import { useSearchParams, Link } from 'react-router-dom'

export default function Confirmation() {
  const [params] = useSearchParams()
  const status = params.get('status') || 'approved'
  const isDemo = params.get('demo') === '1'

  if (status !== 'approved') {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <p className="font-mono text-xs tracking-[0.25em] text-wine uppercase mb-4">Pago no completado</p>
        <h1 className="font-display text-3xl mb-4">Algo no salió bien</h1>
        <p className="text-ink/60 mb-8">Su pago no pudo procesarse. Puede intentarlo de nuevo.</p>
        <Link to="/agendar" className="bg-ink text-paper px-6 py-3 text-sm inline-block">
          Volver a agendar
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <p className="font-mono text-xs tracking-[0.25em] text-olive uppercase mb-4">Expediente confirmado</p>
      <h1 className="font-display text-3xl mb-4">Su cita ha sido agendada</h1>
      <p className="text-ink/60 mb-8">
        Recibirá un correo con el detalle de su cita. Si es virtual, incluirá el
        enlace de Google Meet para el día de la consulta.
      </p>
      {isDemo && <p className="text-xs bg-paper-dim text-ink/60 px-4 py-3 mb-6">Pago simulado correctamente para esta demostración.</p>}
      <Link to="/" className="bg-ink text-paper px-6 py-3 text-sm inline-block">
        Volver al inicio
      </Link>
    </div>
  )
}
