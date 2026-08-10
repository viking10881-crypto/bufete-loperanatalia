import { useEffect, useState } from 'react'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts'
import { fetchStats } from '../../lib/api'

export default function Reports() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchStats().then(setStats).catch(() => setError('No se pudo conectar con el servidor.'))
  }, [])

  if (error) return <p className="text-wine bg-wine-bg text-sm px-4 py-3">{error}</p>
  if (!stats) return <p className="text-sm text-ink/50">Cargando…</p>

  const byService = Object.entries(stats.revenueByService).map(([name, value]) => ({ name, value }))
  const byMonth = Object.entries(stats.revenueByMonth).map(([name, value]) => ({ name, value }))

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Análisis</p>
      <h1 className="font-display text-3xl mb-8">Reportes</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-white border border-ink/10 p-5">
          <p className="text-xs text-ink/50 mb-2">Ingresos totales</p>
          <p className="font-display text-2xl">${stats.revenueTotal.toLocaleString('es-CO')}</p>
        </div>
        <div className="bg-white border border-ink/10 p-5">
          <p className="text-xs text-ink/50 mb-2">Citas totales</p>
          <p className="font-display text-2xl">{stats.appointmentsTotal}</p>
        </div>
        <div className="bg-white border border-ink/10 p-5">
          <p className="text-xs text-ink/50 mb-2">Citas pendientes de pago</p>
          <p className="font-display text-2xl">{stats.appointmentsPending}</p>
        </div>
        <div className="bg-white border border-ink/10 p-5">
          <p className="text-xs text-ink/50 mb-2">Clientes totales</p>
          <p className="font-display text-2xl">{stats.clientsTotal}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-ink/10 p-6">
          <p className="text-sm font-medium mb-4">Ingresos por mes</p>
          {byMonth.length === 0 ? (
            <p className="text-sm text-ink/40">Aún no hay pagos registrados.</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={byMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#14213D14" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => `$${v.toLocaleString('es-CO')}`} />
                <Bar dataKey="value" fill="#B08D57" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="bg-white border border-ink/10 p-6">
          <p className="text-sm font-medium mb-4">Ingresos por servicio</p>
          {byService.length === 0 ? (
            <p className="text-sm text-ink/40">Aún no hay pagos registrados.</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={byService} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#14213D14" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={140} />
                <Tooltip formatter={(v) => `$${v.toLocaleString('es-CO')}`} />
                <Bar dataKey="value" fill="#3A5A40" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6 mb-6">
        <div className="bg-white border border-ink/10 p-5">
          <p className="text-xs text-ink/50 mb-1">Citas virtuales</p>
          <p className="font-display text-xl">{stats.virtualAppointments}</p>
        </div>
        <div className="bg-white border border-ink/10 p-5">
          <p className="text-xs text-ink/50 mb-1">Citas presenciales</p>
          <p className="font-display text-xl">{stats.presencialAppointments}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-ink/10 p-6">
          <p className="text-sm font-medium mb-4">Citas por modalidad</p>
          {stats.appointmentsTotal === 0 ? (
            <p className="text-sm text-ink/40">Aún no hay citas registradas.</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Virtual', value: stats.virtualAppointments },
                    { name: 'Presencial', value: stats.presencialAppointments },
                  ]}
                  dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}
                >
                  <Cell fill="#3A5A40" />
                  <Cell fill="#B08D57" />
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="bg-white border border-ink/10 p-6">
          <p className="text-sm font-medium mb-4">Citas por estado de pago</p>
          {stats.appointmentsTotal === 0 ? (
            <p className="text-sm text-ink/40">Aún no hay citas registradas.</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Pagadas', value: stats.appointmentsTotal - stats.appointmentsPending },
                    { name: 'Pendientes', value: stats.appointmentsPending },
                  ]}
                  dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}
                >
                  <Cell fill="#3A5A40" />
                  <Cell fill="#8B2E2E" />
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  )
}
