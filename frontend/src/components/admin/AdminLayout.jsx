import { LayoutDashboard, CalendarDays, Users, Receipt, BarChart3, FileText } from 'lucide-react'
import AppShell from '@/components/shared/AppShell'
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
  return (
    <AppShell
      brand={{ subtitle: 'Panel administrativo', homePath: '/admin', loginPath: '/admin/login' }}
      sectionLabel="Gestión"
      links={links}
      user={{ name: 'Natalia López', subtitle: 'Abogada · Administradora' }}
      onLogout={() => localStorage.removeItem('admin_token')}
      headerActions={<NotificationsBell />}
    />
  )
}
