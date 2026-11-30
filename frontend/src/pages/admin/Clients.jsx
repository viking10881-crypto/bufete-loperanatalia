import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { ChevronRight, FolderOpen, Loader2, Mail, Phone, Search, Send, UsersRound } from 'lucide-react'
import { fetchClients, fetchDocuments, uploadDocument } from '../../lib/api'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import PageHeader from '@/components/shared/PageHeader'
import EmptyState from '@/components/shared/EmptyState'
import ErrorAlert from '@/components/shared/ErrorAlert'
import TableSkeleton from '@/components/shared/TableSkeleton'
import DocumentRow from '@/components/shared/DocumentRow'
import { formatCOP, initials } from '@/lib/format'

function ClientSheet({ client, open, onOpenChange }) {
  const [documents, setDocuments] = useState([])
  const [loadingDocs, setLoadingDocs] = useState(false)
  const [sending, setSending] = useState(false)
  const [docError, setDocError] = useState('')
  const fileInput = useRef(null)

  function loadDocs(email) {
    setLoadingDocs(true)
    setDocError('')
    fetchDocuments(email)
      .then(setDocuments)
      .catch(() => setDocError('No se pudieron cargar los documentos.'))
      .finally(() => setLoadingDocs(false))
  }

  useEffect(() => {
    if (client) {
      setDocuments([])
      loadDocs(client.email)
    }
  }, [client])

  async function handleSendForm(e) {
    const file = e.target.files[0]
    if (!file || !client) return
    setSending(true)
    setDocError('')
    try {
      await uploadDocument({ file, clientEmail: client.email, uploadedBy: 'Natalia López' })
      toast.success('Formulario enviado', { description: `${file.name} quedó compartido con ${client.name}.` })
      loadDocs(client.email)
    } catch {
      setDocError('No se pudo enviar el formulario.')
    } finally {
      setSending(false)
      e.target.value = ''
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 sm:max-w-md">
        {client && (
          <>
            <SheetHeader className="border-b p-6">
              <div className="flex items-center gap-3">
                <Avatar size="lg">
                  <AvatarFallback className="bg-ink text-sm text-paper">{initials(client.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <SheetTitle className="font-display text-xl">{client.name}</SheetTitle>
                  <SheetDescription>{client.appointments} cita(s) · {client.totalPaid > 0 ? formatCOP(client.totalPaid) : 'Sin pagos'}</SheetDescription>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" render={<a href={`mailto:${client.email}`} />}>
                  <Mail /> {client.email}
                </Button>
                {client.phone && (
                  <Button variant="outline" size="sm" render={<a href={`tel:${client.phone.replace(/\s/g, '')}`} />}>
                    <Phone /> {client.phone}
                  </Button>
                )}
              </div>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-sm font-medium">Documentos del caso</p>
                <input ref={fileInput} type="file" onChange={handleSendForm} disabled={sending} className="hidden" />
                <Button size="sm" onClick={() => fileInput.current?.click()} disabled={sending}>
                  {sending ? <Loader2 className="animate-spin" /> : <Send />}
                  {sending ? 'Enviando…' : 'Enviar formulario'}
                </Button>
              </div>

              <ErrorAlert className="mb-3">{docError}</ErrorAlert>

              <div className="rounded-lg border">
                {loadingDocs ? (
                  <div className="space-y-3 p-4">
                    <Skeleton className="h-9" />
                    <Skeleton className="h-9" />
                  </div>
                ) : documents.length === 0 ? (
                  <EmptyState icon={FolderOpen} title="Sin documentos" description="Este cliente aún no tiene documentos." className="py-8" />
                ) : (
                  <ul className="divide-y">
                    {documents.map((d) => (
                      <DocumentRow
                        key={d.id}
                        document={d}
                        meta={d.uploadedBy === client.email ? 'Subido por el cliente' : 'Enviado por la abogada'}
                      />
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

export default function Clients() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  function openClient(c) {
    setSelected(c)
    setSheetOpen(true)
  }

  useEffect(() => {
    fetchClients()
      .then(setClients)
      .catch(() => setError('No se pudo conectar con el servidor.'))
      .finally(() => setLoading(false))
  }, [])

  const q = query.trim().toLowerCase()
  const filtered = clients.filter((c) => !q || `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(q))

  return (
    <div>
      <PageHeader
        eyebrow="Contactos"
        title="Clientes"
        description="Seleccione un cliente para ver sus documentos o enviarle un formulario."
      />

      <ErrorAlert className="mb-6">{error}</ErrorAlert>

      <div className="relative mb-4 sm:w-72">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nombre, correo o teléfono"
          className="h-9 bg-card pl-8"
          aria-label="Buscar clientes"
        />
      </div>

      <Card className="py-0">
        {loading ? (
          <TableSkeleton />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={UsersRound}
            title={clients.length === 0 ? 'Aún no hay clientes registrados' : 'Sin resultados'}
            description={clients.length === 0 ? 'Los clientes aparecerán al agendar su primera cita.' : 'Pruebe con otro término de búsqueda.'}
          />
        ) : (
          <Table>
            <TableHeader className="bg-secondary/60">
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-5">Nombre</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Citas</TableHead>
                <TableHead>Total pagado</TableHead>
                <TableHead className="w-10 pr-5" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow
                  key={c.id}
                  className="cursor-pointer"
                  onClick={() => openClient(c)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openClient(c) } }}
                  tabIndex={0}
                  aria-label={`Ver detalle de ${c.name}`}
                >
                  <TableCell className="py-3 pl-5">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-secondary text-xs">{initials(c.name)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{c.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    <p>{c.email}</p>
                    <p className="text-xs">{c.phone}</p>
                  </TableCell>
                  <TableCell className="tabular-nums">{c.appointments}</TableCell>
                  <TableCell className="font-mono text-xs">{c.totalPaid > 0 ? formatCOP(c.totalPaid) : '—'}</TableCell>
                  <TableCell className="pr-5 text-muted-foreground"><ChevronRight className="size-4" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>

      <ClientSheet client={selected} open={sheetOpen} onOpenChange={setSheetOpen} />
    </div>
  )
}
