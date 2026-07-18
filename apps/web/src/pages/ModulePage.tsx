import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { moduleSummaries } from '../app/navigation'
import type { ModuleId } from '../types/dashboard'
import { Button } from '../components/ui/Button'

type ModulePageProps = {
  moduleId: ModuleId
}

export function ModulePage({ moduleId }: ModulePageProps) {
  const module = moduleSummaries.find((item) => item.id === moduleId)

  if (!module) {
    return null
  }

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-normal text-teal-700">Modulo operativo</p>
            <h1 className="mt-2 text-3xl font-bold tracking-normal text-slate-950">{module.title}</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{module.description}</p>
          </div>
          <Button>
            {module.primaryAction}
            <ArrowRight aria-hidden="true" size={18} />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {module.items.map((item) => (
          <article key={item} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <CheckCircle2 aria-hidden="true" size={20} />
            </span>
            <h2 className="mt-4 text-lg font-bold text-slate-950">{item}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Base lista para conectar datos reales, acciones y validaciones.</p>
          </article>
        ))}
      </div>
    </section>
  )
}
