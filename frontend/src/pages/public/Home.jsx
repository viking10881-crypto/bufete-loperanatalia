import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CreditCard,
  FileLock2,
  ScrollText,
  Video,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { services } from '../../data/mockData'
import { formatCOP } from '@/lib/format'
import { SERVICE_ICONS } from '../../data/serviceIcons'

const STEPS = [
  { icon: CalendarCheck, title: 'Elija fecha y área', text: 'Seleccione el tipo de consulta, modalidad y horario disponible.' },
  { icon: CreditCard, title: 'Pague en línea', text: 'Pago seguro con Mercado Pago: tarjeta, PSE o Nequi.' },
  { icon: Video, title: 'Reciba su asesoría', text: 'En la oficina o por Google Meet, con el enlace en su portal.' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-6 font-display text-[22rem] leading-none text-paper/[0.04] select-none"
        >
          §
        </span>

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <div>
            <Badge className="mb-6 h-6 border-brass/40 bg-brass/10 px-3 font-mono text-[11px] tracking-[0.2em] text-brass uppercase">
              <span className="size-1.5 animate-pulse rounded-full bg-brass" /> Agenda abierta
            </Badge>
            <h1 className="mb-6 font-display text-4xl leading-[1.12] text-balance md:text-5xl">
              Su caso, tratado con la seriedad que merece un expediente bien llevado.
            </h1>
            <p className="mb-10 max-w-md text-base leading-relaxed text-paper/70">
              Asesoría en derecho civil, familiar y laboral. Agende su cita presencial
              o virtual y reciba orientación clara desde el primer minuto.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="h-11 bg-brass px-6 text-ink hover:bg-brass/85" render={<Link to="/agendar" />}>
                Agendar consulta <ArrowRight />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 border-paper/25 bg-transparent px-6 text-paper hover:bg-paper/10 hover:text-paper"
                render={<Link to="/servicios" />}
              >
                Ver servicios
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-paper/55">
              <span className="flex items-center gap-1.5"><BadgeCheck className="size-4 text-brass" /> +10 años de ejercicio</span>
              <span className="flex items-center gap-1.5"><FileLock2 className="size-4 text-brass" /> Documentos privados</span>
              <span className="flex items-center gap-1.5"><Video className="size-4 text-brass" /> Atención virtual</span>
            </div>
          </div>

          {/* "Expediente" de la consulta inicial */}
          <Card className="rotate-1 border-l-4 border-brass bg-paper py-6 text-ink shadow-2xl ring-0 transition-transform duration-300 hover:rotate-0">
            <CardHeader className="px-7">
              <p className="font-mono text-xs text-muted-foreground">RADICADO · EXP-000</p>
              <CardTitle className="font-display text-xl">Consulta inicial</CardTitle>
            </CardHeader>
            <CardContent className="px-7">
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between border-b pb-3">
                  <dt className="text-muted-foreground">Modalidad</dt>
                  <dd>Presencial o virtual</dd>
                </div>
                <div className="flex justify-between border-b pb-3">
                  <dt className="text-muted-foreground">Duración</dt>
                  <dd>30 – 45 min</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Estado</dt>
                  <dd>
                    <Badge className="bg-olive-bg text-olive">
                      <span className="size-1.5 rounded-full bg-olive" /> Disponible
                    </Badge>
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Servicios */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.25em] text-brass-dark uppercase">Áreas de práctica</p>
            <h2 className="font-display text-3xl">Cómo puedo ayudarle</h2>
          </div>
          <Button variant="link" className="px-0 text-muted-foreground" render={<Link to="/servicios" />}>
            Ver todos los servicios <ArrowRight />
          </Button>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s) => {
            const Icon = SERVICE_ICONS[s.id] || ScrollText
            return (
              <Card key={s.id} className="group transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-brass/60">
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-md bg-brass/15 text-brass-dark">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{s.radicado}</span>
                  </div>
                  <CardTitle className="font-display text-lg">{s.name}</CardTitle>
                  <CardDescription>{s.summary}</CardDescription>
                </CardHeader>
                <CardFooter className="justify-between border-t bg-transparent py-4">
                  <span className="font-mono text-sm">{formatCOP(s.price)} · {s.duration}</span>
                  <Button size="sm" variant="ghost" render={<Link to={`/agendar?servicio=${s.id}`} />}>
                    Agendar <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="border-y bg-background">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="mb-3 font-mono text-xs tracking-[0.25em] text-brass-dark uppercase">Proceso</p>
          <h2 className="mb-10 font-display text-3xl">Su cita en tres pasos</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="relative rounded-xl border bg-card p-6">
                <span className="absolute top-5 right-6 font-display text-4xl text-ink/10">{i + 1}</span>
                <span className="mb-4 flex size-10 items-center justify-center rounded-full bg-ink text-paper">
                  <Icon className="size-5" />
                </span>
                <p className="mb-1 font-medium">{title}</p>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre mí */}
      <section id="sobre-mi" className="scroll-mt-20 bg-paper-dim">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 py-20 md:grid-cols-[1fr_1.2fr]">
          <Card className="py-8">
            <CardContent className="px-8">
              <p className="mb-6 font-mono text-xs text-muted-foreground">FIRMA</p>
              <p className="mb-6 font-display text-2xl">Natalia López</p>
              <dl className="space-y-3 text-sm">
                <div className="border-b pb-3">
                  <dt className="mb-1 text-xs text-muted-foreground">Tarjeta profesional</dt>
                  <dd className="font-mono">123.456 C.S.J.</dd>
                </div>
                <div>
                  <dt className="mb-2 text-xs text-muted-foreground">Áreas de práctica</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {['Civil', 'Familia', 'Laboral'].map((a) => (
                      <Badge key={a} variant="outline">{a}</Badge>
                    ))}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.25em] text-brass-dark uppercase">Sobre mí</p>
            <h2 className="mb-4 font-display text-3xl">Diez años acompañando casos, no expedientes</h2>
            <p className="leading-relaxed text-ink/70">
              Con más de diez años de ejercicio, acompaño a personas y familias en
              momentos donde la claridad legal marca la diferencia. Mi trabajo combina
              rigor técnico con una comunicación honesta: usted entiende cada paso de
              su proceso, sin tecnicismos innecesarios.
            </p>
            <Separator className="my-8" />
            <div className="grid grid-cols-3 gap-4">
              {[['10+', 'años de ejercicio'], ['3', 'áreas de práctica'], ['2', 'modalidades de atención']].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-3xl text-brass-dark">{n}</p>
                  <p className="text-xs text-muted-foreground">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl">¿Listo para revisar su caso?</h2>
            <p className="text-sm text-paper/60">Agende hoy y reciba la confirmación al instante.</p>
          </div>
          <Button size="lg" className="h-11 bg-brass px-6 text-ink hover:bg-brass/85" render={<Link to="/agendar" />}>
            Agendar consulta <ArrowRight />
          </Button>
        </div>
      </section>
    </div>
  )
}
