import { Link } from 'react-router-dom'
import { ArrowLeft, Quote } from 'lucide-react'

/** Pantalla dividida para los accesos: panel de marca a la izquierda y formulario a la derecha. */
export default function AuthLayout({ eyebrow, aside, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-ink p-10 text-paper lg:flex">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-24 font-display text-[26rem] leading-none text-paper/[0.04] select-none"
        >
          §
        </span>
        <Link to="/" className="relative flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full border border-brass font-display text-sm text-brass">
            NL
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg">Natalia López</p>
            <p className="text-[11px] tracking-[0.2em] text-paper/50 uppercase">Abogada</p>
          </div>
        </Link>
        <blockquote className="relative max-w-md space-y-4">
          <Quote className="size-6 text-brass" />
          <p className="font-display text-2xl leading-snug">{aside}</p>
          <footer className="text-sm text-paper/50">{eyebrow}</footer>
        </blockquote>
      </div>

      <div className="flex flex-col bg-paper-dim/60">
        <div className="p-6">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> Volver al sitio
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-16">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>
    </div>
  )
}
