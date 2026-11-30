import { useEffect, useState } from 'react'
import { CircleDollarSign, Clock, ReceiptText, Wallet } from 'lucide-react'
import { fetchPayments } from '../../lib/api'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import PageHeader from '@/components/shared/PageHeader'
import StatCard from '@/components/shared/StatCard'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import ErrorAlert from '@/components/shared/ErrorAlert'
import TableSkeleton from '@/components/shared/TableSkeleton'
import { formatCOP, formatDate } from '@/lib/format'

export default function Payments() {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('todos')

  useEffect(() => {
    fetchPayments()
      .then(setPayments)
      .catch(() => setError('No se pudo conectar con el servidor.'))
      .finally(() => setLoading(false))
  }, [])

  const approved = payments.filter((p) => p.status === 'aprobado')
  const pending = payments.filter((p) => p.status !== 'aprobado')
  const total = approved.reduce((s, p) => s + p.amount, 0)
  const pendingTotal = pending.reduce((s, p) => s + p.amount, 0)
  const rows = filter === 'aprobado' ? approved : filter === 'pendiente' ? pending : payments

  return (
    <div>
      <PageHeader eyebrow="Mercado Pago" title="Pagos" description="Movimientos recibidos por las consultas agendadas." />

      <ErrorAlert className="mb-6">{error}</ErrorAlert>

      {!error && (
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <StatCard loading={loading} label="Total aprobado" value={formatCOP(total)} icon={Wallet} />
          <StatCard loading={loading} label="Por confirmar" value={formatCOP(pendingTotal)} icon={Clock} />
          <StatCard loading={loading} label="Transacciones" value={payments.length} icon={CircleDollarSign} />
        </div>
      )}

      <Tabs value={filter} onValueChange={setFilter} className="mb-4">
        <TabsList>
          <TabsTrigger value="todos" className="px-3">Todos</TabsTrigger>
          <TabsTrigger value="aprobado" className="px-3">Aprobados</TabsTrigger>
          <TabsTrigger value="pendiente" className="px-3">Pendientes</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card className="py-0">
        {loading ? (
          <TableSkeleton />
        ) : rows.length === 0 ? (
          <EmptyState icon={ReceiptText} title="No hay pagos para mostrar" description="Los pagos aparecerán aquí cuando los clientes reserven." />
        ) : (
          <Table>
            <TableHeader className="bg-secondary/60">
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-5">ID</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Servicio</TableHead>
                <TableHead>Método</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead className="text-right">Monto</TableHead>
                <TableHead className="pr-5">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="py-3 pl-5 font-mono text-xs">{p.id}</TableCell>
                  <TableCell className="font-medium">{p.client}</TableCell>
                  <TableCell className="text-muted-foreground">{p.service}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{p.method}</TableCell>
                  <TableCell className="font-mono text-xs">{formatDate(p.date)}</TableCell>
                  <TableCell className="text-right font-mono text-xs">{formatCOP(p.amount)}</TableCell>
                  <TableCell className="pr-5"><StatusBadge status={p.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  )
}
