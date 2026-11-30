import { useEffect, useMemo, useState } from 'react'
import { CalendarX2, ExternalLink, Mail, MapPin, MessageCircle, Search, Video } from 'lucide-react'
import { fetchAppointments } from '../../lib/api'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import PageHeader from '@/components/shared/PageHeader'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import ErrorAlert from '@/components/shared/ErrorAlert'
import TableSkeleton from '@/components/shared/TableSkeleton'
import { formatDate, initials } from '@/lib/format'

const FILTERS = [
  { value: 'todas', label: 'Todas' },
  { value: 'virtual', label: 'Virtual' },
  { value: 'presencial', label: 'Presencial' },
]

function IconLink({ href, label, children, external }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={label}
            render={<a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} />}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export default function Appointments() {
  const [filter, setFilter] = useState('todas')
  const [query, setQuery] = useState('')
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAppointments()
      .then(setAppointments)
      .catch(() => setError('No se pudo conectar con el servidor.'))
      .finally(() => setLoading(false))
  }, [])

  const counts = useMemo(() => ({
    todas: appointments.length,
    virtual: appointments.filter((a) => a.modality === 'virtual').length,
    presencial: appointments.filter((a) => a.modality === 'presencial').length,
  }), [appointments])

  const q = query.trim().toLowerCase()
  const filtered = appointments.filter(
    (a) =>
      (filter === 'todas' || a.modality === filter) &&
      (!q || `${a.client} ${a.service}`.toLowerCase().includes(q))
  )

  return (
    <div>
      <PageHeader eyebrow="Agenda" title="Citas" description="Consulte, filtre y contacte a los clientes con cita registrada." />

      <ErrorAlert className="mb-6">{error}</ErrorAlert>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            {FILTERS.map((f) => (
              <TabsTrigger key={f.value} value={f.value} className="px-3">
                {f.label}
                <span className="rounded-full bg-ink/5 px-1.5 text-[10px] tabular-nums">{counts[f.value]}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar cliente o servicio"
            className="h-9 bg-card pl-8"
            aria-label="Buscar citas"
          />
        </div>
      </div>

      <Card className="py-0">
        {loading ? (
          <TableSkeleton />
        ) : filtered.length === 0 ? (
          <EmptyState icon={CalendarX2} title="No hay citas para mostrar" description="Pruebe con otro filtro o término de búsqueda." />
        ) : (
          <Table>
            <TableHeader className="bg-secondary/60">
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-5">Cliente</TableHead>
                <TableHead>Servicio</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Modalidad</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Contactar</TableHead>
                <TableHead className="pr-5 text-right">Reunión</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="py-3 pl-5">
                    <div className="flex items-center gap-3">
                      <Avatar size="sm">
                        <AvatarFallback className="bg-secondary text-[10px]">{initials(a.client)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{a.client}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{a.service}</TableCell>
                  <TableCell className="font-mono text-xs">{formatDate(a.date)} · {a.time}</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1.5 text-muted-foreground capitalize">
                      {a.modality === 'virtual' ? <Video className="size-3.5" /> : <MapPin className="size-3.5" />}
                      {a.modality}
                    </span>
                  </TableCell>
                  <TableCell><StatusBadge status={a.status} /></TableCell>
                  <TableCell>
                    <div className="flex items-center text-muted-foreground">
                      {a.email && (
                        <IconLink href={`mailto:${a.email}`} label="Enviar correo"><Mail /></IconLink>
                      )}
                      {a.phone && (
                        <IconLink href={`https://wa.me/${a.phone.replace(/\D/g, '')}`} label="Escribir por WhatsApp" external>
                          <MessageCircle />
                        </IconLink>
                      )}
                      {!a.email && !a.phone && <span className="text-xs">—</span>}
                    </div>
                  </TableCell>
                  <TableCell className="pr-5 text-right">
                    {a.modality === 'virtual' && a.meetLink ? (
                      <Button size="sm" render={<a href={a.meetLink} target="_blank" rel="noreferrer" />}>
                        <Video /> Conectarme <ExternalLink />
                      </Button>
                    ) : a.modality === 'virtual' ? (
                      <span className="text-xs text-muted-foreground">Sin pagar aún</span>
                    ) : (
                      <span className="text-xs text-muted-foreground">En oficina</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  )
}
