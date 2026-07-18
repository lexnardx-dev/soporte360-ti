import {
  BarChart3,
  CreditCard,
  Gauge,
  LayoutDashboard,
  Settings,
  TicketCheck,
  UsersRound,
} from 'lucide-react'
import type { ModuleSummary, NavigationItem } from '../types/dashboard'

export const navigationItems: NavigationItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Tickets', path: '/tickets', icon: TicketCheck },
  { label: 'Tecnicos', path: '/technicians', icon: UsersRound },
  { label: 'SLA', path: '/sla', icon: Gauge },
  { label: 'Billing', path: '/billing', icon: CreditCard },
  { label: 'Settings', path: '/settings', icon: Settings },
]

export const moduleSummaries: ModuleSummary[] = [
  {
    id: 'tickets',
    title: 'Tickets',
    description: 'Gestion de incidencias, estados, prioridades y asignacion de tecnicos.',
    primaryAction: 'Crear ticket',
    items: ['Backlog operativo', 'Asignacion', 'Comentarios', 'Historial'],
  },
  {
    id: 'technicians',
    title: 'Tecnicos',
    description: 'Capacidad del equipo, disponibilidad, carga activa y especialidades.',
    primaryAction: 'Agregar tecnico',
    items: ['Disponibilidad', 'Carga de trabajo', 'Skills', 'Rendimiento'],
  },
  {
    id: 'sla',
    title: 'SLA',
    description: 'Seguimiento de tiempos de respuesta, vencimientos y politicas de prioridad.',
    primaryAction: 'Nueva politica',
    items: ['Politicas', 'Alertas', 'Riesgo', 'Cumplimiento'],
  },
  {
    id: 'billing',
    title: 'Billing',
    description: 'Planes, suscripciones, pagos simulados y webhooks empresariales.',
    primaryAction: 'Ver planes',
    items: ['Planes', 'Suscripciones', 'Pagos', 'Webhooks'],
  },
  {
    id: 'settings',
    title: 'Settings',
    description: 'Configuracion de organizacion, roles, integraciones y seguridad.',
    primaryAction: 'Actualizar config',
    items: ['Organizacion', 'Roles', 'Integraciones', 'Seguridad'],
  },
]

export const operationalLinks = navigationItems.filter((item) => item.path !== '/dashboard')

export const dashboardIcon = BarChart3
