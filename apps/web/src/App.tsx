import { Navigate, Route, Routes } from 'react-router'
import { DashboardLayout } from './layouts/DashboardLayout'
import { DashboardPage } from './pages/DashboardPage'
import { ModulePage } from './pages/ModulePage'

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/tickets" element={<ModulePage moduleId="tickets" />} />
        <Route path="/technicians" element={<ModulePage moduleId="technicians" />} />
        <Route path="/sla" element={<ModulePage moduleId="sla" />} />
        <Route path="/billing" element={<ModulePage moduleId="billing" />} />
        <Route path="/settings" element={<ModulePage moduleId="settings" />} />
      </Route>
    </Routes>
  )
}

export default App
