import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, CreditCard, Loader2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import ErrorAlert from '@/components/shared/ErrorAlert'
import { DateTimePicker, ModalityPicker, ServicePicker } from '@/components/booking/BookingFields'
import { services } from '../../data/mockData'
import { createBookingPreference } from '../../lib/api'
import { formatCOP, formatDate, toISODate } from '@/lib/format'
import { cn } from '@/lib/utils'

const STEPS = [
  { label: 'Servicio', title: '¿En qué podemos ayudarle?', description: 'Elija el área de su consulta y cómo prefiere ser atendido.' },
  { label: 'Fecha y hora', title: '¿Cuándo le queda mejor?', description: 'Seleccione un día disponible y la hora de su cita.' },
  { label: 'Datos', title: 'Sus datos de contacto', description: 'Los usaremos para enviarle la confirmación y crear su acceso al portal.' },
  { label: 'Pago', title: 'Revise y confirme', description: 'Verifique el resumen antes de pagar.' },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Stepper({ step }) {
  return (
    <ol className="mb-8 grid grid-cols-4 gap-2">
      {STEPS.map(({ label }, i) => (
        <li key={label} className="flex flex-col items-center gap-2 text-center">
          <span
            className={cn(
              'flex size-8 items-center justify-center rounded-full text-xs font-medium transition-colors',
              i < step && 'bg-olive text-paper',
              i === step && 'bg-brass text-ink ring-4 ring-brass/20',
              i > step && 'bg-ink/10 text-ink/40'
            )}
          >
            {i < step ? <Check className="size-3.5" /> : i + 1}
          </span>
          <span className={cn('text-xs', i === step ? 'font-medium text-ink' : 'text-muted-foreground')}>{label}</span>
        </li>
      ))}
    </ol>
  )
}

function SummaryRow({ label, children }) {
  return (
    <div className="flex justify-between gap-4 py-2.5 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  )
}

export default function Booking() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const preselected = params.get('servicio')
  // Si el parámetro de la URL no corresponde a un servicio, usamos el primero.
  const initialService = services.some((s) => s.id === preselected) ? preselected : services[0].id

  const [step, setStep] = useState(0)
  const [serviceId, setServiceId] = useState(initialService)
  const [modality, setModality] = useState('virtual')
  const [date, setDate] = useState()
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const service = services.find((s) => s.id === serviceId)
  const emailValid = EMAIL_RE.test(email)
  const phoneValid = phone.replace(/\D/g, '').length >= 7

  const stepValid = [!!service, !!date && !!time, name.trim().length > 1 && emailValid && phoneValid, true]

  function next() {
    if (step === 2) setTouched(true)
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
        date: toISODate(date),
        time,
        client: { name: name.trim(), email: email.trim(), phone: phone.trim() },
      })
      if (demo) {
        navigate(`/confirmacion?status=approved&booking=${encodeURIComponent(bookingId)}&demo=1`)
      } else {
        // Mercado Pago es un sitio externo: aquí sí corresponde salir de la app.
        window.location.assign(initPoint)
      }
    } catch {
      setError('No pudimos iniciar el pago. Intente de nuevo en unos segundos.')
      setLoading(false)
    }
  }

  const current = STEPS[step]

  return (
    <div className="bg-paper-dim/50">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="mb-2 font-mono text-xs tracking-[0.25em] text-brass-dark uppercase">Radicar cita</p>
          <h1 className="mb-8 font-display text-4xl">Agende su consulta</h1>

          <Stepper step={step} />
          <Progress value={((step + 1) / STEPS.length) * 100} className="mb-8" aria-label="Progreso" />

          <Card className="py-6">
            <CardHeader className="px-6">
              <CardTitle className="font-display text-xl">{current.title}</CardTitle>
              <CardDescription>{current.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 px-6">
              {step === 0 && (
                <>
                  <div className="space-y-3">
                    <Label>Área de práctica</Label>
                    <ServicePicker value={serviceId} onChange={setServiceId} />
                  </div>
                  <div className="space-y-3">
                    <Label>Modalidad</Label>
                    <ModalityPicker value={modality} onChange={setModality} />
                  </div>
                </>
              )}

              {step === 1 && (
                <DateTimePicker
                  date={date}
                  onDateChange={(d) => { setDate(d); setTime('') }}
                  time={time}
                  onTimeChange={setTime}
                />
              )}

              {step === 2 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label htmlFor="b-name">Nombre completo</Label>
                    <Input
                      id="b-name" className="h-10" autoComplete="name" value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={touched && name.trim().length < 2}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="b-email">Correo electrónico</Label>
                    <Input
                      id="b-email" className="h-10" type="email" autoComplete="email" value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={touched && !emailValid}
                    />
                    {touched && !emailValid && <p className="text-xs text-destructive">Ingrese un correo válido.</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="b-phone">Teléfono</Label>
                    <Input
                      id="b-phone" className="h-10" type="tel" autoComplete="tel" placeholder="+57 300 000 0000" value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      aria-invalid={touched && !phoneValid}
                    />
                    {touched && !phoneValid && <p className="text-xs text-destructive">Ingrese un teléfono válido.</p>}
                  </div>
                  <p className="text-xs text-muted-foreground sm:col-span-2">
                    Con estos datos crearemos su cuenta en el portal de cliente, donde podrá ver esta cita,
                    los documentos compartidos y el enlace de la videollamada.
                  </p>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <dl className="divide-y rounded-lg border px-4">
                    <SummaryRow label="Servicio">{service?.name}</SummaryRow>
                    <SummaryRow label="Modalidad">{modality === 'virtual' ? 'Videollamada' : 'Presencial'}</SummaryRow>
                    <SummaryRow label="Fecha">{formatDate(date, "EEEE d 'de' MMMM")} · {time}</SummaryRow>
                    <SummaryRow label="A nombre de">{name}</SummaryRow>
                    <SummaryRow label="Contacto">{email}</SummaryRow>
                  </dl>
                  <ErrorAlert title="Pago no iniciado">{error}</ErrorAlert>
                  <p className="flex items-start gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-olive" />
                    Será redirigido a Mercado Pago para completar el pago de forma segura.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="mt-6 flex items-center justify-between">
            <Button variant="outline" size="lg" onClick={back} className={cn(step === 0 && 'invisible')}>
              <ArrowLeft /> Atrás
            </Button>
            {step < 3 ? (
              <Button size="lg" onClick={next} disabled={step !== 2 && !stepValid[step]}>
                Continuar <ArrowRight />
              </Button>
            ) : (
              <Button size="lg" className="bg-brass text-ink hover:bg-brass/85" onClick={handlePay} disabled={loading}>
                {loading ? <Loader2 className="animate-spin" /> : <CreditCard />}
                {loading ? 'Redirigiendo…' : 'Pagar y confirmar'}
              </Button>
            )}
          </div>
        </div>

        {/* Resumen lateral */}
        <aside className="lg:pt-[7.5rem]">
          <Card className="sticky top-24 bg-ink py-6 text-paper ring-0">
            <CardHeader className="px-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-brass uppercase">Resumen</p>
              <CardTitle className="font-display text-lg text-paper">{service?.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 px-6 text-sm">
              <div className="flex justify-between"><span className="text-paper/50">Modalidad</span><span>{modality === 'virtual' ? 'Videollamada' : 'Presencial'}</span></div>
              <div className="flex justify-between"><span className="text-paper/50">Duración</span><span>{service?.duration}</span></div>
              <div className="flex justify-between"><span className="text-paper/50">Fecha</span><span>{date ? `${formatDate(date)}${time ? ` · ${time}` : ''}` : '—'}</span></div>
              <Separator className="bg-paper/10" />
              <div className="flex items-baseline justify-between">
                <span className="text-paper/50">Total</span>
                <span className="font-mono text-lg">{formatCOP(service?.price)}</span>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  )
}
