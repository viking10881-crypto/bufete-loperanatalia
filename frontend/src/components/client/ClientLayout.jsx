import { Link } from 'react-router-dom'
import { LayoutDashboard, CalendarDays, CalendarPlus, FileText, Receipt, Video } from 'lucide-react'
import AppShell from '@/components/shared/AppShell'
import { Button } from '@/components/ui/button'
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
  const email = localStorage.getItem('client_email') || demoClient.email

  return (
    <AppShell
      brand={{ subtitle: 'Portal de cliente', homePath: '/portal', loginPath: '/portal/login' }}
      sectionLabel="Mi cuenta"
      links={links}
      user={{ name: demoClient.name, subtitle: email }}
      onLogout={() => {
        localStorage.removeItem('client_token')
        localStorage.removeItem('client_email')
      }}
      headerActions={
        <Button size="sm" className="hidden sm:inline-flex" render={<Link to="/portal/agendar" />}>
          <CalendarPlus /> Nueva cita
        </Button>
      }
    />
  )
}
