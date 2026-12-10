'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, CalendarDays, PanelsTopLeft, Settings2, ArrowLeftRight, WalletCards, ChartNoAxesCombined, Building2, CreditCard, ClipboardList, ShieldCheck, Menu, LogOut, MapPin, ChevronDown, PanelLeftClose, PanelLeftOpen, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { club, user, type ActorType } from '@/lib/mockData'
import { cn } from '@/lib/utils'
import { useClubDemo } from './club-demo-context'

const logoUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%201-EjL15OdI8PpgBrz2wUhZADwairSKnR.png'
const RoleContext = React.createContext<{ role: ActorType; setRole: (role: ActorType) => void }>({ role: 'DUENO', setRole: () => {} })
export const usePanelRole = () => React.useContext(RoleContext)
const links = [
  { label:'Inicio', href:'/panel', icon:LayoutDashboard }, { label:'Calendario', href:'/panel/calendario', icon:CalendarDays },
  { label:'Canchas', href:'/panel/canchas', icon:PanelsTopLeft }, { label:'Configuración', href:'/panel/configuracion', icon:Settings2 },
  { label:'Transferencias', href:'/panel/transferencias', icon:ArrowLeftRight }, { label:'Caja', href:'/panel/caja', icon:WalletCards },
  { label:'Reportes', href:'/panel/reportes', icon:ChartNoAxesCombined }, { label:'Mi Club', href:'/panel/club', icon:Building2 },
  { label:'Suscripción', href:'/panel/suscripcion', icon:CreditCard, owner:true }, { label:'Auditoría', href:'/panel/auditoria', icon:ClipboardList, owner:true },
  { label:'Seguridad', href:'/panel/seguridad', icon:ShieldCheck },
]
function Sidebar({ onNavigate, collapsed = false, onCollapse }: { onNavigate?: () => void; collapsed?: boolean; onCollapse?: () => void }) {
  const { role, setRole } = usePanelRole(); const { courts } = useClubDemo(); const pathname = usePathname(); const roleId = React.useId()
  return <div className="flex h-full flex-col bg-card">
    <div className={cn('flex shrink-0 items-center gap-2 px-4 py-5', collapsed && 'flex-col px-2')}>
      <div className={cn('flex min-w-0 flex-1 items-center gap-2.5', collapsed && 'flex-none')}>
        <img src={logoUrl} alt="" className="size-9 shrink-0 rounded-xl object-contain" />
        {!collapsed && <span className="truncate text-xl font-extrabold tracking-tight">PidoHora<span className="text-primary">.</span></span>}
      </div>
      {onCollapse && <Button variant="ghost" size="icon" onClick={onCollapse} aria-label={collapsed ? 'Expandir menú' : 'Contraer menú'} title={collapsed ? 'Expandir menú' : 'Contraer menú'}>{collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}</Button>}
    </div>
    {!collapsed && <div className="px-4"><div className="rounded-xl border bg-background/70 p-3.5"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="truncate text-sm font-bold">{club.nombre}</p><p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="size-3" />{club.ciudad}, {club.provincia}</p></div><ChevronDown className="mt-0.5 size-4 shrink-0 text-muted-foreground" /></div><div className="mt-3 flex flex-wrap items-center gap-2"><span className="status-green"><span className="size-1.5 rounded-full bg-current" />ACTIVO</span><span className="text-xs text-muted-foreground">{courts.filter(c => c.activa).length} / {club.maxCanchas} canchas</span></div><div className="mt-2 text-xs font-semibold text-primary">{club.planNombre}</div></div></div>}
    {!collapsed && <div className="px-6 pb-2 pt-6 text-[10px] font-bold uppercase tracking-[.15em] text-muted-foreground">Menú principal</div>}
    <nav aria-label="Navegación principal" className={cn('flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-3 pb-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden', collapsed && 'pt-2')}>{links.filter(link => !link.owner || role === 'DUENO').map(({ label, href, icon: Icon }) => { const active = pathname === href; return <Link key={href} href={href} onClick={onNavigate} aria-current={active ? 'page' : undefined} aria-label={collapsed ? label : undefined} title={collapsed ? label : undefined} className={cn('flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground', collapsed && 'justify-center px-0', active && 'bg-primary font-semibold text-primary-foreground hover:bg-primary hover:text-primary-foreground')}><Icon className="size-[18px] shrink-0" strokeWidth={1.8}/>{!collapsed && label}</Link> })}</nav>
    <div className={cn('border-t px-5 py-4', collapsed && 'flex flex-col items-center gap-2 px-2')}>
      {collapsed ? <><Button variant="ghost" size="icon" title={`Cambiar rol (actual: ${role === 'DUENO' ? 'Dueño' : 'Recepcionista'})`} aria-label={`Cambiar rol (actual: ${role === 'DUENO' ? 'Dueño' : 'Recepcionista'})`} onClick={() => setRole(role === 'DUENO' ? 'RECEPCIONISTA' : 'DUENO')}><ArrowLeftRight /></Button><Button variant="ghost" size="icon" disabled title="Cerrar sesión: disponible al conectar el backend" aria-label="Cerrar sesión: disponible al conectar el backend"><LogOut /></Button></> : <><label htmlFor={roleId} className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Vista de prueba · rol</label><select id={roleId} value={role} onChange={e => setRole(e.target.value as ActorType)} className="w-full rounded-md bg-card py-1 text-xs font-semibold text-foreground outline-primary"><option value="DUENO">Dueño</option><option value="RECEPCIONISTA">Recepcionista</option></select></>}
    </div>
  </div>
}
export function PanelShell({ children }: { children: React.ReactNode }) {
  const [role, setRole] = React.useState<ActorType>(user.actorType); const [open, setOpen] = React.useState(false); const [collapsed, setCollapsed] = React.useState(false); const [dark, setDark] = React.useState(false); const pathname = usePathname(); const currentTitle = pathname === '/panel/calendario' ? 'Calendario' : pathname === '/panel/canchas' ? 'Canchas' : pathname === '/panel/configuracion' ? 'Configuración' : pathname === '/panel/transferencias' ? 'Transferencias' : pathname === '/panel/caja' ? 'Caja' : pathname === '/panel/reportes' ? 'Reportes' : pathname === '/panel/club' ? 'Mi Club' : pathname === '/panel/suscripcion' ? 'Suscripción' : pathname === '/panel/auditoria' ? 'Auditoría' : pathname === '/panel/seguridad' ? 'Seguridad' : 'Inicio'; const pageTitle = currentTitle === 'Inicio' ? 'Resumen del día' : currentTitle
  React.useEffect(() => { setDark(document.documentElement.classList.contains('dark')) }, [])
  function toggleTheme() { const next = !document.documentElement.classList.contains('dark'); document.documentElement.classList.toggle('dark', next); setDark(next); try { localStorage.setItem('pidohora-theme', next ? 'dark' : 'light') } catch {} }
  return <RoleContext.Provider value={{role, setRole}}><div className="min-h-screen"><aside className={cn('fixed inset-y-0 left-0 z-20 hidden border-r bg-card transition-all duration-200 lg:block', collapsed ? 'w-20' : 'w-64')}><Sidebar collapsed={collapsed} onCollapse={() => setCollapsed(value => !value)} /></aside><div className={cn('transition-all duration-200', collapsed ? 'lg:pl-20' : 'lg:pl-64')}><header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-card px-4 sm:px-8"><div className="flex items-center gap-3"><Sheet open={open} onOpenChange={setOpen}><SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menú" />}><Menu /></SheetTrigger><SheetContent side="left" className="w-72 p-0"><SheetTitle className="sr-only">Menú principal</SheetTitle><Sidebar onNavigate={() => setOpen(false)} /></SheetContent></Sheet><div><span className="hidden text-xs text-muted-foreground sm:block">Panel / {currentTitle}</span><span className="text-sm font-bold">{pageTitle}</span></div></div><div className="flex items-center gap-3 sm:gap-4"><div className="hidden items-center gap-2 md:flex"><span className="text-xs font-semibold">{club.nombre}</span><span className="status-green"><span className="size-1.5 rounded-full bg-current" />ACTIVO</span></div><div className="hidden h-7 w-px bg-border sm:block"/><span className="rounded-md bg-muted px-2.5 py-1.5 text-[10px] font-bold tracking-wide text-muted-foreground">{role}</span><Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={dark ? 'Activar modo claro' : 'Activar modo oscuro'} title={dark ? 'Activar modo claro' : 'Activar modo oscuro'}>{dark ? <Sun /> : <Moon />}</Button><Button variant="ghost" size="sm" disabled title="Disponible al conectar el backend" className="text-muted-foreground"><LogOut data-icon="inline-start" /><span className="hidden sm:inline">Cerrar sesión</span></Button></div></header>{children}</div></div></RoleContext.Provider>
}
