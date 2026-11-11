import { useEffect, useState } from 'react'
import { Video, MapPin, ExternalLink } from 'lucide-react'
import { fetchAppointments, fetchStats } from '../../lib/api'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'

function StatCard({ label, value }) {
  return (
    <Card>
      <CardContent>
        <p className="text-xs text-ink/50 mb-2">{label}</p>
        <p className="font-display text-2xl">{value}</p>
      </CardContent>
    </Card>
  )
}

function StatusBadge({ status }) {
  return (
    <Badge className={status === 'pagado' ? 'bg-olive-bg text-olive' : 'bg-wine-bg text-wine'}>
      {status}
    </Badge>
  )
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

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      )}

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
          <Card className="divide-y divide-ink/10 p-0 overflow-hidden">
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
                    <Button
                      size="sm"
                      render={<a href={a.meetLink} target="_blank" rel="noreferrer" />}
                    >
                      <Video size={12} /> Conectarme <ExternalLink size={10} />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </Card>
        </>
      )}
    </div>
  )
}
