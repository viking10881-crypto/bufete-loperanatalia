import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp, FileText, Download, Send } from 'lucide-react'
import { fetchClients, fetchDocuments, uploadDocument, documentDownloadUrl } from '../../lib/api'

function ClientRow({ client }) {
  const [open, setOpen] = useState(false)
  const [documents, setDocuments] = useState([])
  const [loadingDocs, setLoadingDocs] = useState(false)
  const [sending, setSending] = useState(false)
  const [docError, setDocError] = useState('')
  const fileInput = useRef(null)

  function loadDocs() {
    setLoadingDocs(true)
    fetchDocuments(client.email)
      .then(setDocuments)
      .catch(() => setDocError('No se pudieron cargar los documentos.'))
      .finally(() => setLoadingDocs(false))
  }

  function toggle() {
    const next = !open
    setOpen(next)
    if (next && documents.length === 0) loadDocs()
  }

  async function handleSendForm(e) {
    const file = e.target.files[0]
    if (!file) return
    setSending(true)
    setDocError('')
    try {
      await uploadDocument({ file, clientEmail: client.email, uploadedBy: 'Natalia López' })
      loadDocs()
    } catch {
      setDocError('No se pudo enviar el formulario.')
    } finally {
      setSending(false)
      e.target.value = ''
    }
  }

  return (
    <>
      <tr className="cursor-pointer hover:bg-paper-dim/60" onClick={toggle}>
        <td className="px-5 py-4">
          <div className="flex items-center gap-3">
            {open ? <ChevronUp size={15} className="text-ink/40" /> : <ChevronDown size={15} className="text-ink/40" />}
            <span className="w-8 h-8 rounded-full bg-paper-dim flex items-center justify-center text-xs font-medium">
              {client.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
            </span>
            {client.name}
          </div>
        </td>
        <td className="px-5 py-4 text-ink/60">
          <p>{client.email}</p>
          <p className="text-xs">{client.phone}</p>
        </td>
        <td className="px-5 py-4">{client.appointments}</td>
        <td className="px-5 py-4 font-mono text-xs">
          {client.totalPaid > 0 ? `$${client.totalPaid.toLocaleString('es-CO')} COP` : '—'}
        </td>
      </tr>

      {open && (
        <tr>
          <td colSpan={4} className="bg-paper-dim/50 px-5 py-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium">Documentos del caso</p>
              <label className="flex items-center gap-2 text-xs border border-ink/20 px-3 py-2 cursor-pointer hover:border-ink/40 bg-white">
                <Send size={13} /> {sending ? 'Enviando…' : 'Enviar formulario al cliente'}
                <input ref={fileInput} type="file" onChange={handleSendForm} disabled={sending} className="hidden" />
              </label>
            </div>

            {docError && <p className="text-wine bg-wine-bg text-xs px-3 py-2 mb-3">{docError}</p>}

            <div className="bg-white border border-ink/10 divide-y divide-ink/10">
              {loadingDocs ? (
                <p className="text-xs text-ink/40 px-4 py-4">Cargando…</p>
              ) : documents.length === 0 ? (
                <p className="text-xs text-ink/40 px-4 py-4">Este cliente aún no tiene documentos.</p>
              ) : (
                documents.map((d) => (
                  <div key={d.id} className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3">
                      <FileText size={15} className="text-ink/40" />
                      <div>
                        <p className="text-sm">{d.fileName}</p>
                        <p className="text-xs text-ink/50">
                          {d.uploadedBy === client.email ? 'Subido por el cliente' : 'Enviado por la abogada'} · {d.date} · {(d.size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                    </div>
                    <a href={documentDownloadUrl(d.id)} className="text-ink/40 hover:text-ink">
                      <Download size={15} />
                    </a>
                  </div>
                ))
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

export default function Clients() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchClients()
      .then(setClients)
      .catch(() => setError('No se pudo conectar con el servidor.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase mb-2">Contactos</p>
      <h1 className="font-display text-3xl mb-2">Clientes</h1>
      <p className="text-sm text-ink/50 mb-8">Haga clic en un cliente para ver sus documentos o enviarle un formulario.</p>

      {error && <p className="text-wine bg-wine-bg text-sm px-4 py-3 mb-6">{error}</p>}

      <div className="bg-white border border-ink/10">
        {loading ? (
          <p className="text-sm text-ink/50 px-5 py-6">Cargando…</p>
        ) : clients.length === 0 ? (
          <p className="text-sm text-ink/40 px-5 py-6">Aún no hay clientes registrados.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink/50 border-b border-ink/10">
                <th className="px-5 py-3 font-normal">Nombre</th>
                <th className="px-5 py-3 font-normal">Contacto</th>
                <th className="px-5 py-3 font-normal">Citas</th>
                <th className="px-5 py-3 font-normal">Total pagado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {clients.map((c) => <ClientRow key={c.id} client={c} />)}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
