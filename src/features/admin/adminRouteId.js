export function getAdminRouteId(user) {
  return user?.id?.slice(0, 8) ?? ''
}
