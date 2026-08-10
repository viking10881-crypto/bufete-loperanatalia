import { Video, ShieldCheck } from 'lucide-react'
import { clientAppointments } from '../../data/clientMockData'

export default function ClientVideoRoom() {
  const upcoming = clientAppointments.find((a) => a.modality === 'virtual' && a.status === 'pagado')

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Consulta virtual</p>
      <h1 className="font-display text-3xl mb-8">Videollamada</h1>

      {upcoming ? (
        <div className="bg-white border border-ink/10 p-8 max-w-lg">
          <span className="w-12 h-12 rounded-full bg-paper-dim flex items-center justify-center mb-5">
            <Video size={20} className="text-ink/60" />
          </span>
          <p className="font-display text-xl mb-2">{upcoming.service}</p>
          <p className="text-sm text-ink/50 mb-6">
            {upcoming.date} · {upcoming.time} con {upcoming.lawyer}
          </p>
          <a
            href={upcoming.meetLink} target="_blank" rel="noreferrer"
            className="inline-block bg-brass text-ink px-6 py-3 text-sm font-medium hover:bg-brass-dark transition-colors mb-6"
          >
            Unirse en Google Meet
          </a>
          <div className="flex items-start gap-2 text-xs text-ink/50 border-t border-ink/10 pt-5">
            <ShieldCheck size={15} className="shrink-0 mt-0.5" />
            <p>El enlace lo abre Google Meet en una nueva pestaña. La conexión es cifrada de extremo a extremo por Google.</p>
          </div>
        </div>
      ) : (
        <p className="text-sm text-ink/50">No tiene videollamadas programadas por ahora.</p>
      )}
    </div>
  )
}
