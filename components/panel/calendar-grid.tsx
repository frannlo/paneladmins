'use client'

import { CheckCircle2, Clock3, LockKeyhole, Plus } from 'lucide-react'
import { money } from '@/lib/mockData'
import { addMinutes, labels, slots, sportName, styles, time, toUtc, type CalendarEntry, type courts, typeLabels } from '@/lib/calendar-demo'
import { cn } from '@/lib/utils'

type Court = (typeof courts)[number]
const slotHeight = 48
const channels = { APP: 'App', WEB: 'Web', WHATSAPP: 'WhatsApp', MOSTRADOR: 'Mostrador' } as const

function statusLine(entry: CalendarEntry) {
  if (entry.estado === 'BLOQUEADA_SOFT_LOCK') return 'Bloqueo temporal'
  if (entry.tipo || ['BLOQUEADO', 'MANTENIMIENTO', 'TORNEO'].includes(entry.estado)) return labels[entry.estado]
  const payment = entry.estado === 'SENADO' ? 'Seña pagada' : (entry.saldoPendiente?.amount ?? 0) > 0 ? 'A cobrar' : 'Pagado'
  return entry.estado === 'MANUAL' ? `Carga manual · ${payment}` : [payment, entry.canal && channels[entry.canal]].filter(Boolean).join(' · ')
}

export function CalendarGrid({ date, courts, entries, onEntry, onEmpty }: {
  date: string
  courts: Court[]
  entries: CalendarEntry[]
  onEntry: (entry: CalendarEntry) => void
  onEmpty: (courtId: string, start: string) => void
}) {
  const startOfGrid = new Date(toUtc(`${date}T08:00`)).getTime()
  const endOfGrid = startOfGrid + slots.length * 30 * 60000
  const uniqueEntries = Array.from(new Map(entries.map(entry => [entry.reservaId ?? entry.id, entry])).values())
  return <div className="overflow-x-auto"><div className="min-w-[760px]">
    <div className="grid border-b bg-muted/40" style={{ gridTemplateColumns: `100px repeat(${courts.length}, minmax(160px, 1fr))` }}>
      <div className="flex items-center gap-1.5 px-4 py-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"><Clock3 className="size-3.5"/> Horario</div>
      {courts.map(court => <div key={court.id} className="flex items-center justify-between gap-2 border-l px-4 py-4"><span className="text-xs font-bold">{court.canchaNombre}</span><span className="rounded bg-card px-1.5 py-1 text-[10px] font-bold text-muted-foreground">{sportName(court.deporte)}</span></div>)}
    </div>
    <div className="grid" style={{ gridTemplateColumns: `100px repeat(${courts.length}, minmax(160px, 1fr))` }}>
      <div>{slots.map(([start]) => <div key={start} className="flex h-12 items-start border-b px-4 py-2 text-xs font-semibold">{start}</div>)}</div>
      {courts.map(court => <div key={court.id} className="relative border-l">
        {slots.map(([start]) => {
          const slotStart = new Date(toUtc(`${date}T${start}`)).getTime()
          const occupied = uniqueEntries.some(entry => entry.canchaId === court.id && new Date(entry.inicio).getTime() < slotStart + 30 * 60000 && new Date(addMinutes(entry.inicio, entry.duracionMin)).getTime() > slotStart)
          return <button key={start} type="button" disabled={occupied} aria-label={`Crear reserva en ${court.canchaNombre} a las ${start}`} onClick={() => onEmpty(court.id, start)} className="group flex h-12 w-full items-center justify-center border-b text-muted-foreground transition-colors enabled:hover:bg-muted focus-visible:bg-muted focus-visible:outline-2 focus-visible:outline-primary"><Plus className="size-4 opacity-0 group-enabled:group-hover:opacity-100 group-focus-visible:opacity-100"/></button>
        })}
        {uniqueEntries.filter(entry => entry.canchaId === court.id && new Date(entry.inicio).getTime() < endOfGrid && new Date(addMinutes(entry.inicio, entry.duracionMin)).getTime() > startOfGrid).map(entry => {
          const start = new Date(entry.inicio).getTime()
          const end = new Date(addMinutes(entry.inicio, entry.duracionMin)).getTime()
          const top = (Math.max(start, startOfGrid) - startOfGrid) / 60000 / 30 * slotHeight
          const height = (Math.min(end, endOfGrid) - Math.max(start, startOfGrid)) / 60000 / 30 * slotHeight
          const StatusIcon = entry.estado === 'BLOQUEADA_SOFT_LOCK' ? Clock3 : entry.tipo || ['BLOQUEADO', 'MANTENIMIENTO', 'TORNEO'].includes(entry.estado) ? LockKeyhole : CheckCircle2
          const amount = (entry.saldoPendiente?.amount ?? 0) > 0 ? entry.saldoPendiente : entry.precioTotal
          return <button key={entry.reservaId ?? entry.id} type="button" onClick={() => onEntry(entry)} className={cn('absolute inset-x-1 flex flex-col justify-between overflow-hidden rounded-lg border p-2 text-left transition-opacity hover:opacity-90 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary', styles[entry.estado])} style={{ top: top + 2, height: Math.max(height - 4, 1) }}>
            <span className="flex min-w-0 items-center justify-between gap-1 text-[11px] font-semibold"><span className="flex min-w-0 items-center gap-1"><Clock3 className="size-3 shrink-0"/><span className="truncate">{time(entry.inicio)} – {time(entry.fin)}</span></span><StatusIcon className="size-3.5 shrink-0"/></span>
            <span className="flex min-w-0 flex-col"><span className="truncate text-xs font-bold">{entry.clienteNombre || (entry.tipo ? typeLabels[entry.tipo] : labels[entry.estado])}</span><span className="truncate text-[10px] opacity-80">{statusLine(entry)}</span></span>
            <span className="flex min-w-0 items-end justify-between gap-1 text-[10px] font-semibold"><span className="shrink-0">{entry.duracionMin} min</span>{amount && <span className="truncate text-right">{money(amount)}</span>}</span>
          </button>
        })}
      </div>)}
    </div>
  </div></div>
}
