import { motion } from 'motion/react'
import type { Metric } from '../../types/dashboard'
import { cn } from '../../lib/cn'

const toneStyles: Record<Metric['tone'], string> = {
  slate: 'bg-slate-950 text-white',
  emerald: 'bg-emerald-600 text-white',
  amber: 'bg-amber-500 text-slate-950',
  rose: 'bg-rose-600 text-white',
}

export function MetricCard({ metric, index }: { metric: Metric; index: number }) {
  const Icon = metric.icon

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-600">{metric.label}</p>
          <p className="mt-3 text-3xl font-bold tracking-normal text-slate-950">{metric.value}</p>
        </div>
        <span className={cn('inline-flex h-11 w-11 items-center justify-center rounded-lg', toneStyles[metric.tone])}>
          <Icon aria-hidden="true" size={20} strokeWidth={2} />
        </span>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 text-sm">
        <span className="text-slate-500">{metric.helper}</span>
        <span className="font-semibold text-slate-900">{metric.trend}</span>
      </div>
    </motion.article>
  )
}
