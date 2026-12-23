import { Navigate, Outlet } from 'react-router'
import { useAuthSession } from '@/hooks/useAuthSession'

function AdminRoute() {
  const { user, loading } = useAuthSession()

  if (loading) {
    return <p className="p-6 text-sm text-[#587264]" role="status">Checking admin access…</p>
  }
  if (user?.app_metadata?.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}

export default AdminRoute
