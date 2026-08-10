import { Link } from 'react-router-dom'
import { Video, MapPin, CalendarPlus } from 'lucide-react'
import { demoClient, clientAppointments } from '../../data/clientMockData'

export default function ClientDashboard() {
  const next = clientAppointments.find((a) => a.status === 'pagado')

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Portal de cliente</p>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Hola, {demoClient.name.split(' ')[0]}</h1>
        <Link to="/portal/agendar" className="inline-flex items-center gap-2 border border-ink/20 bg-white px-4 py-2.5 text-sm hover:border-ink/40">
          <CalendarPlus size={15} /> Agendar cita
        </Link>
      </div>

      {next && (
        <div className="bg-ink text-paper p-6 mb-8">
          <p className="text-xs text-paper/50 mb-2">Su próxima cita</p>
          <p className="font-display text-xl mb-4">{next.service}</p>
          <div className="flex items-center gap-6 text-sm text-paper/70 mb-5">
            <span className="flex items-center gap-2">
              {next.modality === 'virtual' ? <Video size={15} /> : <MapPin size={15} />}
              {next.modality === 'virtual' ? 'Videollamada' : 'Presencial'}
            </span>
            <span>{next.date} · {next.time}</span>
          </div>
          {next.modality === 'virtual' && (
            <a
              href={next.meetLink} target="_blank" rel="noreferrer"
              className="inline-block bg-brass text-ink px-5 py-2.5 text-sm font-medium hover:bg-brass-dark transition-colors"
            >
              Unirse a la videollamada
            </a>
          )}
        </div>
      )}

      <p className="text-sm font-medium mb-3">Historial de consultas</p>
      <div className="bg-white border border-ink/10 divide-y divide-ink/10">
        {clientAppointments.map((a) => (
          <div key={a.id} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="text-sm">{a.service}</p>
              <p className="text-xs text-ink/50">{a.date} · {a.time} con {a.lawyer}</p>
            </div>
            <span className={`text-xs px-2.5 py-1 rounded-full ${
              a.status === 'pagado' ? 'bg-olive-bg text-olive' : 'bg-ink/5 text-ink/50'
            }`}>
              {a.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
