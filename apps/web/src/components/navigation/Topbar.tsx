import { Bell, Menu, Plus, Search } from 'lucide-react'
import { useAppStore } from '../../app/store'
import { Button } from '../ui/Button'

export function Topbar() {
  const query = useAppStore((state) => state.query)
  const setQuery = useAppStore((state) => state.setQuery)
  const toggleSidebar = useAppStore((state) => state.toggleSidebar)

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Abrir menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 lg:hidden"
          onClick={toggleSidebar}
        >
          <Menu aria-hidden="true" size={20} />
        </button>

        <label className="relative hidden flex-1 sm:block">
          <span className="sr-only">Buscar tickets, tecnicos o clientes</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" size={19} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm font-medium text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-teal-700 focus:bg-white focus:ring-2 focus:ring-teal-700/20"
            placeholder="Buscar ticket, tecnico o cliente"
            type="search"
          />
        </label>

        <button
          type="button"
          aria-label="Ver notificaciones"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:ml-0"
        >
          <Bell aria-hidden="true" size={20} />
        </button>

        <Button className="hidden sm:inline-flex">
          <Plus aria-hidden="true" size={18} />
          Nuevo ticket
        </Button>
      </div>
    </header>
  )
}
