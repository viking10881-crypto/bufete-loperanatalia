import { useEffect, useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, LabelList, Pie, PieChart, Sector, XAxis, YAxis } from 'recharts'
import { BarChart3, CalendarDays, ChartColumn, CircleDollarSign, Clock, FilterX, Table2, Wallet } from 'lucide-react'
import { fetchAppointments, fetchPayments } from '../../lib/api'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ChartContainer, ChartTooltip } from '@/components/ui/chart'
import PageHeader from '@/components/shared/PageHeader'
import StatCard from '@/components/shared/StatCard'
import EmptyState from '@/components/shared/EmptyState'
import ErrorAlert from '@/components/shared/ErrorAlert'
import { services } from '../../data/mockData'
import { formatCOP, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

// Colores fijos por entidad (nunca por posición), así un filtro no los repinta.
const MODALITY = {
  virtual: { label: 'Virtual', color: 'var(--chart-1)' },
  presencial: { label: 'Presencial', color: 'var(--chart-2)' },
}
const STATUS = {
  pagado: { label: 'Pagadas', color: 'var(--chart-1)' },
  pendiente: { label: 'Pendientes', color: 'var(--chart-2)' },
  completada: { label: 'Completadas', color: 'var(--chart-3)' },
}

const compact = (v) => (v >= 1000 ? `$${Math.round(v / 1000).toLocaleString('es-CO')}k` : `$${v}`)
const monthLabel = (m) => formatDate(`${m}-01`, 'MMM yyyy')

/** Tooltip con el valor como protagonista y la serie marcada con un trazo corto. */
function Readout({ active, payload, label, format = (v) => v, labelFormat = (l) => l }) {
  if (!active || !payload?.length) return null
  const rows = payload.filter((p) => p.value != null)
  const title = labelFormat(label ?? rows[0]?.payload?.name)
  return (
    <div className="min-w-36 rounded-lg border bg-background px-3 py-2 text-xs shadow-lg">
      {title && <p className="mb-1.5 text-muted-foreground">{title}</p>}
      <div className="grid gap-1">
        {rows.map((p) => (
          <div key={p.dataKey ?? p.name} className="flex items-center gap-2">
            <span className="h-0.5 w-3 rounded-full" style={{ background: p.payload?.fill ?? p.color }} />
            <span className="font-mono text-sm font-semibold tabular-nums text-foreground">{format(p.value)}</span>
            {rows.length > 1 && <span className="text-muted-foreground">{p.name}</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

function DataTable({ columns, rows }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {columns.map((c, i) => (
            <TableHead key={c.key} className={cn(i > 0 && 'text-right')}>{c.label}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.name}>
            {columns.map((c, i) => (
              <TableCell key={c.key} className={cn(i > 0 && 'text-right font-mono text-xs')}>
                {c.format ? c.format(r[c.key]) : r[c.key]}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** Donut con el sector activo resaltado y su valor en el centro (hace las veces de tooltip). */
function Donut({ data, total, centerLabel, onSelect, selected }) {
  const [hover, setHover] = useState(null)
  const shown = hover != null ? data[hover] : null
  const visible = data.filter((d) => d.value > 0)

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
      <ChartContainer config={{}} className="aspect-square h-52">
        <PieChart>
          <Pie
            data={visible}
            dataKey="value"
            nameKey="name"
            innerRadius={58}
            outerRadius={82}
            paddingAngle={visible.length > 1 ? 2 : 0}
            stroke="var(--card)"
            strokeWidth={visible.length > 1 ? 2 : 0}
            animationDuration={500}
            onMouseEnter={(entry) => setHover(data.findIndex((d) => d.key === (entry.key ?? entry.payload?.key)))}
            onMouseLeave={() => setHover(null)}
            onClick={(entry) => onSelect?.(entry.key ?? entry.payload?.key)}
            activeShape={(props) => <Sector {...props} outerRadius={props.outerRadius + 6} />}
            className={cn(onSelect && 'cursor-pointer')}
          >
            {visible.map((d) => (
              <Cell
                key={d.key}
                fill={d.fill}
                fillOpacity={selected && selected !== d.key ? 0.3 : 1}
              />
            ))}
          </Pie>
          <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle" className="pointer-events-none fill-foreground font-display text-2xl">
            {shown ? shown.value : total}
          </text>
          <text x="50%" y="59%" textAnchor="middle" dominantBaseline="middle" className="pointer-events-none fill-muted-foreground text-xs">
            {shown ? shown.name : centerLabel}
          </text>
        </PieChart>
      </ChartContainer>

      {/* Leyenda con valores: la identidad nunca depende solo del color. */}
      <ul className="grid gap-2 text-sm">
        {data.map((d, i) => (
          <li key={d.key}>
            <button
              type="button"
              disabled={!onSelect}
              onClick={() => onSelect?.(d.key)}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className={cn(
                'flex w-full items-center gap-2.5 rounded-md px-2 py-1 text-left transition-colors',
                onSelect && 'hover:bg-secondary',
                selected && selected !== d.key && 'opacity-45'
              )}
            >
              <span className="size-2.5 rounded-sm" style={{ background: d.fill }} />
              <span className="flex-1">{d.name}</span>
              <span className="font-mono font-semibold tabular-nums">{d.value}</span>
              <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">
                {total ? Math.round((d.value / total) * 100) : 0}%
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Reports() {
  const [appointments, setAppointments] = useState(null)
  const [payments, setPayments] = useState(null)
  const [error, setError] = useState('')
  const [view, setView] = useState('graficas')
  const [service, setService] = useState('todos')
  const [modality, setModality] = useState('todas')
  const [metric, setMetric] = useState('ingresos')

  useEffect(() => {
    Promise.all([fetchAppointments(), fetchPayments()])
      .then(([a, p]) => {
        setAppointments(a)
        setPayments(p)
      })
      .catch(() => setError('No se pudo conectar con el servidor.'))
  }, [])

  const data = useMemo(() => {
    if (!appointments || !payments) return null

    // Los pagos no guardan la modalidad: la tomamos de la cita del mismo cliente y servicio.
    const modalityOf = (p) => appointments.find((a) => a.client === p.client && a.service === p.service)?.modality
    const matchService = (x) => service === 'todos' || x.service === service
    const matchModality = (m) => modality === 'todas' || m === modality

    const appts = appointments.filter((a) => matchService(a) && matchModality(a.modality))
    const approved = payments.filter((p) => p.status === 'aprobado' && matchService(p) && matchModality(modalityOf(p)))
    // Para el gráfico por servicio solo aplicamos la modalidad, así se ven todos los servicios para comparar.
    const approvedAllServices = payments.filter((p) => p.status === 'aprobado' && matchModality(modalityOf(p)))

    const revenue = approved.reduce((s, p) => s + p.amount, 0)

    const months = [...new Set([...appts.map((a) => a.date.slice(0, 7)), ...approved.map((p) => p.date.slice(0, 7))])].sort()
    const byMonth = months.map((m) => ({
      name: m,
      ingresos: approved.filter((p) => p.date.startsWith(m)).reduce((s, p) => s + p.amount, 0),
      pagado: appts.filter((a) => a.date.startsWith(m) && a.status === 'pagado').length,
      pendiente: appts.filter((a) => a.date.startsWith(m) && a.status === 'pendiente').length,
      completada: appts.filter((a) => a.date.startsWith(m) && a.status === 'completada').length,
    }))

    const byService = services
      .map((s) => ({
        name: s.name,
        value: approvedAllServices.filter((p) => p.service === s.name).reduce((sum, p) => sum + p.amount, 0),
      }))
      .sort((a, b) => b.value - a.value)

    const appsForModality = appointments.filter((a) => matchService(a))
    const byModality = Object.entries(MODALITY).map(([key, m]) => ({
      key,
      name: m.label,
      fill: m.color,
      value: appsForModality.filter((a) => a.modality === key).length,
    }))

    const byStatus = Object.entries(STATUS)
      .map(([key, s]) => ({ key, name: s.label, fill: s.color, value: appts.filter((a) => a.status === key).length }))
      .filter((d) => d.value > 0 || d.key !== 'completada')

    return {
      revenue,
      apptCount: appts.length,
      pending: appts.filter((a) => a.status === 'pendiente').length,
      avgTicket: approved.length ? Math.round(revenue / approved.length) : 0,
      byMonth,
      byService,
      byModality,
      modalityTotal: appsForModality.length,
      byStatus,
    }
  }, [appointments, payments, service, modality])

  const filtered = service !== 'todos' || modality !== 'todas'
  const toggleService = (name) => setService((s) => (s === name ? 'todos' : name))
  const toggleModality = (key) => setModality((m) => (m === key ? 'todas' : key))

  const header = (
    <PageHeader
      eyebrow="Análisis"
      title="Reportes"
      description="Haga clic en una barra o en un sector para filtrar todo el reporte."
      actions={
        <ToggleGroup value={[view]} onValueChange={(v) => v[0] && setView(v[0])} variant="outline" spacing={0} aria-label="Vista">
          <ToggleGroupItem value="graficas" className="px-3 data-pressed:bg-ink data-pressed:text-paper">
            <ChartColumn /> Gráficas
          </ToggleGroupItem>
          <ToggleGroupItem value="tabla" className="px-3 data-pressed:bg-ink data-pressed:text-paper">
            <Table2 /> Tabla
          </ToggleGroupItem>
        </ToggleGroup>
      }
    />
  )

  if (error) {
    return (
      <div>
        {header}
        <ErrorAlert>{error}</ErrorAlert>
      </div>
    )
  }

  if (!data) {
    return (
      <div>
        {header}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
        <Skeleton className="mb-6 h-80 rounded-xl" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-72 rounded-xl" />
          <Skeleton className="h-72 rounded-xl" />
        </div>
      </div>
    )
  }

  const asTable = view === 'tabla'
  const monthSeries = metric === 'ingresos'
    ? [{ key: 'ingresos', label: 'Ingresos', color: 'var(--chart-2)' }]
    : Object.entries(STATUS).map(([key, s]) => ({ key, label: s.label, color: s.color }))

  return (
    <div>
      {header}

      {/* Filtros: una sola fila, afectan a todo lo que está debajo. */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Select value={service} onValueChange={(v) => setService(v ?? 'todos')}>
          <SelectTrigger className="h-9 min-w-56 bg-card" aria-label="Servicio">
            <SelectValue>{(v) => (v === 'todos' ? 'Todos los servicios' : v)}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos los servicios</SelectItem>
            {services.map((s) => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Tabs value={modality} onValueChange={setModality}>
          <TabsList>
            <TabsTrigger value="todas" className="px-3">Todas</TabsTrigger>
            <TabsTrigger value="virtual" className="px-3">Virtual</TabsTrigger>
            <TabsTrigger value="presencial" className="px-3">Presencial</TabsTrigger>
          </TabsList>
        </Tabs>
        {filtered && (
          <Button variant="ghost" size="sm" onClick={() => { setService('todos'); setModality('todas') }}>
            <FilterX /> Limpiar filtros
          </Button>
        )}
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Ingresos aprobados" value={formatCOP(data.revenue)} icon={Wallet} />
        <StatCard label="Citas" value={data.apptCount} icon={CalendarDays} />
        <StatCard label="Pendientes de pago" value={data.pending} icon={Clock} />
        <StatCard label="Ticket promedio" value={formatCOP(data.avgTicket)} icon={CircleDollarSign} />
      </div>

      {/* Evolución mensual */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Evolución mensual</CardTitle>
          <CardDescription>
            {metric === 'ingresos' ? 'Pagos aprobados por mes.' : 'Citas agendadas por mes según su estado.'}
          </CardDescription>
          <CardAction>
            <Tabs value={metric} onValueChange={setMetric}>
              <TabsList>
                <TabsTrigger value="ingresos" className="px-3">Ingresos</TabsTrigger>
                <TabsTrigger value="citas" className="px-3">Citas</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardAction>
        </CardHeader>
        <CardContent>
          {data.byMonth.length === 0 ? (
            <EmptyState icon={BarChart3} title="Sin datos para estos filtros" className="py-10" />
          ) : asTable ? (
            <DataTable
              columns={[
                { key: 'name', label: 'Mes', format: monthLabel },
                ...monthSeries.map((s) => ({ key: s.key, label: s.label, format: metric === 'ingresos' ? formatCOP : undefined })),
              ]}
              rows={data.byMonth}
            />
          ) : (
            <>
              {metric === 'citas' && (
                <div className="mb-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  {monthSeries.map((s) => (
                    <span key={s.key} className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-sm" style={{ background: s.color }} /> {s.label}
                    </span>
                  ))}
                </div>
              )}
              <ChartContainer config={{}} className="aspect-auto h-72 w-full">
                <BarChart data={data.byMonth} margin={{ top: 20, left: 4, right: 4 }} barCategoryGap="30%">
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="name" tickFormatter={monthLabel} tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    width={metric === 'ingresos' ? 52 : 28}
                    allowDecimals={false}
                    tickFormatter={metric === 'ingresos' ? compact : undefined}
                  />
                  <ChartTooltip
                    cursor={{ fill: 'var(--muted)', opacity: 0.6 }}
                    content={<Readout labelFormat={monthLabel} format={metric === 'ingresos' ? formatCOP : (v) => v} />}
                  />
                  {monthSeries.map((s, i) => (
                    <Bar
                      key={s.key}
                      dataKey={s.key}
                      name={s.label}
                      stackId={metric === 'citas' ? 'citas' : undefined}
                      fill={s.color}
                      stroke="var(--card)"
                      strokeWidth={metric === 'citas' ? 2 : 0}
                      radius={metric === 'ingresos' || i === monthSeries.length - 1 ? [4, 4, 0, 0] : 0}
                      maxBarSize={72}
                      activeBar={{ fillOpacity: 0.8 }}
                      animationDuration={500}
                    >
                      {metric === 'ingresos' && (
                        <LabelList dataKey="ingresos" position="top" formatter={compact} className="fill-foreground text-xs" />
                      )}
                    </Bar>
                  ))}
                </BarChart>
              </ChartContainer>
            </>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Ingresos por servicio: clic para filtrar */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Ingresos por servicio</CardTitle>
            <CardDescription>Haga clic en un servicio para enfocar el reporte en él.</CardDescription>
            {service !== 'todos' && (
              <CardAction>
                <Badge variant="secondary" className="cursor-pointer" onClick={() => setService('todos')}>
                  {service} ✕
                </Badge>
              </CardAction>
            )}
          </CardHeader>
          <CardContent>
            {asTable ? (
              <DataTable
                columns={[{ key: 'name', label: 'Servicio' }, { key: 'value', label: 'Ingresos', format: formatCOP }]}
                rows={data.byService}
              />
            ) : (
              <ChartContainer config={{}} className="aspect-auto h-56 w-full">
                <BarChart data={data.byService} layout="vertical" margin={{ left: 8, right: 64 }} barCategoryGap="22%">
                  <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={170} tickLine={false} axisLine={false} />
                  <ChartTooltip cursor={{ fill: 'var(--muted)', opacity: 0.6 }} content={<Readout format={formatCOP} />} />
                  <Bar
                    dataKey="value"
                    name="Ingresos"
                    radius={[0, 4, 4, 0]}
                    className="cursor-pointer"
                    onClick={(entry) => toggleService(entry.name ?? entry.payload?.name)}
                    animationDuration={500}
                  >
                    {data.byService.map((d) => (
                      <Cell
                        key={d.name}
                        fill="var(--chart-3)"
                        fillOpacity={service !== 'todos' && service !== d.name ? 0.25 : 1}
                      />
                    ))}
                    <LabelList dataKey="value" position="right" formatter={compact} className="fill-foreground text-xs" />
                  </Bar>
                </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Citas por modalidad</CardTitle>
            <CardDescription>Clic en un sector para filtrar.</CardDescription>
          </CardHeader>
          <CardContent>
            {data.modalityTotal === 0 ? (
              <EmptyState icon={BarChart3} title="Sin citas para estos filtros" className="py-10" />
            ) : asTable ? (
              <DataTable columns={[{ key: 'name', label: 'Modalidad' }, { key: 'value', label: 'Citas' }]} rows={data.byModality} />
            ) : (
              <Donut
                data={data.byModality}
                total={data.modalityTotal}
                centerLabel="citas"
                onSelect={toggleModality}
                selected={modality !== 'todas' ? modality : null}
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Citas por estado</CardTitle>
            <CardDescription>Situación de pago de las citas filtradas.</CardDescription>
          </CardHeader>
          <CardContent>
            {data.apptCount === 0 ? (
              <EmptyState icon={BarChart3} title="Sin citas para estos filtros" className="py-10" />
            ) : asTable ? (
              <DataTable columns={[{ key: 'name', label: 'Estado' }, { key: 'value', label: 'Citas' }]} rows={data.byStatus} />
            ) : (
              <Donut data={data.byStatus} total={data.apptCount} centerLabel="citas" />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
