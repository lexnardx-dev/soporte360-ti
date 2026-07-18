import { NavLink } from 'react-router'
import { ShieldCheck } from 'lucide-react'
import { navigationItems } from '../../app/navigation'
import { useAppStore } from '../../app/store'
import { cn } from '../../lib/cn'

export function Sidebar() {
  const sidebarOpen = useAppStore((state) => state.sidebarOpen)
  const closeSidebar = useAppStore((state) => state.closeSidebar)

  return (
    <>
      <button
        type="button"
        aria-label="Cerrar menu"
        className={cn(
          'fixed inset-0 z-30 bg-slate-950/40 transition-opacity lg:hidden',
          sidebarOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={closeSidebar}
      />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 bg-white px-4 py-5 transition-transform lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex min-h-11 items-center gap-3 px-2">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white">
            <ShieldCheck aria-hidden="true" size={22} />
          </span>
          <div>
            <p className="text-base font-bold text-slate-950">Soporte360 TI</p>
            <p className="text-xs font-medium text-slate-500">Mesa de soporte</p>
          </div>
        </div>

        <nav aria-label="Navegacion principal" className="mt-8 flex flex-1 flex-col gap-1">
          {navigationItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700',
                    isActive
                      ? 'bg-slate-950 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950',
                  )
                }
              >
                <Icon aria-hidden="true" size={19} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-bold text-slate-950">SLA Monitor</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">14 tickets necesitan revision antes del cierre diario.</p>
          <button
            type="button"
            className="mt-4 min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Revisar cola
          </button>
        </div>
      </aside>
    </>
  )
}
