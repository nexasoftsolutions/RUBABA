import { ADMIN_ALL_ORDERS_QUERY_KEY, ADMIN_AREAS_QUERY_KEY, CONFIRMED_ORDER_STATUSES, fetchAllAdminOrders } from '@/features/admin/lib/orderQueries.js'
import { exportDashboardMonthlyReportExcel, exportOrdersExcel } from '@/features/admin/lib/exportAdminExcel.js'
import { Building2, CircleDollarSign, FileSpreadsheet, Leaf, Search, UsersRound } from 'lucide-react'
import { getPendingSafePayCutoff } from '@/features/admin/lib/safepayQueries.js'
import { useForm, useWatch } from 'react-hook-form'
import { NavLink, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import { useMemo } from 'react'

const EMPTY_LIST = []

const statusStyles = {
  Paid: 'bg-[#e7f4e9] text-[#17632c]',
  Confirmed: 'bg-[#e7f4e9] text-[#17632c]',
  Planted: 'bg-[#e7f4e9] text-[#17632c]',
  'Pending Payment': 'bg-[#fff0df] text-[#974d19]',
  Cancelled: 'bg-[#fce8e8] text-[#9b2c2c]',
}

async function fetchRegisteredUserCount() {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession()
  if (sessionError) throw sessionError
  if (!session?.access_token) throw new Error('Your admin session has expired. Sign in again.')

  const response = await fetch('/api/admin-user-count', {
    headers: { Authorization: `Bearer ${session.access_token}` },
  })
  const result = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(result?.error || `Could not load registered users (HTTP ${response.status}).`)
  }
  if (!Number.isInteger(result?.userCount)) {
    throw new Error('The registered user count response was invalid.')
  }
  return result.userCount
}

function formatNumber(value) {
  return (Number(value) || 0).toLocaleString('en-PK')
}

function formatAmount(value) {
  return `PKR ${formatNumber(value)}`
}

function formatTrees(trees) {
  if (!Array.isArray(trees) || trees.length === 0) return 'Tree donation'
  return trees.map((tree) => `${Number(tree.qty) || 0} ${tree.name || 'Tree'}`).join(', ')
}

function countTrees(trees) {
  if (!Array.isArray(trees)) return 0
  return trees.reduce((total, tree) => total + Math.max(0, Number(tree.qty) || 0), 0)
}

function getDateStart(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
}

function getWeekStart(date) {
  const daysSinceMonday = (date.getDay() + 6) % 7
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - daysSinceMonday).getTime()
}

