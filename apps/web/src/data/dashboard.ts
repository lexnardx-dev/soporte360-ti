import { AlertTriangle, CheckCircle2, Clock3, ServerCog } from 'lucide-react'
import type { Metric, Ticket } from '../types/dashboard'

export const metrics: Metric[] = [
  {
    label: 'Tickets abiertos',
    value: '128',
    helper: '18 nuevos hoy',
    trend: '+12%',
    tone: 'slate',
    icon: ServerCog,
  },
  {
    label: 'SLA en riesgo',
    value: '14',
    helper: '4 criticos',
    trend: '-8%',
    tone: 'amber',
    icon: AlertTriangle,
  },
  {
    label: 'Resueltos',
    value: '92',
    helper: 'Ultimas 24h',
    trend: '+21%',
    tone: 'emerald',
    icon: CheckCircle2,
  },
  {
    label: 'Tiempo medio',
    value: '2h 18m',
    helper: 'Primera respuesta',
    trend: '-16m',
    tone: 'rose',
    icon: Clock3,
  },
]

export const tickets: Ticket[] = [
  {
    id: 'TCK-1048',
    title: 'No puedo acceder al correo corporativo',
    requester: 'Maria Lopez',
    technician: 'Carlos Vega',
    status: 'in_progress',
    priority: 'critical',
    sla: 'at_risk',
    updatedAt: 'Hace 8 min',
  },
  {
    id: 'TCK-1047',
    title: 'VPN intermitente en sede principal',
    requester: 'Luis Perez',
    technician: 'Ana Torres',
    status: 'open',
    priority: 'high',
    sla: 'on_track',
    updatedAt: 'Hace 18 min',
  },
  {
    id: 'TCK-1046',
    title: 'Equipo lento despues de actualizacion',
    requester: 'Rosa Diaz',
    technician: 'Miguel Castro',
    status: 'waiting_client',
    priority: 'medium',
    sla: 'on_track',
    updatedAt: 'Hace 42 min',
  },
  {
    id: 'TCK-1045',
    title: 'Error al generar reporte mensual',
    requester: 'Finanzas TI',
    technician: 'Diana Ruiz',
    status: 'resolved',
    priority: 'medium',
    sla: 'on_track',
    updatedAt: 'Hace 1 h',
  },
  {
    id: 'TCK-1044',
    title: 'Impresora de almacen sin conexion',
    requester: 'Almacen Norte',
    technician: 'Pendiente',
    status: 'open',
    priority: 'low',
    sla: 'breached',
    updatedAt: 'Hace 2 h',
  },
]

export const serviceHealth = [
  { name: 'API Gateway', value: 'Operativo', tone: 'emerald' },
  { name: 'Tickets Service', value: 'Operativo', tone: 'emerald' },
  { name: 'Realtime', value: 'Conectado', tone: 'emerald' },
  { name: 'RabbitMQ', value: '12 eventos', tone: 'sky' },
]
