import { bloqueos, canchas, reservas, type Canal, type Deporte, type Money } from '@/lib/mockData'

export type CalendarState = 'CONFIRMADO' | 'SENADO' | 'MANUAL' | 'BLOQUEADA_SOFT_LOCK' | 'BLOQUEADO' | 'MANTENIMIENTO' | 'TORNEO' | 'CANCELADO' | 'EXPIRADA'
export type BlockType = 'MANTENIMIENTO' | 'EVENTO_PRIVADO' | 'TORNEO' | 'CLASE'
export type CalendarEntry = { id: string; reservaId?: string; canchaId: string; inicio: string; fin: string; duracionMin: number; estado: CalendarState; tipo?: BlockType; canal?: Canal; clienteNombre?: string; clienteTelefono?: string; notas?: string; precioTotal?: Money; saldoPendiente?: Money }
export const courts = canchas.map((c, index) => ({ ...c, id: `demo-${index + 1}` }))
export const slots: [string, string][] = Array.from({ length: 32 }, (_, index) => {
  const format = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
  const start = 8 * 60 + index * 30
  return [format(start), format(start + 30)]
})
export const toUtc = (local: string) => new Date(`${local}:00-03:00`).toISOString()
export const localDateTime = (iso: string) => { const d = new Date(new Date(iso).getTime() - 3 * 60 * 60 * 1000); return d.toISOString().slice(0, 16) }
export const time = (iso: string) => localDateTime(iso).slice(11, 16)
export const datePart = (iso: string) => localDateTime(iso).slice(0, 10)
export const addMinutes = (iso: string, minutes: number) => new Date(new Date(iso).getTime() + minutes * 60000).toISOString()
export const courtFor = (id: string) => courts.find(c => c.id === id)
export const labels: Record<CalendarState, string> = { CONFIRMADO:'Confirmado', SENADO:'Señado', MANUAL:'Manual', BLOQUEADA_SOFT_LOCK:'Bloqueo temporal', BLOQUEADO:'Bloqueado', MANTENIMIENTO:'Mantenimiento', TORNEO:'Torneo', CANCELADO:'Cancelado', EXPIRADA:'Expirada' }
export const typeLabels: Record<BlockType, string> = { MANTENIMIENTO:'Mantenimiento', EVENTO_PRIVADO:'Evento privado', TORNEO:'Torneo', CLASE:'Clase' }
export const styles: Record<CalendarState, string> = { CONFIRMADO:'bg-primary text-primary-foreground border-primary', SENADO:'bg-accent text-accent-foreground border-accent', MANUAL:'bg-accent-foreground text-primary-foreground border-accent-foreground', BLOQUEADA_SOFT_LOCK:'bg-slate-100 text-slate-700 border-dashed border-slate-400', BLOQUEADO:'bg-red-100 text-red-900 border-red-200', MANTENIMIENTO:'bg-red-100 text-red-900 border-red-200', TORNEO:'bg-amber-100 text-amber-900 border-amber-200', CANCELADO:'bg-muted text-muted-foreground border-border', EXPIRADA:'bg-muted text-muted-foreground border-border' }
export function initialEntries(today: string): CalendarEntry[] {
  const bookings = reservas.map((r, i) => ({ id:`reserva-${i}`, reservaId:`reserva-${i}`, canchaId:courts.find(c => c.canchaNombre === r.canchaNombre)!.id, inicio:toUtc(`${today}T${r.inicio}`), fin:toUtc(`${today}T${r.fin}`), duracionMin:(new Date(toUtc(`${today}T${r.fin}`)).getTime() - new Date(toUtc(`${today}T${r.inicio}`)).getTime()) / 60000, estado:r.estado, canal:r.canal, clienteNombre:r.clienteNombre, clienteTelefono:r.clienteTelefono, precioTotal:r.precioTotal, saldoPendiente:r.saldoPendiente }))
  const blocks = bloqueos.map((b, i) => ({ id:`bloqueo-${i}`, canchaId:courts.find(c => c.canchaNombre === b.canchaNombre)!.id, inicio:toUtc(`${today}T${b.inicio}`), fin:toUtc(`${today}T${b.fin}`), duracionMin:(new Date(toUtc(`${today}T${b.fin}`)).getTime() - new Date(toUtc(`${today}T${b.inicio}`)).getTime()) / 60000, estado:b.estado, ...(b.estado === 'MANTENIMIENTO' ? { tipo:'MANTENIMIENTO' as const } : {}) }))
  return [...bookings, ...blocks]
}
export function overlaps(entries: CalendarEntry[], canchaId: string, inicio: string, fin: string, exclude?: string) { return entries.some(e => e.id !== exclude && e.canchaId === canchaId && e.estado !== 'CANCELADO' && e.estado !== 'EXPIRADA' && e.inicio < fin && e.fin > inicio) }
export const sportName = (sport: Deporte) => sport === 'PADEL' ? 'PÁDEL' : 'FÚTBOL'