function formatOrderDate(value) {
  if (!value) return 'Date unavailable'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function MetricCard({ label, value, detail, Icon, tone }) {
  return (
    <article className="min-w-0 rounded-2xl border border-[#e8eee9] bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:min-h-36 sm:p-5">
      <div className="flex items-center justify-between gap-2 text-[10px] text-[#364d40] sm:text-xs">
        <span>{label}</span>
        <span className={`grid size-7 shrink-0 place-items-center rounded-full sm:size-8 ${tone === 'orange' ? 'bg-[#fff0df] text-[#ac642c]' : 'bg-[#e8f4eb] text-[#176b2d]'}`}>
          <Icon size={16} aria-hidden="true" />
        </span>
      </div>
      <p className="my-3 text-[clamp(20px,6vw,27px)] font-bold leading-[1.18] tracking-[-0.04em] text-[#123d2a] sm:my-3 sm:text-[30px]">{value}</p>
      <p className="m-0 text-[9px] leading-snug text-[#477354] sm:text-[11px]">{detail}</p>
    </article>
  )
}

function Dashboard() {

  const { id } = useParams()
  
  const { register, control } = useForm({
    defaultValues: { query: '', statusFilter: 'All statuses' },
  })
  const search = useWatch({ control, name: 'query' }) || ''
  const statusFilter = useWatch({ control, name: 'statusFilter' }) || 'All statuses'

  const ordersQuery = useQuery({
    queryKey: ADMIN_ALL_ORDERS_QUERY_KEY,
    retry: false,
    refetchInterval: 60_000,
    queryFn: () => fetchAllAdminOrders(supabase),
  })
  const areasQuery = useQuery({
    queryKey: ADMIN_AREAS_QUERY_KEY,
    retry: false,
    refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('union_councils')
        .select('id, uc_name, is_active')
        .eq('province', 'Punjab')

      if (error) throw error
      return data ?? []
    },
  })
  const volunteersQuery = useQuery({
    queryKey: ['admin-dashboard-volunteers'],
    retry: false,
    refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('volunteer_applications')
        .select('status')

      if (error) throw error
      return data ?? []
    },
  })
  const contactApplicationsQuery = useQuery({
    queryKey: ['admin-dashboard-contact-applications'],
    retry: false,
    refetchInterval: 60_000,
    queryFn: async () => {
      const { count, error } = await supabase
        .from('contact_submissions')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'pending')

      if (error) throw error
      return count ?? 0
    },
  })
  const userCountQuery = useQuery({
    queryKey: ['admin-dashboard-user-count'],
    retry: false,
    refetchInterval: 5 * 60_000,
    queryFn: fetchRegisteredUserCount,
  })

  const orders = ordersQuery.data ?? EMPTY_LIST
  const areas = areasQuery.data ?? EMPTY_LIST
  const volunteers = volunteersQuery.data ?? EMPTY_LIST
  const pendingContactApplications = contactApplicationsQuery.data ?? 0
  const analytics = useMemo(() => {
    const now = new Date()
    const todayStart = getDateStart(now)
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime()
    const weekStart = getWeekStart(now)
    const pendingCutoff = new Date(getPendingSafePayCutoff()).getTime()
    const countableOrders = orders.filter((order) => order.status !== 'Cancelled')
    const confirmedOrders = orders.filter((order) => CONFIRMED_ORDER_STATUSES.includes(order.status))

    const donationOrders = confirmedOrders.filter((order) => Number(order.total_price) > 0)
    const totalDonations = donationOrders.reduce((total, order) => total + (Number(order.total_price) || 0), 0)
    const donationsThisMonth = donationOrders.reduce((total, order) => (
      new Date(order.created_at).getTime() >= monthStart
        ? total + (Number(order.total_price) || 0)
        : total
    ), 0)
    const donationsThisWeek = donationOrders.reduce((total, order) => (
      new Date(order.created_at).getTime() >= weekStart
        ? total + (Number(order.total_price) || 0)
        : total
    ), 0)

    let totalTrees = 0
    let plantedTrees = 0
    const councilTotals = new Map()
    for (const order of confirmedOrders) {
      const quantity = countTrees(order.trees)
      totalTrees += quantity
      if (order.status === 'Planted') plantedTrees += quantity
      if (!order.union_council) continue

      const council = councilTotals.get(order.union_council) || { name: order.union_council, trees: 0, planted: 0 }
      council.trees += quantity
      if (order.status === 'Planted') council.planted += quantity
      councilTotals.set(order.union_council, council)
    }

    const topCouncils = [...councilTotals.values()]
      .sort((first, second) => second.trees - first.trees)
      .slice(0, 4)
      .map((council) => ({
        ...council,
        progress: council.trees > 0 ? Math.round((council.planted / council.trees) * 100) : 0,
      }))
    const pendingSafePayCount = orders.filter((order) => (
      order.status === 'Pending Payment' &&
      new Date(order.created_at).getTime() < pendingCutoff
    )).length
    const pendingVolunteers = volunteers.filter(
      (application) => application.status?.toLowerCase() === 'pending',
    ).length
    const approvedVolunteers = volunteers.filter(
      (application) => application.status?.toLowerCase() === 'approved',
    ).length
    const activeAreas = areas.filter((area) => area.is_active)

    return {
      totalDonations,
      donationsThisMonth,
      donationsThisWeek,
      ordersToday: countableOrders.filter((order) => new Date(order.created_at).getTime() >= todayStart).length,
      ordersThisMonth: countableOrders.filter((order) => new Date(order.created_at).getTime() >= monthStart).length,
      totalOrders: countableOrders.length,
      totalTrees,
      plantedTrees,
      queuedTrees: Math.max(totalTrees - plantedTrees, 0),
      topCouncils,
      pendingSafePayCount,
      pendingVolunteers,
      approvedVolunteers,
      activeAreaCount: activeAreas.length,
    }
  }, [orders, areas, volunteers])

  const statuses = useMemo(
    () => [...new Set(orders.map((order) => order.status))].sort(),
    [orders],
  )
  const searchTerm = search.trim().toLowerCase()
  const filteredOrders = orders.filter((order) => {
    const searchable = `${order.order_code || order.id} ${order.full_name || ''} ${order.union_council || ''}`.toLowerCase()
    return (
      searchable.includes(searchTerm) &&
      (statusFilter === 'All statuses' || order.status === statusFilter)
    )
  })
  const recentOrders = filteredOrders.slice(0, 10)
  const errors = [
    ['Orders', ordersQuery.error],
    ['Areas', areasQuery.error],
    ['Volunteers', volunteersQuery.error],
    ['Contact applications', contactApplicationsQuery.error],
    ['Registered users', userCountQuery.error],
  ].filter(([, error]) => error)

  const exportOrders = recentOrders.map((order) => ({
    id: order.order_code || order.id,
    date: formatOrderDate(order.created_at),
    donor: order.full_name || 'Donor',
    phone: '',
    council: order.union_council || 'Not specified',
    trees: formatTrees(order.trees),
    payment: Number(order.total_price) > 0 ? formatAmount(order.total_price) : 'Free Pledge',
    status: order.status,
  }))
  const now = new Date()
  const monthLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(now)
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const reportDataLoading =
    ordersQuery.isLoading ||
    areasQuery.isLoading ||
    volunteersQuery.isLoading ||
    userCountQuery.isLoading
  const reportDataError =
    ordersQuery.isError || areasQuery.isError || volunteersQuery.isError
  const exportMonthlyReport = () => exportDashboardMonthlyReportExcel({
    month: monthLabel,
    generatedOn: formatOrderDate(now.toISOString()),
    fileName: `rubaba-monthly-report-${monthKey}.xls`,
    donationsThisMonth: `PKR ${formatNumber(analytics.donationsThisMonth)}`,
    ordersToday: formatNumber(analytics.ordersToday),
    ordersThisMonth: formatNumber(analytics.ordersThisMonth),
    totalOrders: formatNumber(analytics.totalOrders),
    totalTrees: formatNumber(analytics.totalTrees),
    plantedTrees: formatNumber(analytics.plantedTrees),
    queuedTrees: formatNumber(analytics.queuedTrees),
    registeredUsers: userCountQuery.isError ? 'Unavailable' : formatNumber(userCountQuery.data),
    activeAreaCount: formatNumber(analytics.activeAreaCount),
    approvedVolunteers: formatNumber(analytics.approvedVolunteers),
    pendingSafePayCount: formatNumber(analytics.pendingSafePayCount),
    pendingVolunteers: formatNumber(analytics.pendingVolunteers),
    topCouncils: analytics.topCouncils,
  })

  return (
    <>
      <div className="mb-3 flex justify-end">
        <button
          className="inline-flex min-h-9.5 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#eaf4ec] px-3 text-[10px] font-semibold text-[#176b2d] transition-colors hover:bg-[#d9eedc] disabled:cursor-wait disabled:opacity-60"
          disabled={reportDataLoading || reportDataError}
          type="button"
          onClick={exportMonthlyReport}
        >
          <FileSpreadsheet size={15} aria-hidden="true" />
          Export Monthly Report
        </button>
      </div>
      {errors.length > 0 && (
        <div className="mb-3 rounded-[10px] border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800" role="alert">
          Some dashboard data could not be loaded: {errors.map(([label, error]) => `${label}: ${error.message}`).join(' • ')}
        </div>
      )}

      <section className="grid grid-cols-2 gap-2.5 sm:gap-4" aria-label="Campaign overview">
        <MetricCard
          label="Total Donations"
          value={ordersQuery.isLoading ? '…' : formatAmount(analytics.totalDonations)}
          detail={ordersQuery.isLoading ? 'Loading orders…' : `+${formatAmount(analytics.donationsThisWeek)} this week`}
          Icon={CircleDollarSign}
          tone="green"
        />
        <MetricCard
          label="Orders (Today / Month)"
          value={ordersQuery.isLoading ? '…' : `${formatNumber(analytics.ordersToday)} / ${formatNumber(analytics.ordersThisMonth)}`}
          detail={ordersQuery.isLoading ? 'Loading orders…' : `${formatNumber(analytics.totalOrders)} total orders`}
          Icon={Building2}
          tone="green"
        />
        <MetricCard
          label="Total Trees Pledged"
          value={ordersQuery.isLoading ? '…' : formatNumber(analytics.totalTrees)}
          detail={ordersQuery.isLoading ? 'Loading orders…' : `${formatNumber(analytics.plantedTrees)} planted • ${formatNumber(analytics.queuedTrees)} queued`}
          Icon={Leaf}
          tone="green"
        />
        <MetricCard
          label="Registered Users"
          value={userCountQuery.isLoading ? '…' : userCountQuery.isError ? '—' : formatNumber(userCountQuery.data)}
          detail={areasQuery.isLoading || volunteersQuery.isLoading
            ? 'Loading areas and volunteers…'
            : `${formatNumber(analytics.activeAreaCount)} UCs • ${formatNumber(analytics.approvedVolunteers)} Volunteers`}
          Icon={UsersRound}
          tone="orange"
        />
      </section>

      <section className="mt-3 grid grid-cols-1 gap-3 sm:mt-4.5 sm:gap-4 lg:grid-cols-[1.08fr_0.92fr]">
        <article className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-5">
          <div className="mb-3 flex min-h-7.5 items-center justify-between gap-3">
            <h2 className="m-0 text-[15px] font-semibold tracking-tight text-[#12602a] sm:text-[17px]">Top Union Councils</h2>
            <span className="text-[10px] text-[#435c4b] sm:text-[11px]">By trees pledged</span>
          </div>
          {ordersQuery.isLoading && <p className="m-0 text-xs text-[#587264]">Loading council totals…</p>}
          {!ordersQuery.isLoading && analytics.topCouncils.length === 0 && <p className="m-0 text-xs text-[#587264]">No confirmed tree orders yet.</p>}
          <div className="flex flex-col gap-3">
            {analytics.topCouncils.map((council) => (
              <div className="min-w-0" key={council.name}>
                <div className="mb-1.5 flex justify-between gap-2 text-[11px] text-[#355342] sm:text-xs">
                  <span className="truncate">{council.name}</span>
                  <span className="shrink-0 text-[#176b2d]">{formatNumber(council.trees)} trees</span>
                </div>
                <div className="h-1.75 overflow-hidden rounded-full bg-[#edf3ee]" role="progressbar" aria-label={`${council.name} planted progress`} aria-valuenow={council.progress} aria-valuemin="0" aria-valuemax="100">
                  <span className="block h-full rounded-full bg-[#176b2d]" style={{ width: `${council.progress}%` }} />
                </div>
                <span className="mt-1 block text-right text-[9px] text-[#587264]">{council.progress}% planted</span>
              </div>
            ))}
          </div>
        </article>

        <article className="min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-5">
          <div className="mb-3 flex min-h-7.5 items-center justify-between gap-3">
            <h2 className="m-0 text-[15px] font-semibold tracking-tight text-[#12602a] sm:text-[17px]">Operations Queue</h2>
            <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold leading-tight ${analytics.pendingSafePayCount || analytics.pendingVolunteers || pendingContactApplications ? 'bg-[#fff0df] text-[#974d19]' : 'bg-[#e7f4e9] text-[#17632c]'}`}>
              {analytics.pendingSafePayCount || analytics.pendingVolunteers || pendingContactApplications ? 'Needs Review' : 'Up to date'}
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="flex min-h-16 items-center justify-between gap-2 rounded-[12px] bg-[#f5f8f6] p-2.5 sm:p-3">
              <div className="flex min-w-0 flex-col gap-1">
                <strong className="text-[11px] font-semibold sm:text-xs">
                  {ordersQuery.isLoading ? 'Loading SafePay queue…' : `${formatNumber(analytics.pendingSafePayCount)} Pending SafePay Orders`}
                </strong>
                <span className="text-[10px] text-[#587264] sm:text-[11px]">Awaiting review for over 10 minutes</span>
              </div>
              <NavLink className="shrink-0 rounded-[8px] bg-[#125623] px-2 py-2 text-[9px] font-semibold text-white no-underline sm:px-2.5 sm:text-[10px]" to={`/admin/safepay/${id}`}>
                Review
              </NavLink>
            </div>
            <div className="flex min-h-16 items-center justify-between gap-2 rounded-[12px] bg-[#f5f8f6] p-2.5 sm:p-3">
              <div className="flex min-w-0 flex-col gap-1">
                <strong className="text-[11px] font-semibold sm:text-xs">
                  {volunteersQuery.isLoading ? 'Loading applications…' : `${formatNumber(analytics.pendingVolunteers)} Volunteer Applications`}
                </strong>
                <span className="text-[10px] text-[#587264] sm:text-[11px]">Awaiting admin approval</span>
              </div>
              <NavLink className="shrink-0 rounded-[8px] bg-[#eaf4ec] px-2.5 py-2 text-[10px] font-semibold text-[#176b2d] no-underline" to={`/admin/volunteers/${id}`}>
                Review
              </NavLink>
            </div>
            <div className="flex min-h-16 items-center justify-between gap-2 rounded-[12px] bg-[#f5f8f6] p-2.5 sm:p-3">
              <div className="flex min-w-0 flex-col gap-1">
                <strong className="text-[11px] font-semibold sm:text-xs">
                  {contactApplicationsQuery.isLoading
                    ? 'Loading contact applications…'
                    : `${formatNumber(pendingContactApplications)} Contact Applications`}
                </strong>
                <span className="text-[10px] text-[#587264] sm:text-[11px]">Awaiting admin approval</span>
              </div>
              <NavLink className="shrink-0 rounded-[8px] bg-[#eaf4ec] px-2.5 py-2 text-[10px] font-semibold text-[#176b2d] no-underline" to={`/admin/applications/${id}`}>
                Review
              </NavLink>
            </div>
          </div>
        </article>
      </section>

      <section className="mt-3 min-w-0 rounded-2xl border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:mt-4.5 sm:p-5">
        <div className="mb-2.5 flex min-h-7.5 items-center justify-between gap-3">
          <h2 className="m-0 text-[15px] font-semibold tracking-tight text-[#12602a] sm:text-[17px]">Recent Orders &amp; Planting Status</h2>
          <button
            className="inline-flex min-h-7.5 shrink-0 cursor-pointer items-center gap-1.5 rounded-[8px] bg-[#eaf4ec] px-2.5 text-[10px] font-semibold text-[#176b2d]"
            disabled={recentOrders.length === 0}
            type="button"
            onClick={() => exportOrdersExcel(exportOrders)}
          >
            <FileSpreadsheet size={14} aria-hidden="true" /> Export Excel (.xls)
          </button>
        </div>
        <div className="mb-3 grid gap-2 sm:grid-cols-[1fr_220px]">
          <label className="relative block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#587264]" size={14} aria-hidden="true" />
            <span className="sr-only">Search recent orders</span>
            <input
              className="h-9 w-full rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] pl-9 pr-3 text-xs text-[#123b27] outline-none placeholder:text-[#7b8d82] focus:border-[#176b2d]"
              placeholder="Search ID, donor, or Union Council..."
              {...register('query')}
            />
          </label>
          <label>
            <span className="sr-only">Filter recent orders by status</span>
            <select className="h-9 w-full cursor-pointer rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] px-3 text-xs text-[#365442] outline-none focus:border-[#176b2d]" {...register('statusFilter')}>
              <option>All statuses</option>
              {statuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
        </div>
        {ordersQuery.isLoading && <p className="m-0 py-6 text-center text-xs text-[#587264]">Loading orders…</p>}
        {!ordersQuery.isLoading && !ordersQuery.isError && (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-172.5 border-collapse text-left">
              <thead className="text-[10px] font-semibold text-[#476253]">
                <tr>
                  <th className="py-2 px-2">Order ID</th>
                  <th className="py-2 px-2">Donor</th>
                  <th className="py-2 px-2">Union Council</th>
                  <th className="py-2 px-2">Trees</th>
                  <th className="py-2 px-2">Status</th>
                  <th className="py-2 px-2 text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="text-[11px] text-[#324c3c]">
                {recentOrders.map((order) => {
                  const isPending = order.status === 'Pending Payment'
                  return (
                    <tr className="border-t border-[#e8eee9]" key={order.id}>
                      <td className="py-3 px-2 font-medium text-[#176b2d]">{order.order_code || order.id}</td>
                      <td className="px-2">{order.full_name || 'Donor'}</td>
                      <td className="px-2">{order.union_council || 'Not specified'}</td>
                      <td className="px-2">{formatTrees(order.trees)}</td>
                      <td className="py-3 px-2">
                        <span className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold leading-tight ${statusStyles[order.status] || 'bg-[#edf3ee] text-[#476253]'}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right">
                        <NavLink className="font-medium text-[#176b2d] underline-offset-2 hover:underline" to={isPending ? `/admin/safepay/${id}` : `/admin/orders/${id}`}>
                          {isPending ? 'Review Payment' : 'View Order'}
                        </NavLink>
                      </td>
                    </tr>
                  )
                })}
                {recentOrders.length === 0 && (
                  <tr><td className="py-6 text-center text-[#587264]" colSpan={6}>No orders match these filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}

export default Dashboard
