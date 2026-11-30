import { ReceiptText, Wallet } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import PageHeader from '@/components/shared/PageHeader'
import StatCard from '@/components/shared/StatCard'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import { clientPayments } from '../../data/clientMockData'
import { formatCOP, formatDate } from '@/lib/format'

export default function ClientPayments() {
  const total = clientPayments.filter((p) => p.status === 'aprobado').reduce((s, p) => s + p.amount, 0)

  return (
    <div>
      <PageHeader eyebrow="Facturación" title="Pagos" description="Historial de pagos de sus consultas." />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <StatCard label="Total pagado" value={formatCOP(total)} icon={Wallet} />
        <StatCard label="Transacciones" value={clientPayments.length} icon={ReceiptText} />
      </div>

      <Card className="py-0">
        {clientPayments.length === 0 ? (
          <EmptyState icon={ReceiptText} title="Aún no tiene pagos registrados" />
        ) : (
          <Table>
            <TableHeader className="bg-secondary/60">
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-5">Servicio</TableHead>
                <TableHead>Referencia</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Método</TableHead>
                <TableHead className="text-right">Monto</TableHead>
                <TableHead className="pr-5">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clientPayments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="py-3 pl-5 font-medium">{p.service}</TableCell>
                  <TableCell className="font-mono text-xs">{p.id}</TableCell>
                  <TableCell className="font-mono text-xs">{formatDate(p.date)}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{p.method}</TableCell>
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
