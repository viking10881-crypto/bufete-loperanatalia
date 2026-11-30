import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { services } from '../../data/mockData'
import { serviceIcon } from '../../data/serviceIcons'
import { formatCOP } from '@/lib/format'

export default function Services() {
  return (
    <div>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="mb-3 font-mono text-xs tracking-[0.25em] text-brass uppercase">Áreas de práctica</p>
          <h1 className="mb-3 font-display text-4xl">Servicios</h1>
          <p className="max-w-xl text-paper/65">
            Cada consulta incluye revisión de su situación, orientación sobre los pasos a seguir
            y un resumen por escrito en su portal de cliente.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-2">
        {services.map((s) => {
          const Icon = serviceIcon(s.id)
          return (
            <Card key={s.id} className="group py-6 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-brass/60">
              <CardHeader className="px-7">
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-md bg-brass/15 text-brass-dark">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{s.radicado}</span>
                </div>
                <CardTitle className="font-display text-2xl">{s.name}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">{s.summary}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 px-7">
                <Badge variant="outline"><Clock /> {s.duration}</Badge>
                <Badge variant="outline"><Video /> Virtual</Badge>
                <Badge variant="outline"><MapPin /> Presencial</Badge>
              </CardContent>
              <CardFooter className="mt-auto justify-between border-t bg-transparent px-7 pt-5 pb-0">
                <div>
                  <p className="font-mono text-base">{formatCOP(s.price)}</p>
                  <p className="text-xs text-muted-foreground">Pago único por consulta</p>
                </div>
                <Button render={<Link to={`/agendar?servicio=${s.id}`} />}>
                  Agendar <ArrowRight />
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
