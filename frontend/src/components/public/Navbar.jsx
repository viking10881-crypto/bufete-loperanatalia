import { Link, NavLink } from 'react-router-dom'
import { User } from 'lucide-react'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `text-sm transition-colors ${isActive ? 'text-brass' : 'text-paper/80 hover:text-paper'}`

  return (
    <header className="bg-ink text-paper sticky top-0 z-40 border-b border-paper/10">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full border border-brass flex items-center justify-center font-display text-brass text-sm">
            NT
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg">Natalia López</p>
            <p className="text-[11px] tracking-[0.2em] uppercase text-paper/50">Abogada</p>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={linkClass}>Inicio</NavLink>
          <NavLink to="/servicios" className={linkClass}>Servicios</NavLink>
          <NavLink to="/#sobre-mi" className={linkClass}>Sobre mí</NavLink>
        </nav>
        <div className="flex items-center gap-4">
          <Link
            to="/portal"
            className="hidden sm:flex items-center gap-1.5 text-sm text-paper/70 hover:text-paper"
          >
            <User size={15} /> Mi cuenta
          </Link>
          <Link
            to="/agendar"
            className="text-sm border border-brass text-brass px-5 py-2.5 hover:bg-brass hover:text-ink transition-colors"
          >
            Agendar cita
          </Link>
        </div>
      </div>
    </header>
  )
}
