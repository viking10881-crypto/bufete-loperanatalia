import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  const { pathname } = useLocation()
  const inAdmin = pathname.startsWith('/admin')
  const inPortal = pathname.startsWith('/portal')
  const back = inAdmin
    ? { to: '/admin', label: 'Ir al panel' }
    : inPortal
      ? { to: '/portal', label: 'Ir a mi portal' }
      : { to: '/', label: 'Volver al inicio' }

  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6 py-24">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute font-display text-[18rem] leading-none text-ink/[0.04] select-none"
      >
        §
      </span>
      <div className="relative max-w-md text-center">
        <p className="mb-3 font-mono text-xs tracking-[0.25em] text-brass-dark uppercase">Error 404 · Expediente no encontrado</p>
        <h1 className="mb-3 font-display text-4xl">Esta página no existe</h1>
        <p className="mb-2 text-muted-foreground">
          Es posible que el enlace esté mal escrito o que la página se haya movido.
        </p>
        <p className="mb-8 font-mono text-xs break-all text-muted-foreground/70">{pathname}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" render={<Link to={back.to} />}>
            <Home /> {back.label}
          </Button>
          <Button size="lg" variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft /> Página anterior
          </Button>
        </div>
      </div>
    </div>
  )
}
