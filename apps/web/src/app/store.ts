import { create } from 'zustand'

type AppState = {
  sidebarOpen: boolean
  query: string
  toggleSidebar: () => void
  closeSidebar: () => void
  setQuery: (query: string) => void
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: false,
  query: '',
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  closeSidebar: () => set({ sidebarOpen: false }),
  setQuery: (query) => set({ query }),
}))
