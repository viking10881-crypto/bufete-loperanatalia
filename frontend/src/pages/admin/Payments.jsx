import { useEffect, useState } from 'react'
import { fetchPayments } from '../../lib/api'

export default function Payments() {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPayments()
      .then(setPayments)
      .catch(() => setError('No se pudo conectar con el servidor.'))
      .finally(() => setLoading(false))
  }, [])

  const total = payments.filter((p) => p.status === 'aprobado').reduce((s, p) => s + p.amount, 0)

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Mercado Pago</p>
      <h1 className="font-display text-3xl mb-2">Pagos</h1>
      <p className="text-sm text-ink/50 mb-8">Total aprobado: <span className="font-mono">${total.toLocaleString('es-CO')} COP</span></p>

      {error && <p className="text-wine bg-wine-bg text-sm px-4 py-3 mb-6">{error}</p>}

      <div className="bg-white border border-ink/10">
        {loading ? (
          <p className="text-sm text-ink/50 px-5 py-6">Cargando…</p>
        ) : payments.length === 0 ? (
          <p className="text-sm text-ink/40 px-5 py-6">Aún no hay pagos registrados.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink/50 border-b border-ink/10">
                <th className="px-5 py-3 font-normal">ID</th>
                <th className="px-5 py-3 font-normal">Cliente</th>
                <th className="px-5 py-3 font-normal">Servicio</th>
                <th className="px-5 py-3 font-normal">Método</th>
                <th className="px-5 py-3 font-normal">Fecha</th>
                <th className="px-5 py-3 font-normal">Monto</th>
                <th className="px-5 py-3 font-normal">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {payments.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-4 font-mono text-xs">{p.id}</td>
                  <td className="px-5 py-4">{p.client}</td>
                  <td className="px-5 py-4 text-ink/60">{p.service}</td>
                  <td className="px-5 py-4 text-ink/60 text-xs">{p.method}</td>
                  <td className="px-5 py-4 font-mono text-xs">{p.date}</td>
                  <td className="px-5 py-4 font-mono text-xs">${p.amount.toLocaleString('es-CO')}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${
                      p.status === 'aprobado' ? 'bg-olive-bg text-olive' : 'bg-wine-bg text-wine'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
