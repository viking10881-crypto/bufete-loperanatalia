import { useEffect, useState } from 'react'
import { Bell, AlertCircle, Clock } from 'lucide-react'
import { fetchNotifications } from '../../lib/api'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export default function NotificationsBell() {
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    fetchNotifications().then(setNotifications).catch(() => setNotifications([]))
  }, [])

  const urgentCount = notifications.filter((n) => n.urgency === 'alta').length

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="ghost" size="icon" className="relative rounded-full text-ink/70">
            <Bell size={18} />
            {notifications.length > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-0.5 -right-0.5 h-4 min-w-4 justify-center rounded-full p-0 text-[10px]"
              >
                {notifications.length}
              </Badge>
            )}
          </Button>
        }
      />
      <PopoverContent align="end" className="w-80 p-0 max-h-96 overflow-auto">
        <div className="px-4 py-3 border-b border-ink/10">
          <p className="text-sm font-medium">Notificaciones</p>
          <p className="text-xs text-ink/50">{urgentCount} urgentes</p>
        </div>
        {notifications.length === 0 ? (
          <p className="text-sm text-ink/40 px-4 py-6 text-center">Sin notificaciones pendientes.</p>
        ) : (
          <div className="divide-y divide-ink/10">
            {notifications.map((n) => (
              <div key={n.id} className="px-4 py-3 flex items-start gap-3">
                {n.urgency === 'alta' ? (
                  <AlertCircle size={16} className="text-wine shrink-0 mt-0.5" />
                ) : (
                  <Clock size={16} className="text-brass-dark shrink-0 mt-0.5" />
                )}
                <p className="text-sm text-ink/80 leading-snug">{n.message}</p>
              </div>
            ))}
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
