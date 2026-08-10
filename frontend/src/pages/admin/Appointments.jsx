import { useEffect, useState } from 'react'
import { Video, MapPin, ExternalLink, Mail, MessageCircle } from 'lucide-react'
import { fetchAppointments } from '../../lib/api'

const FILTERS = ['todas', 'virtual', 'presencial']

export default function Appointments() {
  const [filter, setFilter] = useState('todas')
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAppointments()
      .then(setAppointments)
      .catch(() => setError('No se pudo conectar con el servidor.'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = appointments.filter((a) => filter === 'todas' || a.modality === filter)

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Agenda</p>
      <h1 className="font-display text-3xl mb-8">Citas</h1>

      {error && <p className="text-wine bg-wine-bg text-sm px-4 py-3 mb-6">{error}</p>}

      <div className="flex gap-2 mb-6">
        {FILTERS.map((f) => (
          <button
            key={f} onClick={() => setFilter(f)}
            className={`text-sm px-4 py-2 border capitalize transition-colors ${
              filter === f ? 'bg-ink text-paper border-ink' : 'border-ink/20 hover:border-ink/40'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-white border border-ink/10">
        {loading ? (
          <p className="text-sm text-ink/50 px-5 py-6">Cargando…</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-ink/40 px-5 py-6">No hay citas para este filtro.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink/50 border-b border-ink/10">
                <th className="px-5 py-3 font-normal">Cliente</th>
                <th className="px-5 py-3 font-normal">Servicio</th>
                <th className="px-5 py-3 font-normal">Fecha</th>
                <th className="px-5 py-3 font-normal">Modalidad</th>
                <th className="px-5 py-3 font-normal">Estado</th>
                <th className="px-5 py-3 font-normal">Contactar</th>
                <th className="px-5 py-3 font-normal"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {filtered.map((a) => (
                <tr key={a.id}>
                  <td className="px-5 py-4">{a.client}</td>
                  <td className="px-5 py-4 text-ink/60">{a.service}</td>
                  <td className="px-5 py-4 font-mono text-xs">{a.date} · {a.time}</td>
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-2 text-ink/60">
                      {a.modality === 'virtual' ? <Video size={14} /> : <MapPin size={14} />}
                      {a.modality}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${
                      a.status === 'pagado' ? 'bg-olive-bg text-olive' : 'bg-wine-bg text-wine'
                    }`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3 text-ink/40">
                      {a.email && (
                        <a href={`mailto:${a.email}`} title="Enviar correo" className="hover:text-ink">
                          <Mail size={15} />
                        </a>
                      )}
                      {a.phone && (
                        <a
                          href={`https://wa.me/${a.phone.replace(/\D/g, '')}`}
                          target="_blank" rel="noreferrer" title="Escribir por WhatsApp" className="hover:text-ink"
                        >
                          <MessageCircle size={15} />
                        </a>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {a.modality === 'virtual' && a.meetLink ? (
                      <a
                        href={a.meetLink} target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs bg-ink text-paper px-3 py-2 hover:bg-ink-light transition-colors"
                      >
                        <Video size={13} /> Conectarme <ExternalLink size={11} />
                      </a>
                    ) : a.modality === 'virtual' ? (
                      <span className="text-xs text-ink/30">Sin pagar aún</span>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
