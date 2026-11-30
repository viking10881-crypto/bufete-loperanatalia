import { MapPin, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import StatusBadge from '@/components/shared/StatusBadge'
import { formatDate } from '@/lib/format'

export default function AppointmentItem({ appointment: a }) {
  const day = formatDate(a.date, 'd')
  const month = formatDate(a.date, 'MMM')

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex w-12 shrink-0 flex-col items-center rounded-md border bg-card py-1">
          <span className="text-[10px] tracking-wider text-muted-foreground uppercase">{month}</span>
          <span className="font-display text-lg leading-none">{day}</span>
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{a.service}</p>
          <p className="flex items-center gap-1.5 truncate text-xs text-muted-foreground">
            {a.modality === 'virtual' ? <Video className="size-3.5" /> : <MapPin className="size-3.5" />}
            {a.time} · con {a.lawyer || 'Natalia López'}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <StatusBadge status={a.status} />
        {a.meetLink && a.status === 'pagado' && (
          <Button size="sm" variant="outline" render={<a href={a.meetLink} target="_blank" rel="noreferrer" />}>
            <Video /> Unirse
          </Button>
        )}
      </div>
    </li>
  )
}
