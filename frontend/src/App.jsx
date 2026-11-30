import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import { Loader2 } from 'lucide-react'
import PublicLayout from './components/public/PublicLayout'
import Home from './pages/public/Home'
import Services from './pages/public/Services'
import Booking from './pages/public/Booking'
import Confirmation from './pages/public/Confirmation'
import RequireAuth from './components/admin/RequireAuth'
import Login from './pages/admin/Login'
import RequireClientAuth from './components/client/RequireClientAuth'
import ClientLogin from './pages/client/ClientLogin'
import NotFound from './pages/NotFound'
import ScrollToTop from './components/shared/ScrollToTop'

// El panel y el portal se cargan bajo demanda: el sitio público no descarga recharts ni el resto del panel.
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'))
const Dashboard = lazy(() => import('./pages/admin/Dashboard'))
const Appointments = lazy(() => import('./pages/admin/Appointments'))
const Clients = lazy(() => import('./pages/admin/Clients'))
const AdminDocuments = lazy(() => import('./pages/admin/AdminDocuments'))
const Payments = lazy(() => import('./pages/admin/Payments'))
const Reports = lazy(() => import('./pages/admin/Reports'))
const ClientLayout = lazy(() => import('./components/client/ClientLayout'))
const ClientDashboard = lazy(() => import('./pages/client/ClientDashboard'))
const ClientAppointments = lazy(() => import('./pages/client/ClientAppointments'))
const ClientDocuments = lazy(() => import('./pages/client/ClientDocuments'))
const ClientPayments = lazy(() => import('./pages/client/ClientPayments'))
const ClientVideoRoom = lazy(() => import('./pages/client/ClientVideoRoom'))
const ClientBooking = lazy(() => import('./pages/client/ClientBooking'))

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader2 className="size-6 animate-spin text-brass" aria-label="Cargando" />
    </div>
  )
}

export default function App() {
  return (
    <TooltipProvider>
      <Toaster position="top-right" richColors />
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/servicios" element={<Services />} />
            <Route path="/agendar" element={<Booking />} />
            <Route path="/confirmacion" element={<Confirmation />} />
            <Route path="*" element={<NotFound />} />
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
            <Route path="*" element={<NotFound />} />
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
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  )
}
