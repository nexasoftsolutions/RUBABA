import { useAuthSession } from '@/hooks/useAuthSession'
import { useLocation, useParams } from 'react-router'
import { getAdminRouteId } from './adminRouteId.js'
import { Navigate, Outlet } from 'react-router'

function AdminRoute() {

  const { user, loading } = useAuthSession()
  const { id } = useParams()
  const { pathname } = useLocation()

  if (loading) {
    return <p className="p-6 text-sm text-[#587264]" role="status">Checking admin access…</p>
  }
  if (user?.app_metadata?.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }
  const adminId = getAdminRouteId(user)
  if (id !== adminId) {
    const page = pathname.split('/')[2] || 'dashboard'
    return <Navigate to={`/admin/${page}/${adminId}`} replace />
  }

  return <Outlet />
}

export default AdminRoute
