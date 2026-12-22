import { Navigate, Outlet } from 'react-router'
import { useAuthSession } from '../hooks/useAuthSession'

// Design-phase guard: only requires a signed-in user so the admin design can be viewed.
// TODO: check profiles.role === 'admin' (comes later with the database work).
function AdminRoute() {
  const { user, loading } = useAuthSession()

  if (loading) return null
  if (!user) return <Navigate to="/admin/login" replace />

  return <Outlet />
}

export default AdminRoute
