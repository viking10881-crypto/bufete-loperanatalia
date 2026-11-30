import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink text-paper/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 text-sm md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-2">
          <p className="font-display text-lg text-paper">Natalia López</p>
          <p>Abogada · Tarjeta profesional 123.456 C.S.J.</p>
          <p className="max-w-xs text-paper/45">
            Asesoría en derecho civil, familiar y laboral, presencial o por videollamada.
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-xs tracking-[0.2em] text-paper/40 uppercase">Navegación</p>
          <nav className="flex flex-col gap-2">
            <Link to="/servicios" className="hover:text-paper">Servicios</Link>
            <Link to="/agendar" className="hover:text-paper">Agendar cita</Link>
            <Link to="/portal" className="hover:text-paper">Portal de cliente</Link>
            <Link to="/admin" className="hover:text-paper">Acceso abogada</Link>
          </nav>
        </div>
        <div className="space-y-3">
          <p className="text-xs tracking-[0.2em] text-paper/40 uppercase">Contacto</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2"><MapPin className="size-4 text-brass" /> Medellín, Colombia</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-brass" /> contacto@natalialopez.legal</li>
            <li className="flex items-center gap-2"><Phone className="size-4 text-brass" /> +57 300 000 0000</li>
          </ul>
        </div>
      </div>
      <Separator className="bg-paper/10" />
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-5 text-xs text-paper/40 sm:flex-row">
        <span>© 2026 Natalia López · Abogada</span>
        <span>Sitio demostrativo · los datos mostrados son de ejemplo</span>
      </div>
    </footer>
  )
}
