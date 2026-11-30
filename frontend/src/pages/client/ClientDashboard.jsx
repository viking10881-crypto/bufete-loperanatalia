import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, CalendarPlus, FileText, MapPin, Receipt, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import PageHeader from '@/components/shared/PageHeader'
import AppointmentItem from '@/components/client/AppointmentItem'
import { demoClient, clientAppointments, clientDocuments, clientPayments } from '../../data/clientMockData'
import { formatDate } from '@/lib/format'

export default function ClientDashboard() {
  const next = clientAppointments.find((a) => a.status === 'pagado')

  const shortcuts = [
    { to: '/portal/citas', label: 'Mis citas', value: clientAppointments.length, icon: CalendarDays },
    { to: '/portal/documentos', label: 'Documentos', value: clientDocuments.length, icon: FileText },
    { to: '/portal/pagos', label: 'Pagos', value: clientPayments.length, icon: Receipt },
  ]

  return (
    <div>
      <PageHeader
        eyebrow="Portal de cliente"
        title={`Hola, ${demoClient.name.split(' ')[0]}`}
        description="Aquí encuentra el estado de sus consultas con la abogada."
        actions={
          <Button variant="outline" render={<Link to="/portal/agendar" />}>
            <CalendarPlus /> Agendar cita
          </Button>
        }
      />

      {next && (
        <Card className="relative mb-6 overflow-hidden bg-ink py-6 text-paper ring-0">
          <span aria-hidden="true" className="pointer-events-none absolute -top-10 right-4 font-display text-[10rem] leading-none text-paper/[0.05]">§</span>
          <CardContent className="relative flex flex-col gap-5 px-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 font-mono text-[11px] tracking-[0.2em] text-brass uppercase">Su próxima cita</p>
              <p className="mb-3 font-display text-2xl">{next.service}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-paper/70">
                <span className="flex items-center gap-2">
                  {next.modality === 'virtual' ? <Video className="size-4" /> : <MapPin className="size-4" />}
                  {next.modality === 'virtual' ? 'Videollamada' : 'Presencial'}
                </span>
                <span>{formatDate(next.date, "EEEE d 'de' MMMM")} · {next.time}</span>
              </div>
            </div>
            {next.modality === 'virtual' && next.meetLink && (
              <Button size="lg" className="h-10 bg-brass px-5 text-ink hover:bg-brass/85" render={<a href={next.meetLink} target="_blank" rel="noreferrer" />}>
                <Video /> Unirse a la videollamada
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {shortcuts.map(({ to, label, value, icon: Icon }) => (
          <Link key={to} to={to} className="group">
            <Card className="transition-all group-hover:-translate-y-0.5 group-hover:ring-brass/60">
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="font-display text-2xl">{value}</p>
                </div>
                <span className="flex size-9 items-center justify-center rounded-md bg-brass/15 text-brass-dark">
                  <Icon className="size-4" />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="pb-0">
        <CardHeader>
          <CardTitle>Historial de consultas</CardTitle>
          <CardDescription>Sus citas recientes y su estado.</CardDescription>
          <CardAction>
            <Button variant="ghost" size="sm" render={<Link to="/portal/citas" />}>
              Ver todas <ArrowRight />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="border-t px-0">
          <ul className="divide-y">
            {clientAppointments.map((a) => <AppointmentItem key={a.id} appointment={a} />)}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
