import { useState } from 'react'
import { Check, CreditCard, MapPin, Video } from 'lucide-react'
import { services } from '../../data/mockData'
import { demoClient } from '../../data/clientMockData'
import { createBookingPreference } from '../../lib/api'

const TIMES = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:30']

export default function ClientBooking() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const [modality, setModality] = useState('virtual')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(null)
  const service = services.find((item) => item.id === serviceId)
  const email = localStorage.getItem('client_email') || demoClient.email

  async function handleSubmit(e) {
    e.preventDefault()
    if (!date || !time) return
    setLoading(true)
    setError('')
    try {
      const result = await createBookingPreference({
        service,
        modality,
        date,
        time,
        client: { name: demoClient.name, email, phone: demoClient.phone },
      })
      if (result.demo) {
        setConfirmed({ service: service.name, date, time, modality })
        setLoading(false)
      } else {
        window.location.href = result.initPoint
      }
    } catch {
      setError('No pudimos iniciar el pago. Verifique que el servidor y Mercado Pago estén configurados.')
      setLoading(false)
    }
  }

  if (confirmed) {
    return (
      <div className="max-w-2xl bg-white border border-ink/10 p-10 text-center">
        <span className="w-12 h-12 rounded-full bg-olive-bg text-olive inline-flex items-center justify-center mb-5"><Check size={22} /></span>
        <p className="font-mono text-xs tracking-[0.25em] text-olive uppercase mb-2">Reserva confirmada · Modo demo</p>
        <h1 className="font-display text-3xl mb-4">Su cita ha sido agendada</h1>
        <p className="text-sm text-ink/60 mb-2">{confirmed.service}</p>
        <p className="text-sm font-medium mb-7">{confirmed.date} · {confirmed.time} · {confirmed.modality === 'virtual' ? 'Videollamada' : 'Presencial'}</p>
        <a href="/portal/citas" className="inline-block bg-ink text-paper px-6 py-3 text-sm">Ver mis citas</a>
      </div>
    )
  }

  return (
    <div className="max-w-4xl">
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Nueva reserva</p>
      <h1 className="font-display text-3xl mb-2">Agendar próxima cita</h1>
      <p className="text-sm text-ink/50 mb-8">Sus datos de contacto ya están asociados a la reserva.</p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <section className="bg-white border border-ink/10 p-6">
          <p className="text-sm font-medium mb-4">1. Seleccione el servicio</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {services.map((item) => (
              <button key={item.id} type="button" onClick={() => setServiceId(item.id)} className={`text-left border p-4 ${serviceId === item.id ? 'border-brass bg-paper-dim' : 'border-ink/10 hover:border-ink/30'}`}>
                <span className="flex justify-between gap-3">
                  <span className="font-display">{item.name}</span>
                  {serviceId === item.id && <Check size={16} className="text-olive shrink-0" />}
                </span>
                <span className="block font-mono text-xs text-ink/50 mt-1">${item.price.toLocaleString('es-CO')} COP · {item.duration}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="bg-white border border-ink/10 p-6">
          <p className="text-sm font-medium mb-4">2. Modalidad, fecha y hora</p>
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {[['virtual', 'Videollamada', Video], ['presencial', 'Presencial en oficina', MapPin]].map(([value, label, Icon]) => (
              <button key={value} type="button" onClick={() => setModality(value)} className={`flex items-center gap-3 border p-4 text-sm ${modality === value ? 'border-brass bg-paper-dim' : 'border-ink/10 hover:border-ink/30'}`}>
                <Icon size={17} /> {label}
              </button>
            ))}
          </div>
          <label className="text-xs text-ink/50 block mb-2">Fecha</label>
          <input type="date" min={new Date().toISOString().slice(0, 10)} value={date} onChange={(e) => setDate(e.target.value)} className="border border-ink/20 px-4 py-3 text-sm w-full mb-5 focus:outline-none focus:border-brass" />
          <label className="text-xs text-ink/50 block mb-2">Hora disponible</label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {TIMES.map((item) => <button key={item} type="button" onClick={() => setTime(item)} className={`border p-2.5 text-xs font-mono ${time === item ? 'border-brass bg-paper-dim' : 'border-ink/10 hover:border-ink/30'}`}>{item}</button>)}
          </div>
        </section>

        <section className="bg-ink text-paper p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-xs text-paper/50 mb-1">Total de la consulta</p>
            <p className="font-display text-xl">${service.price.toLocaleString('es-CO')} COP</p>
            <p className="text-xs text-paper/50 mt-1">{demoClient.name} · {email}</p>
          </div>
          <button disabled={!date || !time || loading} className="inline-flex items-center justify-center gap-2 bg-brass text-ink px-6 py-3 text-sm font-medium disabled:opacity-40">
            <CreditCard size={16} /> {loading ? 'Abriendo pago…' : 'Pagar y confirmar'}
          </button>
        </section>
        {error && <p className="text-wine bg-wine-bg text-sm px-4 py-3">{error}</p>}
      </form>
    </div>
  )
}
