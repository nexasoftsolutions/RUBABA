import { Navigate, Route, Routes } from 'react-router'
import VolunteersPage from './pages/VolunteersPage.jsx'
import SafePayPage from './pages/SafePayPage.jsx'
import ReportsPage from './pages/ReportsPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import TreesPage from './pages/TreesPage.jsx'
import AreasPage from './pages/AreasPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AdminLayout from './AdminLayout.jsx'

// Every /admin/* route. Mounted lazily from App.jsx at path="/admin/*".
// Same behaviour as the admin repo: no sign-in check, every page opens directly.
// Admin repo "/" and "/login" -> /admin and /admin/login; "/dashboard" etc. -> /admin/dashboard etc.
// (AdminRoute.jsx is kept for the later admin login/role check but is not used yet.)
function AdminRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<LoginPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="trees" element={<TreesPage />} />
        <Route path="areas" element={<AreasPage />} />
        <Route path="volunteers" element={<VolunteersPage />} />
        <Route path="safepay" element={<SafePayPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>
    </Routes>
  )
}

export default AdminRoutes
