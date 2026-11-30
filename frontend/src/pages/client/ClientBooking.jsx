import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Check, CreditCard, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import PageHeader from '@/components/shared/PageHeader'
import ErrorAlert from '@/components/shared/ErrorAlert'
import { DateTimePicker, ModalityPicker, ServicePicker } from '@/components/booking/BookingFields'
import { services } from '../../data/mockData'
import { demoClient } from '../../data/clientMockData'
import { createBookingPreference } from '../../lib/api'
import { formatCOP, formatDate, toISODate } from '@/lib/format'

export default function ClientBooking() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const [modality, setModality] = useState('virtual')
  const [date, setDate] = useState()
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
        date: toISODate(date),
        time,
        client: { name: demoClient.name, email, phone: demoClient.phone },
      })
      if (result.demo) {
        setConfirmed({ service: service.name, date, time, modality })
        setLoading(false)
      } else {
        window.location.assign(result.initPoint)
      }
    } catch {
      setError('No pudimos iniciar el pago. Verifique que el servidor y Mercado Pago estén configurados.')
      setLoading(false)
    }
  }

  if (confirmed) {
    return (
      <Card className="mx-auto max-w-xl py-10 text-center">
        <CardContent className="flex flex-col items-center px-8">
          <span className="mb-5 inline-flex size-12 items-center justify-center rounded-full bg-olive-bg text-olive"><Check className="size-6" /></span>
          <p className="mb-2 font-mono text-xs tracking-[0.25em] text-olive uppercase">Reserva confirmada · Modo demo</p>
          <h1 className="mb-4 font-display text-3xl">Su cita ha sido agendada</h1>
          <p className="mb-1 text-sm text-muted-foreground">{confirmed.service}</p>
          <p className="mb-7 text-sm font-medium">
            {formatDate(confirmed.date, "EEEE d 'de' MMMM")} · {confirmed.time} · {confirmed.modality === 'virtual' ? 'Videollamada' : 'Presencial'}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" render={<Link to="/portal/citas" />}>
              <CalendarDays /> Ver mis citas
            </Button>
            <Button size="lg" variant="outline" onClick={() => { setConfirmed(null); setDate(undefined); setTime('') }}>
              Agendar otra
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="Nueva reserva"
        title="Agendar próxima cita"
        description="Sus datos de contacto ya están asociados a la reserva."
      />

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>1. Servicio y modalidad</CardTitle>
              <CardDescription>Elija el área de su consulta y cómo prefiere ser atendido.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ServicePicker value={serviceId} onChange={setServiceId} />
              <ModalityPicker value={modality} onChange={setModality} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Fecha y hora</CardTitle>
              <CardDescription>Seleccione un día disponible y la hora de su cita.</CardDescription>
            </CardHeader>
            <CardContent>
              <DateTimePicker
                date={date}
                onDateChange={(d) => { setDate(d); setTime('') }}
                time={time}
                onTimeChange={setTime}
              />
            </CardContent>
          </Card>
          <ErrorAlert title="Pago no iniciado">{error}</ErrorAlert>
        </div>

        <aside>
          <Card className="sticky top-20 bg-ink py-6 text-paper ring-0">
            <CardHeader className="px-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-brass uppercase">Resumen</p>
              <CardTitle className="font-display text-lg text-paper">{service.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 px-6 text-sm">
              <div className="flex justify-between"><span className="text-paper/50">Modalidad</span><span>{modality === 'virtual' ? 'Videollamada' : 'Presencial'}</span></div>
              <div className="flex justify-between"><span className="text-paper/50">Fecha</span><span>{date ? formatDate(date) : '—'}</span></div>
              <div className="flex justify-between"><span className="text-paper/50">Hora</span><span>{time || '—'}</span></div>
              <Separator className="bg-paper/10" />
              <div className="flex items-baseline justify-between">
                <span className="text-paper/50">Total</span>
                <span className="font-mono text-lg">{formatCOP(service.price)}</span>
              </div>
              <p className="truncate text-xs text-paper/45">{demoClient.name} · {email}</p>
              <Button type="submit" size="lg" className="mt-2 h-10 w-full bg-brass text-ink hover:bg-brass/85" disabled={!date || !time || loading}>
                {loading ? <Loader2 className="animate-spin" /> : <CreditCard />}
                {loading ? 'Abriendo pago…' : 'Pagar y confirmar'}
              </Button>
              {(!date || !time) && <p className="text-center text-xs text-paper/45">Elija fecha y hora para continuar.</p>}
            </CardContent>
          </Card>
        </aside>
      </form>
    </div>
  )
}
