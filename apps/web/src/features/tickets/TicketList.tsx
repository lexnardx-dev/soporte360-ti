import { ArrowUpRight } from 'lucide-react'
import { tickets } from '../../data/dashboard'
import { PriorityBadge, StatusBadge } from '../../components/ui/Badge'

export function TicketList() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Tickets recientes</h2>
          <p className="mt-1 text-sm text-slate-600">Cola activa con estados, prioridades y riesgo SLA.</p>
        </div>
        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Ver todos
          <ArrowUpRight aria-hidden="true" size={17} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[860px] w-full text-left">
          <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Ticket</th>
              <th className="px-5 py-4">Solicitante</th>
              <th className="px-5 py-4">Tecnico</th>
              <th className="px-5 py-4">Estado</th>
              <th className="px-5 py-4">Prioridad</th>
              <th className="px-5 py-4">SLA</th>
              <th className="px-5 py-4">Actualizado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="align-top transition-colors hover:bg-slate-50">
                <td className="px-5 py-4">
                  <p className="font-bold text-slate-950">{ticket.id}</p>
                  <p className="mt-1 max-w-sm text-slate-600">{ticket.title}</p>
                </td>
                <td className="px-5 py-4 font-medium text-slate-700">{ticket.requester}</td>
                <td className="px-5 py-4 text-slate-700">{ticket.technician}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={ticket.status} />
                </td>
                <td className="px-5 py-4">
                  <PriorityBadge priority={ticket.priority} />
                </td>
                <td className="px-5 py-4">
                  <span className="font-semibold text-slate-700">{ticket.sla.replace('_', ' ')}</span>
                </td>
                <td className="px-5 py-4 text-slate-500">{ticket.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
