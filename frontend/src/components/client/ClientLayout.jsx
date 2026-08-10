import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, CalendarDays, CalendarPlus, FileText, Receipt, Video, LogOut } from 'lucide-react'
import { demoClient } from '../../data/clientMockData'

const links = [
  { to: '/portal', label: 'Resumen', icon: LayoutDashboard, end: true },
  { to: '/portal/citas', label: 'Mis citas', icon: CalendarDays },
  { to: '/portal/agendar', label: 'Agendar cita', icon: CalendarPlus },
  { to: '/portal/documentos', label: 'Documentos', icon: FileText },
  { to: '/portal/pagos', label: 'Pagos', icon: Receipt },
  { to: '/portal/videollamada', label: 'Videollamada', icon: Video },
]

export default function ClientLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem('client_token')
    localStorage.removeItem('client_email')
    navigate('/portal/login')
  }

  return (
    <div className="min-h-screen flex bg-paper-dim">
      <aside className="w-60 bg-white border-r border-ink/10 flex flex-col shrink-0">
        <div className="px-6 py-6 border-b border-ink/10 flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-paper-dim flex items-center justify-center text-xs font-medium">
            {demoClient.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
          </span>
          <div>
            <p className="text-sm font-medium">{demoClient.name}</p>
            <p className="text-xs text-ink/50">Mi cuenta</p>
          </div>
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 text-sm rounded transition-colors ${
                  isActive ? 'bg-ink text-paper' : 'text-ink/60 hover:bg-paper-dim hover:text-ink'
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-6 py-5 text-sm text-ink/40 hover:text-ink border-t border-ink/10"
        >
          <LogOut size={17} />
          Cerrar sesión
        </button>
      </aside>
      <main className="flex-1 p-10 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
