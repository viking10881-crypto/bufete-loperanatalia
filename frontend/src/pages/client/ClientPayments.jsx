import { clientPayments } from '../../data/clientMockData'

export default function ClientPayments() {
  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Facturación</p>
      <h1 className="font-display text-3xl mb-8">Pagos</h1>

      <div className="bg-white border border-ink/10 divide-y divide-ink/10">
        {clientPayments.map((p) => (
          <div key={p.id} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="text-sm">{p.service}</p>
              <p className="text-xs text-ink/50">{p.id} · {p.date} · {p.method}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-sm">${p.amount.toLocaleString('es-CO')} COP</p>
              <span className="text-xs px-2 py-0.5 rounded-full bg-olive-bg text-olive">{p.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
