import { useCallback, useEffect, useRef, useState } from 'react'
import { FileText, Download, Upload, Scale, UserRound } from 'lucide-react'
import { fetchDocuments, uploadDocument, documentDownloadUrl } from '../../lib/api'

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
      load()
    } catch {
      setError('No se pudo subir el documento.')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const lawyerDocuments = documents.filter((document) => document.uploadedBy !== email)
  const clientDocuments = documents.filter((document) => document.uploadedBy === email)

  function DocumentList({ items, emptyMessage }) {
    if (items.length === 0) {
      return <p className="text-sm text-ink/40 px-5 py-6">{emptyMessage}</p>
    }

    return items.map((document) => (
      <div key={document.id} className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3 min-w-0">
          <FileText size={18} className="text-ink/40 shrink-0" />
          <div className="min-w-0">
            <p className="text-sm truncate">{document.fileName}</p>
            <p className="text-xs text-ink/50">
              {document.date} · {(document.size / 1024).toFixed(0)} KB
            </p>
          </div>
        </div>
        <a
          href={documentDownloadUrl(document.id)}
          title={`Descargar ${document.fileName}`}
          className="inline-flex items-center gap-2 text-xs text-brass-dark hover:text-ink ml-4 shrink-0"
        >
          <Download size={16} /> Descargar
        </a>
      </div>
    ))
  }

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Expediente</p>
      <h1 className="font-display text-3xl mb-2">Documentos</h1>
      <p className="text-sm text-ink/50 mb-8">Archivos compartidos entre usted y su abogada.</p>

      <input ref={fileInput} type="file" onChange={handleFileChange} className="hidden" />
      <button
        onClick={() => fileInput.current.click()}
        disabled={uploading}
        className="flex items-center gap-2 text-sm border border-ink/20 px-4 py-2.5 mb-6 hover:border-ink/40 disabled:opacity-50"
      >
        <Upload size={15} /> {uploading ? 'Subiendo…' : 'Subir documento'}
      </button>

      {error && <p className="text-wine bg-wine-bg text-sm px-4 py-3 mb-4">{error}</p>}

      {loading ? (
        <div className="bg-white border border-ink/10">
          <p className="text-sm text-ink/50 px-5 py-6">Cargando…</p>
        </div>
      ) : (
        <div className="grid xl:grid-cols-2 gap-6">
          <section>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-olive-bg text-olive flex items-center justify-center">
                <Scale size={15} />
              </span>
              <div>
                <h2 className="text-sm font-medium">Enviados por la abogada</h2>
                <p className="text-xs text-ink/50">Formularios y archivos para su caso.</p>
              </div>
            </div>
            <div className="bg-white border border-ink/10 divide-y divide-ink/10">
              <DocumentList items={lawyerDocuments} emptyMessage="La abogada aún no le ha enviado documentos." />
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-paper text-ink/60 flex items-center justify-center">
                <UserRound size={15} />
              </span>
              <div>
                <h2 className="text-sm font-medium">Subidos por usted</h2>
                <p className="text-xs text-ink/50">Soportes compartidos con la abogada.</p>
              </div>
            </div>
            <div className="bg-white border border-ink/10 divide-y divide-ink/10">
              <DocumentList items={clientDocuments} emptyMessage="Aún no ha subido documentos." />
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
