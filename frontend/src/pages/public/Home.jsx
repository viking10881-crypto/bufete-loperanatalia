import { Link } from 'react-router-dom'
import { services } from '../../data/mockData'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-ink text-paper overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=1800&q=70"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink/70" />

        <div className="relative max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-6">
              Expediente abierto · Atención inmediata
            </p>
            <h1 className="font-display text-4xl md:text-5xl leading-[1.15] mb-6">
              Su caso, tratado con la seriedad que merece un expediente&nbsp;bien&nbsp;llevado.
            </h1>
            <p className="text-paper/70 text-base leading-relaxed mb-8 max-w-md">
              Asesoría en derecho civil, familiar y laboral. Agende su cita presencial
              o virtual y reciba orientación clara desde el primer minuto.
            </p>
            <div className="flex gap-4 mb-14">
              <Link
                to="/agendar"
                className="bg-brass text-ink px-6 py-3 text-sm font-medium hover:bg-brass-dark transition-colors"
              >
                Agendar consulta
              </Link>
              <Link
                to="/servicios"
                className="border border-paper/30 px-6 py-3 text-sm hover:border-paper/60 transition-colors"
              >
                Ver servicios
              </Link>
            </div>

            {/* Trust bar */}
            <div className="grid grid-cols-3 gap-6 border-t border-paper/15 pt-6 max-w-md">
              <div>
                <p className="font-display text-2xl text-brass">10+</p>
                <p className="text-xs text-paper/50">Años de ejercicio</p>
              </div>
              <div>
                <p className="font-display text-2xl text-brass">300+</p>
                <p className="text-xs text-paper/50">Casos resueltos</p>
              </div>
              <div>
                <p className="font-display text-2xl text-brass">98%</p>
                <p className="text-xs text-paper/50">Clientes satisfechos</p>
              </div>
            </div>
          </div>

          {/* Signature element: a "case file" card */}
          <div className="bg-paper text-ink p-8 border-l-4 border-brass shadow-2xl rotate-1 self-center">
            <p className="font-mono text-xs text-ink/50 mb-4">RADICADO · EXP-000</p>
            <p className="font-display text-xl mb-4">Consulta inicial</p>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between border-b border-ink/10 pb-2">
                <dt className="text-ink/60">Modalidad</dt>
                <dd>Presencial o virtual</dd>
              </div>
              <div className="flex justify-between border-b border-ink/10 pb-2">
                <dt className="text-ink/60">Duración</dt>
                <dd>30 – 45 min</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/60">Estado</dt>
                <dd className="text-olive font-medium">Disponible</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-3">Áreas de práctica</p>
            <h2 className="font-display text-3xl">Cómo puedo ayudarle</h2>
          </div>
          <Link to="/servicios" className="text-sm text-ink/60 hover:text-ink underline underline-offset-4">
            Ver todos
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {services.map((s) => (
            <div key={s.id} className="border border-ink/10 p-6 hover:border-brass transition-colors">
              <div className="flex justify-between items-start mb-3">
                <span className="font-mono text-xs text-ink/40">{s.radicado}</span>
                <span className="font-mono text-xs text-brass-dark">
                  ${s.price.toLocaleString('es-CO')} COP
                </span>
              </div>
              <p className="font-display text-lg mb-2">{s.name}</p>
              <p className="text-sm text-ink/60 leading-relaxed">{s.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="sobre-mi" className="bg-paper-dim">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1000&q=70"
            alt="Biblioteca jurídica"
            className="w-full h-80 object-cover"
          />
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-3">Sobre mí</p>
            <h2 className="font-display text-3xl mb-4">Natalia López</h2>
            <p className="text-ink/70 leading-relaxed">
              Con más de diez años de ejercicio, acompaño a personas y familias en
              momentos donde la claridad legal marca la diferencia. Mi trabajo combina
              rigor técnico con una comunicación honesta: usted entiende cada paso de
              su proceso, sin tecnicismos innecesarios.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
