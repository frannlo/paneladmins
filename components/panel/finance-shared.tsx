'use client'

import { AlertCircle, LockKeyhole } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { money, fechaLarga } from '@/lib/mockData'

export const permisosRecepcion = ['arquear_caja', 'ver_cierres', 'registrar_gastos', 'ver_gastos', 'cobrar_saldo'] as string[]
export const puede = (role:string, permiso:string) => role === 'DUENO' || permisosRecepcion.includes(permiso)
export const ars = (amount:number) => money({amount})
export const fecha = (value:string) => value ? fechaLarga(value) : '—'
export const instante = (value?:string | null) => value ? new Intl.DateTimeFormat('es-AR', {timeZone:'America/Argentina/Buenos_Aires', day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(value)).replace(',', '') : '—'
export const corto = (value:string) => `${value.slice(0,8)}…`
export function Estado({value}:{value:string}) { const styles:Record<string,string> = {PENDIENTE:'bg-accent text-accent-foreground', APROBADO:'bg-emerald-100 text-emerald-800', RECHAZADO:'bg-red-100 text-red-800', ABIERTA:'bg-emerald-100 text-emerald-800', CERRADA:'bg-slate-100 text-slate-700', Activo:'bg-emerald-100 text-emerald-800', Anulado:'bg-slate-100 text-slate-700'}; return <Badge className={styles[value] || ''}>{value}</Badge> }
export function SinPermisos(){ return <Alert variant="destructive"><LockKeyhole/><AlertTitle>403 · sin_permisos</AlertTitle><AlertDescription>No tenés permisos para acceder a esta sección.</AlertDescription></Alert> }
export function ErrorAlert({code,message}:{code:string;message:string}) { return <Alert variant="destructive"><AlertCircle/><AlertTitle>{code}</AlertTitle><AlertDescription>{message}</AlertDescription></Alert> }
export function Titulo({eyebrow,title,description}:{eyebrow:string;title:string;description:string}) {return <div><div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-primary"><span className="size-1.5 rounded-full bg-accent"/>{eyebrow}</div><h1 className="text-2xl font-extrabold tracking-tight sm:text-[28px]">{title}</h1><p className="mt-1 text-sm text-muted-foreground">{description}</p></div>}
