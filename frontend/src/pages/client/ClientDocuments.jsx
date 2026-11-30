import { useCallback, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { FolderOpen, Loader2, Scale, Upload, UserRound } from 'lucide-react'
import { fetchDocuments, uploadDocument } from '../../lib/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import PageHeader from '@/components/shared/PageHeader'
import EmptyState from '@/components/shared/EmptyState'
import ErrorAlert from '@/components/shared/ErrorAlert'
import DocumentRow from '@/components/shared/DocumentRow'

function DocumentSection({ icon: Icon, iconClass, title, description, items, emptyMessage }) {
  return (
    <Card className="pb-0">
      <CardHeader>
        <div className="flex items-center gap-3">
          <span className={`flex size-9 items-center justify-center rounded-full ${iconClass}`}>
            <Icon className="size-4" />
          </span>
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="border-t px-0">
        {items.length === 0 ? (
          <EmptyState icon={FolderOpen} title={emptyMessage} className="py-8" />
        ) : (
          <ul className="divide-y">
            {items.map((d) => <DocumentRow key={d.id} document={d} />)}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

export default function ClientDocuments() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const fileInput = useRef(null)
  const email = localStorage.getItem('client_email') || ''

  const load = useCallback(() => {
    setLoading(true)
    fetchDocuments(email)
      .then(setDocuments)
      .catch(() => setError('No se pudo conectar con el servidor.'))
      .finally(() => setLoading(false))
  }, [email])

  useEffect(() => { load() }, [load])

  async function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      await uploadDocument({ file, clientEmail: email, uploadedBy: email })
      toast.success('Documento subido', { description: `${file.name} ya está disponible para la abogada.` })
      load()
    } catch {
      setError('No se pudo subir el documento.')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const lawyerDocuments = documents.filter((d) => d.uploadedBy !== email)
  const ownDocuments = documents.filter((d) => d.uploadedBy === email)

  return (
    <div>
      <PageHeader
        eyebrow="Expediente"
        title="Documentos"
        description="Archivos compartidos entre usted y su abogada."
        actions={
          <>
            <input ref={fileInput} type="file" onChange={handleFileChange} className="hidden" />
            <Button onClick={() => fileInput.current?.click()} disabled={uploading}>
              {uploading ? <Loader2 className="animate-spin" /> : <Upload />}
              {uploading ? 'Subiendo…' : 'Subir documento'}
            </Button>
          </>
        }
      />

      <ErrorAlert className="mb-6">{error}</ErrorAlert>

      {loading ? (
        <div className="grid gap-6 xl:grid-cols-2">
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      ) : (
        <div className="grid items-start gap-6 xl:grid-cols-2">
          <DocumentSection
            icon={Scale}
            iconClass="bg-olive-bg text-olive"
            title="Enviados por la abogada"
            description="Formularios y archivos para su caso."
            items={lawyerDocuments}
            emptyMessage="La abogada aún no le ha enviado documentos."
          />
          <DocumentSection
            icon={UserRound}
            iconClass="bg-secondary text-muted-foreground"
            title="Subidos por usted"
            description="Soportes compartidos con la abogada."
            items={ownDocuments}
            emptyMessage="Aún no ha subido documentos."
          />
        </div>
      )}
    </div>
  )
}
