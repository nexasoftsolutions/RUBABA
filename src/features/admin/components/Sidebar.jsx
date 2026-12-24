import { Building2, ClipboardCheck, ClipboardList, FileText, LayoutDashboard, LogOut, Sprout, UsersRound, WalletCards, X } from 'lucide-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { NavLink, useNavigate, useParams } from 'react-router'
import { supabase } from '@/lib/supabaseClient'
import { useState } from 'react'
import {
  getPendingSafePayCutoff,
  PENDING_PAYMENTS_COUNT_QUERY_KEY,
} from '@/features/admin/lib/safepayQueries.js'
import {
  CONFIRMED_ORDERS_COUNT_QUERY_KEY,
  CONFIRMED_ORDER_STATUSES,
} from '@/features/admin/lib/orderQueries.js'

const navigation = [
  { label: 'Dashboard', to: '/admin/dashboard', Icon: LayoutDashboard },
  { label: 'Orders & Planting', to: '/admin/orders', Icon: ClipboardList },
  { label: 'Trees', to: '/admin/trees', Icon: Sprout },
  { label: 'Areas (UCs)', to: '/admin/areas', Icon: Building2 },
  { label: 'Volunteers', to: '/admin/volunteers', Icon: UsersRound },
  { label: 'Applications', to: '/admin/applications', Icon: ClipboardCheck },
  { label: 'SafePay', to: '/admin/safepay', Icon: WalletCards, warning: true },
  { label: 'Reports', to: '/admin/reports', Icon: FileText },
]

