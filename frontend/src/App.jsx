import { Routes, Route } from 'react-router-dom'
import AppShell from './components/layout/AppShell.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import JobDetailPage from './pages/JobDetailPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="/jobs/:id" element={<JobDetailPage />} />
      </Route>
    </Routes>
  )
}
