import type { LucideIcon } from 'lucide-react'

export type TicketStatus = 'open' | 'in_progress' | 'waiting_client' | 'resolved' | 'closed'

export type TicketPriority = 'low' | 'medium' | 'high' | 'critical'

export type ModuleId = 'tickets' | 'technicians' | 'sla' | 'billing' | 'settings'

export type Ticket = {
  id: string
  title: string
  requester: string
  technician: string
  status: TicketStatus
  priority: TicketPriority
  sla: 'on_track' | 'at_risk' | 'breached'
  updatedAt: string
}

export type Metric = {
  label: string
  value: string
  helper: string
  trend: string
  tone: 'slate' | 'emerald' | 'amber' | 'rose'
  icon: LucideIcon
}

export type NavigationItem = {
  label: string
  path: string
  icon: LucideIcon
}

export type ModuleSummary = {
  id: ModuleId
  title: string
  description: string
  primaryAction: string
  items: string[]
}
