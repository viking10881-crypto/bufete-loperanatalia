import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const STYLES = {
  pagado: 'bg-olive-bg text-olive',
  aprobado: 'bg-olive-bg text-olive',
  completada: 'bg-secondary text-muted-foreground',
  pendiente: 'bg-brass/15 text-brass-dark',
  rechazado: 'bg-wine-bg text-wine',
  cancelada: 'bg-wine-bg text-wine',
}

const DOTS = {
  pagado: 'bg-olive',
  aprobado: 'bg-olive',
  completada: 'bg-ink/30',
  pendiente: 'bg-brass',
  rechazado: 'bg-wine',
  cancelada: 'bg-wine',
}

export default function StatusBadge({ status, className }) {
  const key = String(status || '').toLowerCase()
  return (
    <Badge className={cn('capitalize', STYLES[key] || 'bg-secondary text-muted-foreground', className)}>
      <span className={cn('size-1.5 rounded-full', DOTS[key] || 'bg-ink/30')} />
      {status}
    </Badge>
  )
}
