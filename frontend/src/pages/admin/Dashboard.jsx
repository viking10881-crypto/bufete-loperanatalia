import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  CalendarX2,
  ExternalLink,
  FileText,
  MapPin,
  Receipt,
  UserCheck,
  Users,
  Video,
  Wallet,
} from 'lucide-react'
import { fetchAppointments, fetchStats } from '../../lib/api'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import PageHeader from '@/components/shared/PageHeader'
import StatCard from '@/components/shared/StatCard'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import ErrorAlert from '@/components/shared/ErrorAlert'
import TableSkeleton from '@/components/shared/TableSkeleton'
import { formatCOP, formatDate, initials } from '@/lib/format'

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Buenos días'
  if (h < 19) return 'Buenas tardes'
  return 'Buenas noches'
}

const QUICK_LINKS = [
  { to: '/admin/citas', label: 'Ver agenda completa', icon: CalendarDays },
  { to: '/admin/clientes', label: 'Gestionar clientes', icon: Users },
  { to: '/admin/documentos', label: 'Revisar documentos', icon: FileText },
  { to: '/admin/pagos', label: 'Conciliar pagos', icon: Receipt },
]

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

  const today = formatDate(new Date(), "EEEE d 'de' MMMM")

  return (
    <div>
      <PageHeader
        eyebrow="Resumen"
        title={`${greeting()}, Natalia`}
        description={today}
        actions={
          <Button render={<Link to="/admin/citas" />}>
            <CalendarDays /> Ver agenda
          </Button>
        }
      />

      <ErrorAlert title="Sin conexión" className="mb-6">{error}</ErrorAlert>

      {!error && (
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard loading={loading} label="Citas hoy" value={stats?.appointmentsToday} icon={CalendarDays} />
          <StatCard loading={loading} label="Clientes pagados" value={stats?.clientsPaid} icon={UserCheck} />
          <StatCard loading={loading} label="Ingresos totales" value={stats && formatCOP(stats.revenueTotal)} icon={Wallet} />
          <StatCard loading={loading} label="Videollamadas" value={stats?.virtualAppointments} icon={Video} />
        </div>
      )}

      {!error && (
        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          <Card className="pb-0">
            <CardHeader>
              <CardTitle>Próximas citas</CardTitle>
              <CardDescription>Citas registradas en la agenda.</CardDescription>
              <CardAction>
                <Button variant="ghost" size="sm" render={<Link to="/admin/citas" />}>
                  Ver todas <ArrowRight />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="border-t px-0">
              {loading ? (
                <TableSkeleton rows={3} />
              ) : appointments.length === 0 ? (
                <EmptyState icon={CalendarX2} title="Aún no hay citas" description="Las nuevas reservas aparecerán aquí." />
              ) : (
                <ul className="divide-y">
                  {appointments.slice(0, 6).map((a) => (
                    <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-secondary text-xs">{initials(a.client)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{a.client}</p>
                          <p className="flex items-center gap-1.5 truncate text-xs text-muted-foreground">
                            {a.modality === 'virtual' ? <Video className="size-3.5" /> : <MapPin className="size-3.5" />}
                            {a.service} · {formatDate(a.date)} · {a.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={a.status} />
                        {a.modality === 'virtual' && a.meetLink && (
                          <Button size="sm" render={<a href={a.meetLink} target="_blank" rel="noreferrer" />}>
                            <Video /> Conectarme <ExternalLink />
                          </Button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Accesos rápidos</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-1 px-2">
              {QUICK_LINKS.map(({ to, label, icon: Icon }) => (
                <Button key={to} variant="ghost" className="h-10 justify-start" render={<Link to={to} />}>
                  <Icon className="text-brass-dark" /> {label}
                  <ArrowRight className="ml-auto text-muted-foreground" />
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
