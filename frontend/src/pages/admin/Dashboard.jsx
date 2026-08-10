import { useEffect, useState } from 'react'
import { Video, MapPin, ExternalLink } from 'lucide-react'
import { fetchAppointments, fetchStats } from '../../lib/api'

function StatCard({ label, value }) {
  return (
    <div className="bg-white border border-ink/10 p-5">
      <p className="text-xs text-ink/50 mb-2">{label}</p>
      <p className="font-display text-2xl">{value}</p>
    </div>
  )
}

function StatusBadge({ status }) {
  const styles = status === 'pagado' ? 'bg-olive-bg text-olive' : 'bg-wine-bg text-wine'
  return <span className={`text-xs px-2.5 py-1 rounded-full ${styles}`}>{status}</span>
}

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([fetchStats(), fetchAppointments()])
      .then(([s, a]) => {
        setStats(s)
        setAppointments(a)
      })
      .catch(() => setError('No se pudo conectar con el servidor. ¿Está corriendo el backend en localhost:4000?'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Resumen</p>
      <h1 className="font-display text-3xl mb-8">Buenos días, Natalia</h1>

      {error && <p className="text-wine bg-wine-bg text-sm px-4 py-3 mb-6">{error}</p>}
      {loading && <p className="text-sm text-ink/50">Cargando…</p>}

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <StatCard label="Citas hoy" value={stats.appointmentsToday} />
          <StatCard label="Clientes pagados" value={stats.clientsPaid} />
          <StatCard label="Ingresos totales" value={`$${(stats.revenueTotal / 1000).toFixed(0)}k`} />
          <StatCard label="Videollamadas" value={stats.virtualAppointments} />
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="text-sm font-medium mb-3">Próximas citas</p>
          <div className="bg-white border border-ink/10 divide-y divide-ink/10">
            {appointments.length === 0 && (
              <p className="text-sm text-ink/40 px-5 py-6">Aún no hay citas registradas.</p>
            )}
            {appointments.map((a) => (
              <div key={a.id} className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-3">
                  {a.modality === 'virtual'
                    ? <Video size={16} className="text-olive" />
                    : <MapPin size={16} className="text-brass-dark" />}
                  <div>
                    <p className="text-sm">{a.client}</p>
                    <p className="text-xs text-ink/50">{a.service} · {a.date} · {a.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={a.status} />
                  {a.modality === 'virtual' && a.meetLink && (
                    <a
                      href={a.meetLink} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs bg-ink text-paper px-3 py-1.5 hover:bg-ink-light transition-colors"
                    >
                      <Video size={12} /> Conectarme <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
