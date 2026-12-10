'use client'

import * as React from 'react'
import type { Deporte } from '@/lib/mockData'

export type Court = { id:string; nombre:string; deporte:Deporte; activa:boolean; techada:boolean; superficie:string; formato:string; pared:string; precioBase:number; duracionesMin:number[]; intervaloInicioMin:number; orden:number }
export type Schedule = { id:string; canchaId:string; diaSemana:number; apertura:string; cierre:string }
export type PriceRule = { id:string; canchaId:string; deporte:Deporte | ''; diasSemana:number[]; horaDesde:string; horaHasta:string; duracionMin:number; precioBase:number; recargoLuz:number; recargoPico:number; prioridad:number; vigenteDesde:string; vigenteHasta:string; activa:boolean }
const initialCourts: Court[] = [
  {id:'1',nombre:'Cancha 1',deporte:'PADEL',activa:true,techada:true,superficie:'Césped sintético',formato:'Dobles',pared:'Vidrio',precioBase:2400000,duracionesMin:[60,90],intervaloInicioMin:30,orden:1},
  {id:'2',nombre:'Cancha 2',deporte:'PADEL',activa:true,techada:true,superficie:'Césped sintético',formato:'Dobles',pared:'Vidrio',precioBase:2400000,duracionesMin:[60,90],intervaloInicioMin:30,orden:2},
  {id:'3',nombre:'Cancha 3',deporte:'PADEL',activa:true,techada:false,superficie:'Césped sintético',formato:'Dobles',pared:'Muro',precioBase:2200000,duracionesMin:[60,90],intervaloInicioMin:30,orden:3},
  {id:'4',nombre:'Cancha 4',deporte:'FUTBOL',activa:true,techada:false,superficie:'Césped sintético',formato:'Fútbol 5',pared:'—',precioBase:3800000,duracionesMin:[60,90],intervaloInicioMin:30,orden:4},
]
const initialSchedules:Schedule[] = initialCourts.flatMap(c => [1,2,3,4,5,6,7].map(d => ({id:`${c.id}-${d}`,canchaId:c.id,diaSemana:d,apertura:'09:00',cierre:'23:00'})))
const initialRules:PriceRule[] = [{id:'regla-1',canchaId:'',deporte:'PADEL',diasSemana:[1,2,3,4,5],horaDesde:'09:00',horaHasta:'23:00',duracionMin:90,precioBase:2400000,recargoLuz:0,recargoPico:0,prioridad:0,vigenteDesde:'',vigenteHasta:'',activa:true}]
type DemoContext = { courts:Court[]; setCourts:React.Dispatch<React.SetStateAction<Court[]>>; schedules:Schedule[]; setSchedules:React.Dispatch<React.SetStateAction<Schedule[]>>; rules:PriceRule[]; setRules:React.Dispatch<React.SetStateAction<PriceRule[]>> }
const Context = React.createContext<DemoContext | null>(null)
export function ClubDemoProvider({children}:{children:React.ReactNode}) { const [courts,setCourts]=React.useState(initialCourts); const [schedules,setSchedules]=React.useState(initialSchedules); const [rules,setRules]=React.useState(initialRules); return <Context.Provider value={{courts,setCourts,schedules,setSchedules,rules,setRules}}>{children}</Context.Provider> }
export function useClubDemo() { const value=React.useContext(Context); if (!value) throw new Error('Falta ClubDemoProvider'); return value }
