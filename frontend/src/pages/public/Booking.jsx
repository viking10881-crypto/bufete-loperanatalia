import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { services } from '../../data/mockData'
import { createBookingPreference } from '../../lib/api'

const TIMES = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:30']
const STEPS = ['Servicio', 'Fecha y hora', 'Datos', 'Pago']

export default function Booking() {
  const [params] = useSearchParams()
  const preselected = params.get('servicio')

  const [step, setStep] = useState(0)
  const [serviceId, setServiceId] = useState(preselected || services[0].id)
  const [modality, setModality] = useState('virtual')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const service = services.find((s) => s.id === serviceId)

  const stepValid = [
    !!service,
    !!date && !!time,
    !!name && !!email && !!phone,
    true,
  ]

  function next() {
    if (stepValid[step]) setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }
  function back() {
    setStep((s) => Math.max(s - 1, 0))
  }

  async function handlePay() {
    setLoading(true)
    setError('')
    try {
      const { initPoint, demo, bookingId } = await createBookingPreference({
        service,
        modality,
        date,
        time,
        client: { name, email, phone },
      })
      window.location.href = demo
        ? `/confirmacion?status=approved&booking=${bookingId}&demo=1`
        : initPoint
    } catch (err) {
      setError('No pudimos iniciar el pago. Intenta de nuevo en unos segundos.')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-3">Radicar cita</p>
      <h1 className="font-display text-4xl mb-10">Agende su consulta</h1>

      {/* Stepper */}
      <div className="flex items-center mb-12">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium shrink-0 ${
                  i < step ? 'bg-olive text-paper' : i === step ? 'bg-brass text-ink' : 'bg-ink/10 text-ink/40'
                }`}
              >
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-xs ${i === step ? 'text-ink' : 'text-ink/40'}`}>{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-px flex-1 mx-3 ${i < step ? 'bg-olive' : 'bg-ink/10'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 0: Service + modality */}
      {step === 0 && (
        <div className="space-y-10">
          <div>
            <label className="text-sm font-medium block mb-3">Área de práctica</label>
            <div className="grid sm:grid-cols-2 gap-3">
              {services.map((s) => (
                <button
                  type="button" key={s.id} onClick={() => setServiceId(s.id)}
                  className={`text-left border p-4 transition-colors ${
                    serviceId === s.id ? 'border-brass bg-paper-dim' : 'border-ink/10 hover:border-ink/30'
                  }`}
                >
                  <p className="font-display text-base">{s.name}</p>
                  <p className="font-mono text-xs text-ink/50 mt-1">
                    ${s.price.toLocaleString('es-CO')} COP · {s.duration}
                  </p>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium block mb-3">Modalidad</label>
            <div className="flex gap-3">
              <button
                type="button" onClick={() => setModality('virtual')}
                className={`flex-1 border p-4 text-sm transition-colors ${
                  modality === 'virtual' ? 'border-brass bg-paper-dim' : 'border-ink/10 hover:border-ink/30'
                }`}
              >
                Videollamada (Google Meet)
              </button>
              <button
                type="button" onClick={() => setModality('presencial')}
                className={`flex-1 border p-4 text-sm transition-colors ${
                  modality === 'presencial' ? 'border-brass bg-paper-dim' : 'border-ink/10 hover:border-ink/30'
                }`}
              >
                Presencial en oficina
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 1: date/time */}
      {step === 1 && (
        <div>
          <label className="text-sm font-medium block mb-3">Fecha</label>
          <input
            type="date" value={date} onChange={(e) => setDate(e.target.value)}
            className="border border-ink/20 px-4 py-3 text-sm w-full mb-6 focus:outline-none focus:border-brass"
          />
          <label className="text-sm font-medium block mb-3">Hora disponible</label>
          <div className="grid grid-cols-3 gap-2">
            {TIMES.map((t) => (
              <button
                type="button" key={t} onClick={() => setTime(t)}
                className={`border p-3 text-sm font-mono transition-colors ${
                  time === t ? 'border-brass bg-paper-dim' : 'border-ink/10 hover:border-ink/30'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: client data */}
      {step === 2 && (
        <div className="space-y-3">
          <input
            type="text" placeholder="Nombre completo" value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-ink/20 px-4 py-3 text-sm w-full focus:outline-none focus:border-brass"
          />
          <input
            type="email" placeholder="Correo electrónico" value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-ink/20 px-4 py-3 text-sm w-full focus:outline-none focus:border-brass"
          />
          <input
            type="tel" placeholder="Teléfono" value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border border-ink/20 px-4 py-3 text-sm w-full focus:outline-none focus:border-brass"
          />
          <p className="text-xs text-ink/50 pt-2">
            Con estos datos crearemos su cuenta en el portal de cliente, donde podrá ver esta cita,
            los documentos compartidos y el enlace de la videollamada.
          </p>
        </div>
      )}

      {/* Step 3: summary + pay */}
      {step === 3 && (
        <div className="bg-ink text-paper p-6">
          <p className="font-display text-lg mb-4">Resumen de su consulta</p>
          <dl className="space-y-2 text-sm mb-6">
            <div className="flex justify-between border-b border-paper/10 pb-2">
              <dt className="text-paper/50">Servicio</dt><dd>{service?.name}</dd>
            </div>
            <div className="flex justify-between border-b border-paper/10 pb-2">
              <dt className="text-paper/50">Modalidad</dt><dd>{modality === 'virtual' ? 'Videollamada' : 'Presencial'}</dd>
            </div>
            <div className="flex justify-between border-b border-paper/10 pb-2">
              <dt className="text-paper/50">Fecha</dt><dd>{date} · {time}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-paper/50">Total</dt>
              <dd className="font-mono">${service?.price.toLocaleString('es-CO')} COP</dd>
            </div>
          </dl>
          {error && <p className="text-wine bg-wine-bg text-sm px-3 py-2 mb-3">{error}</p>}
          <button
            onClick={handlePay}
            disabled={loading}
            className="w-full bg-brass text-ink py-3 text-sm font-medium hover:bg-brass-dark transition-colors disabled:opacity-40"
          >
            {loading ? 'Redirigiendo a Mercado Pago…' : 'Pagar y confirmar cita'}
          </button>
        </div>
      )}

      {/* Nav buttons */}
      {step < 3 && (
        <div className="flex justify-between mt-10">
          <button
            onClick={back} disabled={step === 0}
            className="text-sm px-5 py-2.5 border border-ink/20 disabled:opacity-0"
          >
            Atrás
          </button>
          <button
            onClick={next} disabled={!stepValid[step]}
            className="text-sm px-6 py-2.5 bg-ink text-paper disabled:opacity-30"
          >
            Continuar
          </button>
        </div>
      )}
      {step === 3 && (
        <button onClick={back} className="text-sm px-5 py-2.5 border border-ink/20 mt-6">
          Atrás
        </button>
      )}
    </div>
  )
}
