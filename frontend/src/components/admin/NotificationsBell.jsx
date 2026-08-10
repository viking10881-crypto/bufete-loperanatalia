import { useEffect, useRef, useState } from 'react'
import { Bell, AlertCircle, Clock } from 'lucide-react'
import { fetchNotifications } from '../../lib/api'

export default function NotificationsBell() {
  const [notifications, setNotifications] = useState([])
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    fetchNotifications().then(setNotifications).catch(() => setNotifications([]))
  }, [])

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const urgentCount = notifications.filter((n) => n.urgency === 'alta').length

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-paper-dim text-ink/70"
      >
        <Bell size={18} />
        {notifications.length > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-wine text-paper text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
            {notifications.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white border border-ink/10 shadow-xl z-50 max-h-96 overflow-auto">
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
        </div>
      )}
    </div>
  )
}
