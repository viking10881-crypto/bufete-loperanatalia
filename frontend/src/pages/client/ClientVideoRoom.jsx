import { Link } from 'react-router-dom'
import { CalendarPlus, Camera, Headphones, ShieldCheck, Video, Wifi } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import PageHeader from '@/components/shared/PageHeader'
import EmptyState from '@/components/shared/EmptyState'
import { clientAppointments } from '../../data/clientMockData'
import { formatDate } from '@/lib/format'

const TIPS = [
  { icon: Wifi, text: 'Conéctese desde un lugar con buena señal de internet.' },
  { icon: Headphones, text: 'Use audífonos para mayor privacidad.' },
  { icon: Camera, text: 'Tenga a mano sus documentos para mostrarlos en cámara.' },
]

export default function ClientVideoRoom() {
  const upcoming = clientAppointments.find((a) => a.modality === 'virtual' && a.status === 'pagado' && a.meetLink)

  return (
    <div>
      <PageHeader eyebrow="Consulta virtual" title="Videollamada" />

      {upcoming ? (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
          <Card className="py-8">
            <CardContent className="px-8">
              <span className="mb-5 flex size-12 items-center justify-center rounded-full bg-ink text-paper">
                <Video className="size-5" />
              </span>
              <p className="mb-1 font-display text-2xl">{upcoming.service}</p>
              <p className="mb-6 text-sm text-muted-foreground">
                {formatDate(upcoming.date, "EEEE d 'de' MMMM")} · {upcoming.time} con {upcoming.lawyer}
              </p>
              <Button size="lg" className="mb-6 h-11 bg-brass px-6 text-ink hover:bg-brass/85" render={<a href={upcoming.meetLink} target="_blank" rel="noreferrer" />}>
                <Video /> Unirse en Google Meet
              </Button>
              <div className="flex items-start gap-2 border-t pt-5 text-xs text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-olive" />
                <p>El enlace se abre en Google Meet en una nueva pestaña. La conexión es cifrada por Google.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Antes de conectarse</CardTitle>
              <CardDescription>Recomendaciones para una buena sesión.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {TIPS.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3 text-sm">
                    <Icon className="mt-0.5 size-4 shrink-0 text-brass-dark" /> {text}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <EmptyState
            icon={Video}
            title="No tiene videollamadas programadas"
            description="Cuando agende una cita virtual, el enlace aparecerá aquí."
            action={
              <Button variant="outline" size="sm" render={<Link to="/portal/agendar" />}>
                <CalendarPlus /> Agendar cita
              </Button>
            }
          />
        </Card>
      )}
    </div>
  )
}
