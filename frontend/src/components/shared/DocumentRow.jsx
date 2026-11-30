import { Download, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { documentDownloadUrl } from '../../lib/api'
import { formatDate, formatKB } from '@/lib/format'

export default function DocumentRow({ document, meta }) {
  return (
    <li className="flex items-center justify-between gap-3 px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground">
          <FileText className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{document.fileName}</p>
          <p className="truncate text-xs text-muted-foreground">
            {meta ? `${meta} · ` : ''}{formatDate(document.date)} · {formatKB(document.size)}
          </p>
        </div>
      </div>
      <Button
        variant="outline"
        size="sm"
        aria-label={`Descargar ${document.fileName}`}
        render={<a href={documentDownloadUrl(document.id)} />}
      >
        <Download /> <span className="hidden sm:inline">Descargar</span>
      </Button>
    </li>
  )
}
