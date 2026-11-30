import { useEffect, useState } from 'react'
import { FolderOpen, Search } from 'lucide-react'
import { fetchDocuments } from '../../lib/api'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import PageHeader from '@/components/shared/PageHeader'
import EmptyState from '@/components/shared/EmptyState'
import ErrorAlert from '@/components/shared/ErrorAlert'
import DocumentRow from '@/components/shared/DocumentRow'

export default function AdminDocuments() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetchDocuments()
      .then(setDocuments)
      .catch(() => setError('No se pudo conectar con el servidor.'))
      .finally(() => setLoading(false))
  }, [])

  const q = query.trim().toLowerCase()
  const grouped = documents
    .filter((d) => !q || `${d.fileName} ${d.clientEmail}`.toLowerCase().includes(q))
    .reduce((acc, d) => {
      acc[d.clientEmail] = acc[d.clientEmail] || []
      acc[d.clientEmail].push(d)
      return acc
    }, {})
  const groups = Object.entries(grouped)

  return (
    <div>
      <PageHeader
        eyebrow="Expedientes"
        title="Documentos por caso"
        description="Archivos compartidos entre usted y cada cliente."
      />

      <ErrorAlert className="mb-6">{error}</ErrorAlert>

      <div className="relative mb-6 sm:w-72">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar archivo o cliente"
          className="h-9 bg-card pl-8"
          aria-label="Buscar documentos"
        />
      </div>

      {loading ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-44 rounded-xl" />
          <Skeleton className="h-44 rounded-xl" />
        </div>
      ) : groups.length === 0 ? (
        !error && (
          <Card>
            <EmptyState
              icon={FolderOpen}
              title={documents.length === 0 ? 'Aún no hay documentos' : 'Sin resultados'}
              description={documents.length === 0 ? 'Ningún cliente ha compartido documentos todavía.' : 'Pruebe con otro término de búsqueda.'}
            />
          </Card>
        )
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-2">
          {groups.map(([email, docs]) => (
            <Card key={email} className="pb-0">
              <CardHeader>
                <CardTitle className="truncate text-sm">{email}</CardTitle>
                <CardAction>
                  <Badge variant="secondary">{docs.length} archivo(s)</Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="border-t px-0">
                <ul className="divide-y">
                  {docs.map((d) => (
                    <DocumentRow key={d.id} document={d} meta={d.uploadedBy === email ? 'Del cliente' : 'Enviado por usted'} />
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
