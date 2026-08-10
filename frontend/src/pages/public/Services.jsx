import { Link } from 'react-router-dom'
import { services } from '../../data/mockData'

export default function Services() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-3">Áreas de práctica</p>
      <h1 className="font-display text-4xl mb-12">Servicios</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s) => (
          <div key={s.id} className="border border-ink/10 p-8 flex flex-col">
            <span className="font-mono text-xs text-ink/40 mb-4">{s.radicado}</span>
            <p className="font-display text-2xl mb-3">{s.name}</p>
            <p className="text-sm text-ink/60 leading-relaxed mb-6 flex-1">{s.summary}</p>
            <div className="flex items-center justify-between border-t border-ink/10 pt-4">
              <div>
                <p className="font-mono text-base text-ink">${s.price.toLocaleString('es-CO')} COP</p>
                <p className="text-xs text-ink/50">{s.duration}</p>
              </div>
              <Link
                to={`/agendar?servicio=${s.id}`}
                className="text-sm border border-brass text-brass-dark px-4 py-2 hover:bg-brass hover:text-ink transition-colors"
              >
                Agendar
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