function Sidebar({ isOpen, onClose }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [failedAvatarUrl, setFailedAvatarUrl] = useState('')

  const profileQuery = useQuery({
    queryKey: ['admin-profile'],
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase.auth.getUser()

      if (error) throw error
      return data.user
    },
  })

  const pendingSafePayCountQuery = useQuery({
    queryKey: PENDING_PAYMENTS_COUNT_QUERY_KEY,
    retry: false,
    refetchInterval: 60_000,
    queryFn: async () => {
      const { count, error } = await supabase
        .from('orders')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'Pending Payment')
        .lt('created_at', getPendingSafePayCutoff())

      if (error) throw error
      return count ?? 0
    },
  })

  const confirmedOrdersCountQuery = useQuery({
    queryKey: CONFIRMED_ORDERS_COUNT_QUERY_KEY,
    retry: false,
    refetchInterval: 60_000,
    queryFn: async () => {
      const { count, error } = await supabase
        .from('orders')
        .select('id', { count: 'exact', head: true })
        .in('status', CONFIRMED_ORDER_STATUSES)

      if (error) throw error
      return count ?? 0
    },
  })

  const applicationsCountQuery = useQuery({
    queryKey: ['contact-submissions-count', 'admin'],
    retry: false,
    refetchInterval: 60_000,
    queryFn: async () => {
      const { count, error } = await supabase
        .from('contact_submissions')
        .select('id', { count: 'exact', head: true })

      if (error) throw error
      return count ?? 0
    },
  })

  const signOutMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ['admin-profile'] })
      navigate('/admin/login', { replace: true })
    },
  })

  const user = profileQuery.data
  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split('@')[0] ||
    'Admin'
  const avatarUrl =
    user?.user_metadata?.avatar_url ||
    user?.user_metadata?.picture ||
    ''

  return (
    <aside className={`fixed inset-y-0 left-0 z-30 flex w-[min(290px,calc(100vw-54px))] -translate-x-full flex-col border-r border-[#e8eee9] bg-white p-4 transition-transform md:w-55 md:translate-x-0 lg:w-62 ${isOpen ? 'translate-x-0' : ''}`} aria-label="Main navigation">
      <div className="flex min-h-12 items-center gap-2.5 border-b border-[#e8eee9] px-1 pb-4">
        <img className="size-9 shrink-0 rounded-[8px] object-contain" src="/logo.jpeg" alt="RUBABA logo" />
        <div className="flex min-w-0 flex-col">
          <strong className="text-sm leading-tight">RUBABA</strong>
          <span className="text-[11px] text-[#587264]">Admin Console</span>
        </div>
        <button className="ml-auto grid place-items-center border-0 bg-transparent p-1 text-[#587264] md:hidden" type="button" onClick={onClose} aria-label="Close navigation">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <nav className="flex flex-col gap-1.5 pt-5">
        {navigation.map(({ label, to, Icon, count, warning }) => (
          <NavLink
            className={({ isActive }) => `flex min-h-10 w-full items-center gap-2.75 rounded-[9px] px-3 text-left no-underline transition-colors ${isActive ? 'bg-[#176b2d] font-semibold text-white' : 'bg-transparent text-[#254534] hover:bg-[#f2f7f3]'}`}
            key={label}
            to={`${to}/${id}`}
            onClick={onClose}
          >
            <Icon size={16} aria-hidden="true" />
            <span className="text-[13px]">{label}</span>
            {count && <span className={`ml-auto rounded-full px-1.75 py-0.75 text-[10px] font-bold ${warning ? 'bg-[#fff0df] text-[#a45b20]' : 'bg-[#e4f2e7] text-[#176b2d]'}`}>{count}</span>}
            {label === 'Orders & Planting' && (
              <span
                className={`ml-auto rounded-full px-1.75 py-0.75 text-[10px] font-bold ${confirmedOrdersCountQuery.isError || confirmedOrdersCountQuery.data > 0 ? 'bg-[#fff0df] text-[#a45b20]' : 'bg-[#e4f2e7] text-[#176b2d]'}`}
                aria-label={
                  confirmedOrdersCountQuery.isError
                    ? `Could not load confirmed orders count: ${confirmedOrdersCountQuery.error.message}`
                    : `${confirmedOrdersCountQuery.data ?? 0} confirmed orders`
                }
                title={confirmedOrdersCountQuery.isError ? confirmedOrdersCountQuery.error.message : undefined}
              >
                {confirmedOrdersCountQuery.isLoading ? '…' : confirmedOrdersCountQuery.isError ? '!' : confirmedOrdersCountQuery.data}
              </span>
            )}
            {label === 'SafePay' && (
              <span
                className={`ml-auto rounded-full px-1.75 py-0.75 text-[10px] font-bold ${pendingSafePayCountQuery.isError || pendingSafePayCountQuery.data > 0 ? 'bg-[#fff0df] text-[#a45b20]' : 'bg-[#e4f2e7] text-[#176b2d]'}`}
                aria-label={
                  pendingSafePayCountQuery.isError
                    ? `Could not load pending SafePay count: ${pendingSafePayCountQuery.error.message}`
                    : `${pendingSafePayCountQuery.data ?? 0} pending SafePay orders`
                }
                title={pendingSafePayCountQuery.isError ? pendingSafePayCountQuery.error.message : undefined}
              >
                {pendingSafePayCountQuery.isLoading ? '…' : pendingSafePayCountQuery.isError ? '!' : pendingSafePayCountQuery.data}
              </span>
            )}
            {label === 'Applications' && (
              <span
                className={`ml-auto rounded-full px-1.75 py-0.75 text-[10px] font-bold ${applicationsCountQuery.isError || applicationsCountQuery.data > 0 ? 'bg-[#fff0df] text-[#a45b20]' : 'bg-[#e4f2e7] text-[#176b2d]'}`}
                aria-label={
                  applicationsCountQuery.isError
                    ? `Could not load applications count: ${applicationsCountQuery.error.message}`
                    : `${applicationsCountQuery.data ?? 0} contact applications`
                }
                title={applicationsCountQuery.isError ? applicationsCountQuery.error.message : undefined}
              >
                {applicationsCountQuery.isLoading ? '…' : applicationsCountQuery.isError ? '!' : applicationsCountQuery.data}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto border-t border-[#e8eee9] px-1 pt-3.5">
        <div className="flex min-w-0 items-center gap-2">
          {avatarUrl && failedAvatarUrl !== avatarUrl ? (
            <img
              className="size-9 shrink-0 rounded-full object-cover"
              src={avatarUrl}
              alt={`${displayName} profile`}
              referrerPolicy="no-referrer"
              onError={() => setFailedAvatarUrl(avatarUrl)}
            />
          ) : (
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#edf5ef] text-sm font-semibold text-[#176b2d]" aria-hidden="true">
              {displayName.charAt(0).toUpperCase()}
            </span>
          )}
          <div className="flex min-w-0 flex-1 flex-col">
            <strong className="truncate text-xs leading-relaxed" title={displayName}>{displayName}</strong>
            <span className="truncate text-[10px] text-[#587264]" title={user?.email || ''}>
              {user?.email || 'Admin account'}
            </span>
          </div>
          <button
            className="inline-flex min-h-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border-0 bg-[#edf5ef] px-2.5 text-[10px] font-semibold text-[#176b2d] transition-colors hover:bg-[#dcefe0] disabled:cursor-wait disabled:opacity-60"
            type="button"
            aria-label="Sign out of admin account"
            disabled={signOutMutation.isPending}
            onClick={() => signOutMutation.mutate()}
          >
            <LogOut size={14} aria-hidden="true" />
            {signOutMutation.isPending ? 'Signing out…' : 'Logout'}
          </button>
        </div>
        {profileQuery.isLoading && <p className="mb-0 mt-2 text-[10px] text-[#587264]">Loading admin profile…</p>}
        {profileQuery.isError && (
          <p className="mb-0 mt-2 text-[10px] text-[#974d19]" role="alert">
            Could not load admin profile: {profileQuery.error.message}
          </p>
        )}
        {signOutMutation.isError && (
          <p className="mb-0 mt-2 text-[10px] text-[#974d19]" role="alert">
            Could not sign out: {signOutMutation.error.message}
          </p>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
