import type { TicketPriority, TicketStatus } from '../../types/dashboard'
import { cn } from '../../lib/cn'

const statusStyles: Record<TicketStatus, string> = {
  open: 'border-sky-200 bg-sky-50 text-sky-800',
  in_progress: 'border-amber-200 bg-amber-50 text-amber-800',
  waiting_client: 'border-violet-200 bg-violet-50 text-violet-800',
  resolved: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  closed: 'border-slate-200 bg-slate-100 text-slate-700',
}

const priorityStyles: Record<TicketPriority, string> = {
  low: 'border-slate-200 bg-slate-50 text-slate-700',
  medium: 'border-sky-200 bg-sky-50 text-sky-800',
  high: 'border-amber-200 bg-amber-50 text-amber-800',
  critical: 'border-rose-200 bg-rose-50 text-rose-800',
}

const statusLabels: Record<TicketStatus, string> = {
  open: 'Open',
  in_progress: 'In progress',
  waiting_client: 'Waiting client',
  resolved: 'Resolved',
  closed: 'Closed',
}

const priorityLabels: Record<TicketPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
}

type BadgeProps = {
  children: string
  className?: string
}

function Badge({ children, className }: BadgeProps) {
  return (
    <span className={cn('inline-flex min-h-7 items-center rounded-full border px-2.5 text-xs font-semibold', className)}>
      {children}
    </span>
  )
}

export function StatusBadge({ status }: { status: TicketStatus }) {
  return <Badge className={statusStyles[status]}>{statusLabels[status]}</Badge>
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  return <Badge className={priorityStyles[priority]}>{priorityLabels[priority]}</Badge>
}
