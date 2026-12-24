import { ADMIN_ALL_ORDERS_QUERY_KEY, ADMIN_AREAS_QUERY_KEY, CONFIRMED_ORDER_STATUSES, fetchAllAdminOrders } from '@/features/admin/lib/orderQueries.js'
import { ArrowDownToLine, FileSpreadsheet, MapPinned, Trees } from 'lucide-react'
import { exportExcelTable } from '@/features/admin/lib/exportAdminExcel.js'
import { useForm, useWatch } from 'react-hook-form'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import { useMemo } from 'react'

const EMPTY_LIST = []

function getMonthKey(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

function getCurrentMonthKey() {
  return getMonthKey(new Date())
}

function formatMonth(monthKey) {
  const date = new Date(`${monthKey}-01T12:00:00`)
  if (Number.isNaN(date.getTime())) return monthKey
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function formatNumber(value) {
  return (Number(value) || 0).toLocaleString('en-PK')
}

function formatCurrency(value) {
  return `PKR ${formatNumber(value)}`
}

function countTrees(trees) {
  if (!Array.isArray(trees)) return 0
  return trees.reduce((total, tree) => total + Math.max(0, Number(tree.qty) || 0), 0)
}

function downloadCsv(contents, fileName) {
  const url = URL.createObjectURL(new Blob([contents], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}

function toCsv(rows, breakdown) {
  const headers = breakdown === 'city'
    ? ['City', 'Orders', 'Trees Pledged', 'Planted', 'Total (PKR)']
    : ['Union Council', 'Tehsil', 'Orders', 'Trees Pledged', 'Planted', 'Total (PKR)']
  const values = rows.map((row) => breakdown === 'city'
    ? [row.area, row.orders, row.pledged, row.planted, row.total]
    : [row.area, row.city, row.orders, row.pledged, row.planted, row.total])

  return [headers, ...values]
    .map((row) => row.map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`).join(','))
    .join('\r\n')
}

function MetricCard({ label, value, detail, Icon, highlight = false }) {
  return (
    <article className="min-w-0 rounded-[12px] border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-5">
      <div className="flex items-center justify-between gap-2 text-[10px] text-[#365442]">
        <span>{label}</span>
        <Icon className="shrink-0 text-[#176b2d]" size={15} aria-hidden="true" />
      </div>
      <p className={`mb-0 mt-2 text-[clamp(22px,5vw,29px)] font-bold leading-tight tracking-[-0.035em] ${highlight ? 'text-[#176b2d]' : 'text-[#123b27]'}`}>{value}</p>
      <p className="mb-0 mt-1 text-[10px] text-[#587264]">{detail}</p>
    </article>
  )
}

function ReportTable({ rows, breakdown }) {
  const groupingByCity = breakdown === 'city'

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-155 border-collapse text-left text-[11px]">
        <thead className="text-[10px] font-semibold text-[#476253]">
          <tr className="border-b border-[#e8eee9]">
            <th className="px-2 py-2.5">{groupingByCity ? 'City / Tehsil' : 'Union Council'}</th>
            {!groupingByCity && <th className="px-2 py-2.5">Tehsil</th>}
            <th className="px-2 py-2.5">Orders</th>
            <th className="px-2 py-2.5">Trees Pledged</th>
            <th className="px-2 py-2.5">Planted</th>
            <th className="px-2 py-2.5 text-right">Total (PKR)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-b border-[#e8eee9] last:border-0" key={row.area}>
              <td className="px-2 py-3 font-medium text-[#123b27]">{row.area}</td>
              {!groupingByCity && <td className="px-2 py-3 text-[#365442]">{row.city}</td>}
              <td className="px-2 py-3 text-[#365442]">{formatNumber(row.orders)}</td>
              <td className="px-2 py-3 text-[#365442]">{formatNumber(row.pledged)}</td>
              <td className="px-2 py-3 text-[#176b2d]">{formatNumber(row.planted)}</td>
              <td className="px-2 py-3 text-right font-medium text-[#176b2d]">{formatCurrency(row.total)}</td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td className="px-2 py-8 text-center text-[#587264]" colSpan={groupingByCity ? 5 : 6}>
                No confirmed orders for this month.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

function ReportsPage() {
  const { register, control } = useForm({
    defaultValues: {
      month: getCurrentMonthKey(),
      breakdown: 'area',
    },
  })
  const month = useWatch({ control, name: 'month' }) || getCurrentMonthKey()
  const breakdown = useWatch({ control, name: 'breakdown' }) || 'area'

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

  const orders = ordersQuery.data ?? EMPTY_LIST
  const areas = areasQuery.data ?? EMPTY_LIST
  const monthOptions = useMemo(() => {
    const availableMonths = new Set([getCurrentMonthKey()])
    orders.forEach((order) => {
      if (CONFIRMED_ORDER_STATUSES.includes(order.status)) {
        const key = getMonthKey(order.created_at)
        if (key) availableMonths.add(key)
      }
    })
    return [...availableMonths].sort((first, second) => second.localeCompare(first))
  }, [orders])

  const monthOrders = useMemo(
    () => orders.filter((order) => (
      CONFIRMED_ORDER_STATUSES.includes(order.status) &&
      getMonthKey(order.created_at) === month
    )),
    [month, orders],
  )
  const visibleRows = useMemo(() => {
    const grouped = new Map()
    monthOrders.forEach((order) => {
      const tehsil = order.tehsil || 'Not specified'
      const area = breakdown === 'city'
        ? tehsil
        : order.union_council || 'Not specified'
      const row = grouped.get(area) || {
        area,
        city: tehsil,
        orders: 0,
        pledged: 0,
        planted: 0,
        total: 0,
      }
      const trees = countTrees(order.trees)
      row.orders += 1
      row.pledged += trees
      if (order.status === 'Planted') row.planted += trees
      row.total += Math.max(0, Number(order.total_price) || 0)
      grouped.set(area, row)
    })
    return [...grouped.values()].sort((first, second) => second.total - first.total)
  }, [breakdown, monthOrders])

  const summary = useMemo(() => visibleRows.reduce((totals, row) => ({
    orders: totals.orders + row.orders,
    pledged: totals.pledged + row.pledged,
    planted: totals.planted + row.planted,
    donations: totals.donations + row.total,
  }), { orders: 0, pledged: 0, planted: 0, donations: 0 }), [visibleRows])
  const activeAreaCount = areas.filter((area) => area.is_active).length
  const plantingProgress = summary.pledged > 0
    ? ((summary.planted / summary.pledged) * 100).toFixed(1)
    : '0.0'
  const reportLoading = ordersQuery.isLoading || areasQuery.isLoading
  const reportError = ordersQuery.error || areasQuery.error
  const exportRows = breakdown === 'city'
    ? [['City / Tehsil', 'Orders', 'Trees Pledged', 'Planted', 'Total (PKR)'], ...visibleRows.map((row) => [row.area, row.orders, row.pledged, row.planted, row.total])]
    : [['Union Council', 'Tehsil', 'Orders', 'Trees Pledged', 'Planted', 'Total (PKR)'], ...visibleRows.map((row) => [row.area, row.city, row.orders, row.pledged, row.planted, row.total])]
  const fileMonth = month || getCurrentMonthKey()

  function exportCsv() {
    downloadCsv(toCsv(visibleRows, breakdown), `rubaba-monthly-report-${fileMonth}.csv`)
  }

  function exportExcel() {
    exportExcelTable(exportRows, `rubaba-monthly-report-${fileMonth}.xls`, 'Monthly Report')
  }

  return (
    <div className="space-y-3">
      <section className="grid grid-cols-1 gap-2.5 rounded-[12px] border border-[#e8eee9] bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:grid-cols-2 xl:grid-cols-[minmax(160px,1fr)_minmax(180px,1fr)_auto_auto] xl:items-end">
        <label className="block text-[10px] font-medium text-[#365442]">
          Select Month
          <select
            className="mt-1.5 h-10 w-full cursor-pointer rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#365442] outline-none focus:border-[#176b2d]"
            {...register('month')}
          >
            {monthOptions.map((availableMonth) => <option key={availableMonth} value={availableMonth}>{formatMonth(availableMonth)}</option>)}
          </select>
        </label>

        <label className="block text-[10px] font-medium text-[#365442]">
          Breakdown By
          <select
            className="mt-1.5 h-10 w-full cursor-pointer rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#365442] outline-none focus:border-[#176b2d]"
            {...register('breakdown')}
          >
            <option value="area">By Union Council (Area)</option>
            <option value="city">By City / Tehsil</option>
          </select>
        </label>

        <button
          className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#e7f4e9] px-3 text-[10px] font-semibold text-[#17632c] transition-colors hover:bg-[#d9eedc] disabled:cursor-wait disabled:opacity-60"
          disabled={reportLoading || Boolean(reportError)}
          type="button"
          onClick={exportCsv}
        >
          <ArrowDownToLine size={14} aria-hidden="true" />
          Export CSV
        </button>
        <button
          className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#176b2d] px-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#125623] disabled:cursor-wait disabled:opacity-60"
          disabled={reportLoading || Boolean(reportError)}
          type="button"
          onClick={exportExcel}
        >
          <FileSpreadsheet size={14} aria-hidden="true" />
          Export Excel (.xls)
        </button>
      </section>

      {reportLoading && <p className="m-0 rounded-[10px] bg-white px-3 py-4 text-center text-xs text-[#587264]">Loading monthly report…</p>}
      {reportError && <p className="m-0 rounded-[10px] border border-red-200 bg-red-50 px-3 py-3 text-xs text-red-800" role="alert">Could not load report data: {reportError.message}</p>}

      <section className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          label="Monthly Donations"
          value={reportLoading ? '…' : reportError ? '—' : formatCurrency(summary.donations)}
          detail={reportLoading ? 'Loading orders…' : `${formatNumber(summary.orders)} confirmed orders`}
          Icon={ArrowDownToLine}
          highlight
        />
        <MetricCard
          label="Trees Pledged / Planted"
          value={reportLoading ? '…' : reportError ? '—' : `${formatNumber(summary.pledged)} / ${formatNumber(summary.planted)}`}
          detail={reportLoading ? 'Loading orders…' : `${plantingProgress}% planted`}
          Icon={Trees}
        />
        <MetricCard
          label="Active Union Councils"
          value={areasQuery.isLoading ? '…' : areasQuery.isError ? '—' : `${formatNumber(activeAreaCount)} UCs`}
          detail={visibleRows[0] ? `Top: ${visibleRows[0].area}` : 'No confirmed orders this month'}
          Icon={MapPinned}
          highlight
        />
      </section>

      <section className="min-w-0 rounded-[12px] border border-[#e8eee9]/70 bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37/5%)] sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="m-0 text-sm font-semibold text-[#12602a] sm:text-base">{formatMonth(month)} — By {breakdown === 'area' ? 'Union Council' : 'City / Tehsil'}</h2>
          <span className="text-[10px] text-[#587264]">Live confirmed-order data</span>
        </div>
        {!reportLoading && !reportError && <ReportTable rows={visibleRows} breakdown={breakdown} />}
      </section>
    </div>
  )
}

export default ReportsPage
