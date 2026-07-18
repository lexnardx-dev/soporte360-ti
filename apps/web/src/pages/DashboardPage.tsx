import { motion } from 'motion/react'
import { ArrowRight, CircleDot, Plus } from 'lucide-react'
import { Link } from 'react-router'
import { operationalLinks } from '../app/navigation'
import { serviceHealth, metrics } from '../data/dashboard'
import { MetricCard } from '../components/ui/MetricCard'
import { Button } from '../components/ui/Button'
import { TicketList } from '../features/tickets/TicketList'

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-normal text-teal-700">Operacion TI</p>
          <h1 className="mt-2 text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">Dashboard de soporte</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            Vista inicial para controlar tickets, SLA, tecnicos, eventos y facturacion desde una consola operativa.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="secondary">Exportar reporte</Button>
          <Button>
            <Plus aria-hidden="true" size={18} />
            Nuevo ticket
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Metricas principales">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.label} metric={metric} index={index} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <TicketList />

        <div className="space-y-6">
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-950">Servicios activos</h2>
            <div className="mt-5 space-y-3">
              {serviceHealth.map((service) => (
                <div key={service.name} className="flex min-h-11 items-center justify-between rounded-lg bg-slate-50 px-3">
                  <span className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <CircleDot
                      aria-hidden="true"
                      size={16}
                      className={service.tone === 'emerald' ? 'text-emerald-600' : 'text-sky-600'}
                    />
                    {service.name}
                  </span>
                  <span className="text-sm font-bold text-slate-950">{service.value}</span>
                </div>
              ))}
            </div>
          </motion.section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Accesos rapidos</h2>
            <div className="mt-5 grid gap-3">
              {operationalLinks.map((item) => {
                const Icon = item.icon

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex min-h-11 items-center justify-between rounded-lg border border-slate-200 px-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    <span className="flex items-center gap-3">
                      <Icon aria-hidden="true" size={18} />
                      {item.label}
                    </span>
                    <ArrowRight aria-hidden="true" size={17} />
                  </Link>
                )
              })}
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}
