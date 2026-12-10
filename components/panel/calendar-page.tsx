'use client'

import * as React from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, LockKeyhole, Plus, Radio } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { addMinutes, courts, datePart, initialEntries, overlaps, slots, toUtc, type CalendarEntry } from '@/lib/calendar-demo'
import { CalendarDialog } from './calendar-dialog'
import { CalendarGrid } from './calendar-grid'
import { cn } from '@/lib/utils'

const legend = [['Libre','border border-dashed border-slate-300 bg-card'],['Confirmado','bg-primary'],['Señado','bg-accent'],['Manual','bg-accent-foreground'],['Bloqueo temporal','border border-dashed border-slate-400 bg-slate-100'],['Bloqueado','bg-red-100']] as const
const dateTitle = (date: string) => new Intl.DateTimeFormat('es-AR', { weekday:'long', day:'numeric', month:'long', year:'numeric', timeZone:'UTC' }).format(new Date(`${date}T12:00:00Z`))
function shiftDate(date: string, days: number) { const d = new Date(`${date}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + days); return d.toISOString().slice(0,10) }

export function CalendarPage({ today }: { today: string }) {
  const [fecha, setFecha] = React.useState(today)
  const [sport, setSport] = React.useState('Todos')
  const [entries, setEntries] = React.useState<CalendarEntry[]>(() => initialEntries(today))
  const [dialog, setDialog] = React.useState<'manual' | 'block' | 'detail' | null>(null)
  const [selected, setSelected] = React.useState<CalendarEntry | null>(null)
  const [prefill, setPrefill] = React.useState<{ canchaId: string; inicio: string } | undefined>()
  const visibleCourts = courts.filter(c => sport === 'Todos' || c.deporte === sport)
  const simulate = () => {
    const target = entries.find(e => datePart(e.inicio) === fecha && e.estado === 'BLOQUEADA_SOFT_LOCK')
    if (target) { setEntries(current => current.filter(e => e.id !== target.id)); return }
    const cancha = visibleCourts[0]
    if (!cancha) return
    const free = slots.find(([start]) => { const inicio = toUtc(`${fecha}T${start}`); return new Date(addMinutes(inicio, 90)).getTime() <= new Date(toUtc(`${shiftDate(fecha, 1)}T00:00`)).getTime() && !overlaps(entries, cancha.id, inicio, addMinutes(inicio, 90)) })
    if (!free) return
    const inicio = toUtc(`${fecha}T${free[0]}`)
    setEntries(current => [...current, { id:crypto.randomUUID(), canchaId:cancha.id, inicio, fin:addMinutes(inicio,90), duracionMin:90, estado:'BLOQUEADA_SOFT_LOCK' }])
  }
  return <main className="mx-auto flex max-w-[1600px] flex-col gap-6 px-4 py-7 sm:px-8 lg:px-9">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-primary"><span className="size-1.5 rounded-full bg-accent"/> Panel de gestión</div><h1 className="text-2xl font-extrabold tracking-tight sm:text-[28px]">Calendario</h1><p className="mt-1 text-sm text-muted-foreground">Organizá las reservas y bloqueos de tus canchas.</p></div><div className="flex flex-wrap gap-2"><Button variant="outline" onClick={() => { setPrefill(undefined); setDialog('block') }}><LockKeyhole data-icon="inline-start"/> Crear bloqueo</Button><Button className="bg-accent font-bold text-accent-foreground hover:bg-accent/90" onClick={() => { setPrefill(undefined); setDialog('manual') }}><Plus data-icon="inline-start"/> Crear reserva manual</Button></div></div>
    <div className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-xs text-primary">Vista de demostración: los cambios y precios son de muestra y se pierden al recargar. El backend y SSE todavía no están conectados.</div>
    <section className="rounded-xl border bg-card" aria-label="Controles del calendario"><div className="flex flex-wrap items-end justify-between gap-4 p-4 sm:p-5"><div className="flex flex-wrap items-end gap-3"><div className="flex flex-col gap-1.5"><label htmlFor="calendar-date" className="text-xs font-semibold text-muted-foreground">Fecha</label><div className="flex items-center gap-1"><Button variant="outline" size="icon" aria-label="Día anterior" onClick={() => setFecha(shiftDate(fecha,-1))}><ChevronLeft/></Button><Input id="calendar-date" type="date" value={fecha} onChange={e => e.target.value && setFecha(e.target.value)} className="h-9 w-40"/><Button variant="outline" size="icon" aria-label="Día siguiente" onClick={() => setFecha(shiftDate(fecha,1))}><ChevronRight/></Button></div></div><div className="flex flex-col gap-1.5"><label htmlFor="calendar-sport" className="text-xs font-semibold text-muted-foreground">Deporte</label><Select value={sport} onValueChange={v => setSport(v ?? 'Todos')} items={[{label:'Todos',value:'Todos'},{label:'PÁDEL',value:'PADEL'},{label:'FÚTBOL',value:'FUTBOL'}]}><SelectTrigger id="calendar-sport" className="w-36"><SelectValue/></SelectTrigger><SelectContent><SelectGroup><SelectItem value="Todos">Todos</SelectItem><SelectItem value="PADEL">PÁDEL</SelectItem><SelectItem value="FUTBOL">FÚTBOL</SelectItem></SelectGroup></SelectContent></Select></div></div><div className="flex flex-wrap items-center gap-3"><span className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground"><Radio className="size-3.5"/> SSE desconectado</span><Button variant="ghost" size="sm" onClick={simulate} className="text-xs text-primary">Simular evento SSE</Button></div></div></section>
    <section className="overflow-hidden rounded-xl border bg-card" aria-labelledby="grid-title"><div className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4"><div><div className="flex items-center gap-2"><CalendarDays className="size-4 text-primary"/><h2 id="grid-title" className="font-bold">Agenda de canchas</h2></div><p className="mt-1 text-xs capitalize text-muted-foreground">{dateTitle(fecha)} · Hora Argentina (UTC-3)</p></div><span className="text-xs text-muted-foreground">Seleccioná un turno para ver el detalle</span></div><div className="flex flex-wrap gap-x-5 gap-y-2 border-b px-5 py-3">{legend.map(([name,color]) => <span key={name} className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground"><span className={cn('size-2.5 rounded-sm',color)}/>{name}</span>)}</div><CalendarGrid date={fecha} courts={visibleCourts} entries={entries} onEntry={entry => { setSelected(entry); setDialog('detail') }} onEmpty={(canchaId, start) => { setPrefill({ canchaId, inicio:`${fecha}T${start}` }); setDialog('manual') }}/></section>
    <CalendarDialog mode={dialog} onClose={() => {setDialog(null);setSelected(null)}} prefill={prefill} selected={selected} entries={entries} onChange={setEntries} date={fecha}/>
  </main>
}
