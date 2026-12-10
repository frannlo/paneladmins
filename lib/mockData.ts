export type ActorType = 'DUENO' | 'RECEPCIONISTA' | 'PROFESOR'
export type Deporte = 'PADEL' | 'FUTBOL'
export type Estado = 'CONFIRMADO' | 'SENADO' | 'BLOQUEADA_SOFT_LOCK' | 'MANUAL' | 'BLOQUEADO' | 'MANTENIMIENTO' | 'TORNEO'
export type Canal = 'APP' | 'WEB' | 'WHATSAPP' | 'MOSTRADOR'
export type Money = { amount: number }
export type AuthenticatedUser = { userId: string; actorType: ActorType; clubId: string; roles: string[] }
export type ClubInfo = { id: string; slug: string; nombre: string; ciudad: string; provincia: string; estado: 'ACTIVO' | 'SUSPENDIDO' | 'PENDIENTE'; activo: boolean; canchasActivas: number; maxCanchas: number; planNombre: string; planCodigo: string }
export type ArqueoCajaResponse = { estadoCaja: 'ABIERTA' | 'CERRADA'; ingresosTotales: Money; ingresosEfectivo: Money; ingresosTransferencia: Money; ingresosMercadoPago: Money; efectivoEsperado: Money; gastosTotales: Money }
export type Reserva = { canchaNombre: string; deporte: Deporte; inicio: string; fin: string; clienteNombre: string; clienteTelefono: string; estado: Estado; canal: Canal; precioTotal: Money; saldoPendiente: Money }
export type CalendarioBloqueDiaResponse = Pick<Reserva, 'canchaNombre' | 'deporte' | 'inicio' | 'fin' | 'estado'> & Partial<Pick<Reserva, 'clienteNombre' | 'canal' | 'saldoPendiente'>>

export const club: ClubInfo = { id: '99c4e224-754c-43d1-9c78-3706c7ebf104', slug: 'punto-padel', nombre: 'Punto Pádel Club', ciudad: 'Palermo', provincia: 'Buenos Aires', estado: 'ACTIVO', activo: true, canchasActivas: 4, maxCanchas: 6, planNombre: 'Plan Pro', planCodigo: 'PRO' }
export const user: AuthenticatedUser = { userId: '89307a5a-a4eb-4e6d-ac8c-1f1fbf5828f7', actorType: 'DUENO', clubId: club.id, roles: ['DUENO'] }
export const caja: ArqueoCajaResponse = { estadoCaja: 'ABIERTA', ingresosTotales: { amount: 48500000 }, ingresosEfectivo: { amount: 18500000 }, ingresosTransferencia: { amount: 21000000 }, ingresosMercadoPago: { amount: 9000000 }, efectivoEsperado: { amount: 16000000 }, gastosTotales: { amount: 2500000 } }
export const canchas: { canchaNombre: string; deporte: Deporte }[] = [ { canchaNombre: 'Cancha 1', deporte: 'PADEL' }, { canchaNombre: 'Cancha 2', deporte: 'PADEL' }, { canchaNombre: 'Cancha 3', deporte: 'PADEL' }, { canchaNombre: 'Cancha 4', deporte: 'FUTBOL' } ]
const reserva = (canchaNombre: string, deporte: Deporte, inicio: string, fin: string, clienteNombre: string, clienteTelefono: string, estado: Estado, canal: Canal, total: number, saldo: number): Reserva => ({ canchaNombre, deporte, inicio, fin, clienteNombre, clienteTelefono, estado, canal, precioTotal: { amount: total }, saldoPendiente: { amount: saldo } })
export const reservas: Reserva[] = [
  reserva('Cancha 1','PADEL','09:00','10:30','Santiago García','11 4567-8901','CONFIRMADO','APP',2400000,0),
  reserva('Cancha 2','PADEL','09:00','10:30','Lucía Fernández','11 4567-8902','SENADO','WHATSAPP',2400000,1200000),
  reserva('Cancha 4','FUTBOL','09:00','10:30','Martín Rodríguez','11 4567-8903','CONFIRMADO','WEB',3800000,0),
  reserva('Cancha 1','PADEL','10:30','12:00','Tomás López','11 4567-8904','SENADO','MOSTRADOR',2400000,1200000),
  reserva('Cancha 3','PADEL','10:30','12:00','Camila Pérez','11 4567-8905','MANUAL','MOSTRADOR',2400000,0),
  reserva('Cancha 2','PADEL','12:00','13:30','Nicolás González','11 4567-8906','CONFIRMADO','APP',2400000,0),
  reserva('Cancha 4','FUTBOL','12:00','13:30','Federico Díaz','11 4567-8907','SENADO','WHATSAPP',3800000,1900000),
  reserva('Cancha 1','PADEL','13:30','15:00','Valentina Ruiz','11 4567-8908','CONFIRMADO','WEB',2400000,0),
]
export const bloqueos: CalendarioBloqueDiaResponse[] = [{ canchaNombre: 'Cancha 3', deporte: 'PADEL', inicio: '12:00', fin: '13:30', estado: 'MANTENIMIENTO' }, { canchaNombre: 'Cancha 2', deporte: 'PADEL', inicio: '13:30', fin: '15:00', estado: 'BLOQUEADA_SOFT_LOCK' }]
export const franjas = [ ['09:00','10:30'], ['10:30','12:00'], ['12:00','13:30'], ['13:30','15:00'] ]
export const money = (value: Money) => `$ ${new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value.amount / 100)} ARS`
export const todayArgentina = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Buenos_Aires', year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date())
export const fechaLarga = (fecha: string) => new Intl.DateTimeFormat('es-AR', { day:'2-digit', month:'2-digit', year:'numeric', timeZone:'UTC' }).format(new Date(`${fecha}T12:00:00Z`))
