'use client'

import { ShieldAlert } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

export function StepUpModal({open,onOpenChange}:{open:boolean;onOpenChange:(open:boolean)=>void}) {
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogHeader><DialogTitle>Verificación reforzada (Step-up)</DialogTitle><DialogDescription>Esta operación sensible requiere confirmar tu identidad (vigencia: 5 minutos).</DialogDescription></DialogHeader><Alert><ShieldAlert/><AlertTitle>Verificación no disponible</AlertTitle><AlertDescription>Conectá el servicio de autenticación para verificar tu identidad. La operación no se ejecutó.</AlertDescription></Alert><DialogFooter><Button variant="outline" onClick={()=>onOpenChange(false)}>Cerrar</Button></DialogFooter></DialogContent></Dialog>
}
