'use client'

import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Info } from 'lucide-react'

export function DemoNotice() { return <Alert className="border-primary/10 bg-primary/5 text-primary"><Info/><AlertDescription>Vista de demostración: los cambios se conservan solo durante esta sesión y no están conectados al backend.</AlertDescription></Alert> }
export function Field({label,htmlFor,children}:{label:string;htmlFor?:string;children:React.ReactNode}) { return <div className="flex min-w-0 flex-col gap-2"><Label htmlFor={htmlFor} className="text-xs font-semibold text-muted-foreground">{label}</Label>{children}</div> }
export function Choice({id,value,onChange,items,placeholder='Seleccioná una opción'}:{id:string;value:string;onChange:(v:string)=>void;items:{value:string;label:string}[];placeholder?:string}) { return <Select value={value} onValueChange={v => onChange(v ?? '')} items={items}><SelectTrigger id={id} className="w-full"><SelectValue placeholder={placeholder}/></SelectTrigger><SelectContent><SelectGroup>{items.map(item=><SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}</SelectGroup></SelectContent></Select> }
export const sportLabel = (sport:string) => sport === 'PADEL' ? 'Pádel' : sport === 'FUTBOL' ? 'Fútbol' : '—'
export const days = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo']
export const dayShort = ['L','M','X','J','V','S','D']
