import { Suspense } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ChevronsUpDown, ExternalLink, Loader2, LogOut } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { initials } from '@/lib/format'

function isLinkActive(pathname, { to, end }) {
  return end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`)
}

function NavItems({ links }) {
  const { pathname } = useLocation()
  const { setOpenMobile } = useSidebar()

  return (
    <SidebarMenu>
      {links.map((link) => {
        const { to, label, icon: Icon } = link
        const active = isLinkActive(pathname, link)
        return (
          <SidebarMenuItem key={to}>
            <SidebarMenuButton
              isActive={active}
              tooltip={label}
              className="text-sidebar-foreground/70 data-active:bg-sidebar-primary data-active:text-sidebar-primary-foreground"
              render={<Link to={to} onClick={() => setOpenMobile(false)} />}
            >
              <Icon />
              <span>{label}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}

function UserMenu({ user, onLogout }) {
  const { isMobile } = useSidebar()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton size="lg" className="data-popup-open:bg-sidebar-accent">
                <Avatar className="size-8 rounded-md">
                  <AvatarFallback className="rounded-md bg-sidebar-primary text-xs font-medium text-sidebar-primary-foreground">
                    {initials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left leading-tight">
                  <span className="truncate text-sm font-medium">{user.name}</span>
                  <span className="truncate text-xs text-sidebar-foreground/60">{user.subtitle}</span>
                </div>
                <ChevronsUpDown className="ml-auto" />
              </SidebarMenuButton>
            }
          />
          <DropdownMenuContent side={isMobile ? 'bottom' : 'right'} align="end" className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.subtitle}</p>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link to="/" />}>
              <ExternalLink /> Ver sitio público
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onClick={onLogout}>
              <LogOut /> Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

/**
 * Estructura común del panel administrativo y del portal de cliente:
 * barra lateral colapsable (hoja deslizante en móvil), encabezado con el
 * nombre de la sección actual y área de contenido.
 */
export default function AppShell({ brand, sectionLabel, links, user, onLogout, headerActions }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const current = links.find((link) => isLinkActive(pathname, link))

  function handleLogout() {
    onLogout()
    navigate(brand.loginPath, { replace: true })
  }

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" render={<Link to={brand.homePath} />}>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-sidebar-primary font-display text-xs text-sidebar-primary">
                  NL
                </span>
                <div className="grid flex-1 leading-tight">
                  <span className="truncate font-display text-base">Natalia López</span>
                  <span className="truncate text-[10px] tracking-[0.2em] text-sidebar-foreground/50 uppercase">
                    {brand.subtitle}
                  </span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="text-sidebar-foreground/40">{sectionLabel}</SidebarGroupLabel>
            <SidebarGroupContent>
              <NavItems links={links} />
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <UserMenu user={user} onLogout={handleLogout} />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset className="bg-paper-dim/60">
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur supports-backdrop-filter:bg-background/70 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 h-4! self-center!" />
          <p className="truncate text-sm">
            <span className="text-muted-foreground">{brand.subtitle}</span>
            {current && (
              <>
                <span className="mx-2 text-muted-foreground/50">/</span>
                <span className="font-medium">{current.label}</span>
              </>
            )}
          </p>
          <div className="ml-auto flex items-center gap-2">{headerActions}</div>
        </header>
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-8 md:py-10">
          <Suspense
            fallback={
              <div className="flex h-64 items-center justify-center">
                <Loader2 className="size-6 animate-spin text-brass" aria-label="Cargando" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
