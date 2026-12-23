import VolunteersPage from './pages/VolunteersPage.jsx'
import { Navigate, Route, Routes } from 'react-router'
import SafePayPage from './pages/SafePayPage.jsx'
import ReportsPage from './pages/ReportsPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import TreesPage from './pages/TreesPage.jsx'
import AreasPage from './pages/AreasPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AdminLayout from './AdminLayout.jsx'
import AdminRoute from './AdminRoute.jsx'

function AdminRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<LoginPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route element={<AdminRoute />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="trees" element={<TreesPage />} />
          <Route path="areas" element={<AreasPage />} />
          <Route path="volunteers" element={<VolunteersPage />} />
          <Route path="safepay" element={<SafePayPage />} />
          <Route path="reports" element={<ReportsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>
    </Routes>
  )
}

export default AdminRoutes
