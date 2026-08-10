import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, CalendarDays, Users, Receipt, BarChart3, FileText, LogOut } from 'lucide-react'
import NotificationsBell from './NotificationsBell'

const links = [
  { to: '/admin', label: 'Resumen', icon: LayoutDashboard, end: true },
  { to: '/admin/citas', label: 'Citas', icon: CalendarDays },
  { to: '/admin/clientes', label: 'Clientes', icon: Users },
  { to: '/admin/documentos', label: 'Documentos', icon: FileText },
  { to: '/admin/pagos', label: 'Pagos', icon: Receipt },
  { to: '/admin/reportes', label: 'Reportes', icon: BarChart3 },
]

export default function AdminLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem('admin_token')
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen flex bg-paper-dim">
      <aside className="w-60 bg-ink text-paper flex flex-col shrink-0">
        <div className="px-6 py-6 border-b border-paper/10">
          <p className="font-display text-lg">Natalia López</p>
          <p className="text-[11px] tracking-[0.2em] uppercase text-paper/50">Panel administrativo</p>
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 text-sm rounded transition-colors ${
                  isActive ? 'bg-brass text-ink' : 'text-paper/70 hover:bg-paper/5 hover:text-paper'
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
          className="flex items-center gap-3 px-6 py-5 text-sm text-paper/50 hover:text-paper border-t border-paper/10"
        >
          <LogOut size={17} />
          Cerrar sesión
        </button>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="flex justify-end items-center px-10 py-4 border-b border-ink/10 bg-white">
          <NotificationsBell />
        </div>
        <div className="p-10">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
