import VolunteersPage from './pages/VolunteersPage.jsx'
import { Navigate, Route, Routes } from 'react-router'
import SafePayPage from './pages/SafePayPage.jsx'
import ReportsPage from './pages/ReportsPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import TreesPage from './pages/TreesPage.jsx'
import AreasPage from './pages/AreasPage.jsx'
import ApplicationsPage from './pages/ApplicationsPage.jsx'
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
          <Route path="dashboard/:id?" element={<Dashboard />} />
          <Route path="orders/:id?" element={<OrdersPage />} />
          <Route path="trees/:id?" element={<TreesPage />} />
          <Route path="areas/:id?" element={<AreasPage />} />
          <Route path="volunteers/:id?" element={<VolunteersPage />} />
          <Route path="applications/:id?" element={<ApplicationsPage />} />
          <Route path="safepay/:id?" element={<SafePayPage />} />
          <Route path="reports/:id?" element={<ReportsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>
    </Routes>
  )
}

export default AdminRoutes
