import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { CalendarPlus, Menu, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const NAV = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/#sobre-mi', label: 'Sobre mí', hash: '#sobre-mi' },
]

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="flex size-9 items-center justify-center rounded-full border border-brass font-display text-sm text-brass">
        NL
      </span>
      <div className="leading-tight">
        <p className="font-display text-lg">Natalia López</p>
        <p className="text-[11px] tracking-[0.2em] text-paper/50 uppercase">Abogada</p>
      </div>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  // NavLink no distingue anclas: "Inicio" y "Sobre mí" comparten la ruta "/".
  function isActive(item) {
    if (item.hash) return pathname === '/' && hash === item.hash
    if (item.end) return pathname === item.to && !hash
    return pathname.startsWith(item.to)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-paper/10 bg-ink text-paper">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <Brand />

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={cn(
                'rounded-md px-3 py-2 text-sm transition-colors',
                isActive(item) ? 'text-brass' : 'text-paper/75 hover:bg-paper/5 hover:text-paper'
              )}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            className="hidden text-paper/80 hover:bg-paper/10 hover:text-paper sm:inline-flex"
            render={<Link to="/portal" />}
          >
            <UserRound /> Mi cuenta
          </Button>
          <Button
            className="hidden bg-brass text-ink hover:bg-brass/85 sm:inline-flex"
            size="lg"
            render={<Link to="/agendar" />}
          >
            <CalendarPlus /> Agendar cita
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-paper hover:bg-paper/10 hover:text-paper md:hidden"
                  aria-label="Abrir menú"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="bg-ink text-paper">
              <SheetHeader>
                <SheetTitle className="font-display text-paper">Natalia López</SheetTitle>
                <SheetDescription className="text-paper/50">Abogada · Medellín</SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {NAV.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'rounded-md px-3 py-2.5 text-sm transition-colors',
                      isActive(item) ? 'bg-paper/10 text-brass' : 'text-paper/80 hover:bg-paper/5'
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Separator className="mx-4 w-auto bg-paper/10" />
              <div className="flex flex-col gap-2 px-4">
                <Button
                  size="lg"
                  className="bg-brass text-ink hover:bg-brass/85"
                  render={<Link to="/agendar" onClick={() => setOpen(false)} />}
                >
                  <CalendarPlus /> Agendar cita
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-paper/20 bg-transparent text-paper hover:bg-paper/10 hover:text-paper"
                  render={<Link to="/portal" onClick={() => setOpen(false)} />}
                >
                  <UserRound /> Mi cuenta
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
