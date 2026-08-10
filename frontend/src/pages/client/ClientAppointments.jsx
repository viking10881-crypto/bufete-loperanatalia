import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Video, MapPin, Plus } from 'lucide-react'
import { clientAppointments } from '../../data/clientMockData'
import { fetchAppointments } from '../../lib/api'

export default function ClientAppointments() {
  const [appointments, setAppointments] = useState(clientAppointments)

  useEffect(() => {
    const email = localStorage.getItem('client_email')
    fetchAppointments()
      .then((items) => {
        const own = items.filter((item) => item.email === email)
        if (own.length) setAppointments(own)
      })
      .catch(() => {})
  }, [])

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Agenda</p>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Mis citas</h1>
        <Link to="/portal/agendar" className="inline-flex items-center gap-2 bg-ink text-paper px-4 py-2.5 text-sm hover:bg-ink-light transition-colors">
          <Plus size={15} /> Agendar nueva cita
        </Link>
      </div>

      <div className="bg-white border border-ink/10 divide-y divide-ink/10">
        {appointments.map((a) => (
          <div key={a.id} className="flex items-center justify-between px-5 py-5">
            <div className="flex items-center gap-4">
              <span className="w-9 h-9 rounded-full bg-paper-dim flex items-center justify-center">
                {a.modality === 'virtual' ? <Video size={16} /> : <MapPin size={16} />}
              </span>
              <div>
                <p className="text-sm font-medium">{a.service}</p>
                <p className="text-xs text-ink/50">{a.date} · {a.time} con {a.lawyer || 'Natalia López'}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`text-xs px-2.5 py-1 rounded-full ${
                a.status === 'pagado' ? 'bg-olive-bg text-olive' : 'bg-ink/5 text-ink/50'
              }`}>
                {a.status}
              </span>
              {a.meetLink && (
                <a href={a.meetLink} target="_blank" rel="noreferrer" className="text-brass-dark text-xs hover:underline">
                  Unirse
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
