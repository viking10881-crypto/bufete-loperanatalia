import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import PublicLayout from './components/public/PublicLayout'
import Home from './pages/public/Home'
import Services from './pages/public/Services'
import Booking from './pages/public/Booking'
import Confirmation from './pages/public/Confirmation'

import AdminLayout from './components/admin/AdminLayout'
import RequireAuth from './components/admin/RequireAuth'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import Appointments from './pages/admin/Appointments'
import Clients from './pages/admin/Clients'
import AdminDocuments from './pages/admin/AdminDocuments'
import Payments from './pages/admin/Payments'
import Reports from './pages/admin/Reports'

import ClientLayout from './components/client/ClientLayout'
import RequireClientAuth from './components/client/RequireClientAuth'
import ClientLogin from './pages/client/ClientLogin'
import ClientDashboard from './pages/client/ClientDashboard'
import ClientAppointments from './pages/client/ClientAppointments'
import ClientDocuments from './pages/client/ClientDocuments'
import ClientPayments from './pages/client/ClientPayments'
import ClientVideoRoom from './pages/client/ClientVideoRoom'
import ClientBooking from './pages/client/ClientBooking'

export default function App() {
  return (
    <TooltipProvider>
      <Toaster position="top-right" richColors />
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/servicios" element={<Services />} />
            <Route path="/agendar" element={<Booking />} />
            <Route path="/confirmacion" element={<Confirmation />} />
          </Route>

          <Route path="/admin/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <RequireAuth>
                <AdminLayout />
              </RequireAuth>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="citas" element={<Appointments />} />
            <Route path="clientes" element={<Clients />} />
            <Route path="documentos" element={<AdminDocuments />} />
            <Route path="pagos" element={<Payments />} />
            <Route path="reportes" element={<Reports />} />
          </Route>

          <Route path="/portal/login" element={<ClientLogin />} />
          <Route
            path="/portal"
            element={
              <RequireClientAuth>
                <ClientLayout />
              </RequireClientAuth>
            }
          >
            <Route index element={<ClientDashboard />} />
            <Route path="citas" element={<ClientAppointments />} />
            <Route path="agendar" element={<ClientBooking />} />
            <Route path="documentos" element={<ClientDocuments />} />
            <Route path="pagos" element={<ClientPayments />} />
            <Route path="videollamada" element={<ClientVideoRoom />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  )
}
