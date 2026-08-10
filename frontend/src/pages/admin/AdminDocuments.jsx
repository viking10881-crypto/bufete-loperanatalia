import { useEffect, useState } from 'react'
import { FileText, Download } from 'lucide-react'
import { fetchDocuments, documentDownloadUrl } from '../../lib/api'

export default function AdminDocuments() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDocuments()
      .then(setDocuments)
      .catch(() => setError('No se pudo conectar con el servidor.'))
      .finally(() => setLoading(false))
  }, [])

  const grouped = documents.reduce((acc, d) => {
    acc[d.clientEmail] = acc[d.clientEmail] || []
    acc[d.clientEmail].push(d)
    return acc
  }, {})

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Expedientes</p>
      <h1 className="font-display text-3xl mb-8">Documentos por caso</h1>

      {error && <p className="text-wine bg-wine-bg text-sm px-4 py-3 mb-6">{error}</p>}
      {loading && <p className="text-sm text-ink/50">Cargando…</p>}

      {!loading && documents.length === 0 && (
        <p className="text-sm text-ink/40">Aún no hay documentos compartidos por ningún cliente.</p>
      )}

      <div className="space-y-6">
        {Object.entries(grouped).map(([email, docs]) => (
          <div key={email} className="bg-white border border-ink/10">
            <div className="px-5 py-3 border-b border-ink/10 bg-paper-dim">
              <p className="text-sm font-medium">{email}</p>
            </div>
            <div className="divide-y divide-ink/10">
              {docs.map((d) => (
                <div key={d.id} className="flex items-center justify-between px-5 py-4">
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="text-ink/40" />
                    <div>
                      <p className="text-sm">{d.fileName}</p>
                      <p className="text-xs text-ink/50">
                        Subido por {d.uploadedBy === email ? 'el cliente' : 'usted'} · {d.date} · {(d.size / 1024).toFixed(0)} KB
                      </p>
                    </div>
                  </div>
                  <a href={documentDownloadUrl(d.id)} className="text-ink/40 hover:text-ink">
                    <Download size={16} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
