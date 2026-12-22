import { useMemo, useState } from 'react'
import { ArrowDownToLine, CheckCircle2, ChevronDown, Search } from 'lucide-react'

const initialOrders = [
  { id: 'TREE-2026-00451', date: '21 Dec 2026', donor: 'Ayesha Khan', phone: '+92 300 5541209', council: 'UC-14 Gulberg III', trees: '1 Neem, 1 Mango', payment: 'PKR 600 • SafePay', method: 'SafePay', status: 'Paid', planted: '' },
  { id: 'TREE-2026-00450', date: '20 Dec 2026', donor: 'Bilal Ahmed', phone: '+92 321 4401928', council: 'UC-85 Model Town', trees: '3 Shisham', payment: 'PKR 900 • SafePay', method: 'SafePay', status: 'Planted', planted: '21 Dec' },
  { id: 'TREE-2026-00449', date: '20 Dec 2026', donor: 'Sana Tariq', phone: '+92 333 8912041', council: 'UC-51 Cavalry Ground', trees: '2 Mango', payment: 'PKR 700 • SafePay', method: 'SafePay', status: 'SafePay Pending', planted: '' },
  { id: 'TREE-2026-00448', date: '19 Dec 2026', donor: 'Farhan Qureshi', phone: '+92 345 2190441', council: 'UC-22 Ichhra', trees: '2 Amaltas', payment: 'Free Pledge', method: 'Free Pledge', status: 'Confirmed', planted: '' },
  { id: 'TREE-2026-00447', date: '18 Dec 2026', donor: 'Hira Siddiqui', phone: '+92 301 7741200', council: 'UC-14 Gulberg III', trees: '4 Neem', payment: 'PKR 1,000 • SafePay', method: 'SafePay', status: 'Planted', planted: '19 Dec' },
  { id: 'TREE-2026-00446', date: '18 Dec 2026', donor: 'Kamran Ashraf', phone: '+92 312 9084512', council: 'UC-85 Model Town', trees: '1 Guava, 1 Shisham', payment: 'PKR 580 • SafePay', method: 'SafePay', status: 'Paid', planted: '' },
]

const statusStyles = {
  Paid: 'bg-[#e7f4e9] text-[#17632c]',
  Planted: 'bg-[#e7f4e9] text-[#17632c]',
  Confirmed: 'bg-[#e7f4e9] text-[#17632c]',
  'SafePay Pending': 'bg-[#fff0df] text-[#974d19]',
}

function exportCsv(orders) {
  const headers = ['Order ID', 'Date', 'Donor', 'Phone', 'Union Council', 'Trees', 'Payment', 'Status']
  const rows = orders.map(({ id, date, donor, phone, council, trees, payment, status }) => [
    id, date, donor, phone, council, trees, payment, status,
  ])
  const csv = [headers, ...rows]
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
    .join('\r\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'sabz-civic-tree-orders.csv'
  link.click()
  URL.revokeObjectURL(url)
}

export function exportAllOrdersCsv() {
  exportCsv(initialOrders)
}

function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold leading-tight ${statusStyles[status]}`}>
      {status}
    </span>
  )
}

function OrderAction({ order }) {
  if (order.status === 'Planted') {
    return (
      <div className="flex flex-col items-end gap-0.5 text-[10px] font-medium leading-tight text-[#176b2d]">
        <span className="inline-flex items-center gap-1"><CheckCircle2 size={12} /> Planted {order.planted}</span>
        <button className="border-0 bg-transparent p-0 text-[#176b2d] underline-offset-2 hover:underline" type="button">Resend Email</button>
      </div>
    )
  }

  const label = order.status === 'SafePay Pending' ? 'Verify Again' : 'Upload Proof'
  const styles = order.status === 'SafePay Pending'
    ? 'bg-[#fff0df] text-[#974d19]'
    : 'bg-[#e7f4e9] text-[#17632c]'

  return <button className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles}`} type="button">{label}</button>
}

function OrderRow({ order, onStatusChange }) {
  return (
    <tr className="border-t border-[#e8eee9]">
      <td className="px-2 py-2.5 text-[10px] leading-[1.4] text-[#176b2d]">
        <span className="block font-medium">{order.id}</span>
        <span className="text-[#324c3c]">{order.date}</span>
      </td>
      <td className="px-2 py-2.5">
        <span className="block font-medium text-[#123b27]">{order.donor}</span>
        <span className="text-[10px] text-[#587264]">{order.phone}</span>
      </td>
      <td className="px-2 py-2.5">{order.council}</td>
      <td className="px-2 py-2.5">
        <span className="block">{order.trees}</span>
        <span className="text-[10px] text-[#587264]">{order.payment}</span>
      </td>
      <td className="px-2 py-2.5">
        <label className="sr-only" htmlFor={`status-${order.id}`}>Update status for {order.id}</label>
        <span className="relative inline-flex items-center">
          <select
            className={`max-w-full appearance-none rounded-full border-0 py-1 pl-2.5 pr-6 text-[10px] font-semibold ${statusStyles[order.status]}`}
            id={`status-${order.id}`}
            value={order.status}
            onChange={(event) => onStatusChange(order.id, event.target.value)}
          >
            <option>Paid</option>
            <option>Planted</option>
            <option>SafePay Pending</option>
            <option>Confirmed</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2" size={11} aria-hidden="true" />
        </span>
      </td>
      <td className="px-2 py-2.5 text-right"><OrderAction order={order} /></td>
    </tr>
  )
}

function OrderCard({ order, onStatusChange }) {
  return (
    <article className="rounded-xl border border-[#e8eee9] bg-white p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="m-0 text-[11px] font-semibold text-[#176b2d]">{order.id}</p>
          <p className="mb-0 mt-1 text-[10px] text-[#587264]">{order.date}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 text-[11px]">
        <div>
          <span className="block text-[10px] text-[#587264]">Donor &amp; Phone</span>
          <span className="font-medium">{order.donor}</span>
          <span className="block text-[10px] text-[#587264]">{order.phone}</span>
        </div>
        <div>
          <span className="block text-[10px] text-[#587264]">Union Council</span>
          <span>{order.council}</span>
        </div>
        <div>
          <span className="block text-[10px] text-[#587264]">Trees &amp; Payment</span>
          <span>{order.trees}</span>
          <span className="block text-[10px] text-[#587264]">{order.payment}</span>
        </div>
        <div className="flex items-end justify-end">
          <OrderAction order={order} />
        </div>
      </div>
      <label className="sr-only" htmlFor={`mobile-status-${order.id}`}>Update status for {order.id}</label>
      <select
        className={`mt-3 w-full rounded-lg border border-[#e8eee9] px-2.5 py-2 text-xs font-medium ${statusStyles[order.status]}`}
        id={`mobile-status-${order.id}`}
        value={order.status}
        onChange={(event) => onStatusChange(order.id, event.target.value)}
      >
        <option>Paid</option>
        <option>Planted</option>
        <option>SafePay Pending</option>
        <option>Confirmed</option>
      </select>
    </article>
  )
}

function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [councilFilter, setCouncilFilter] = useState('All Union Councils')
  const [methodFilter, setMethodFilter] = useState('All Payment Methods')

  const councils = useMemo(() => [...new Set(orders.map((order) => order.council))], [orders])
  const filteredOrders = orders.filter((order) => {
    const searchable = `${order.id} ${order.donor} ${order.phone}`.toLowerCase()
    return (
      searchable.includes(query.toLowerCase()) &&
      (statusFilter === 'All Statuses' || order.status === statusFilter) &&
      (councilFilter === 'All Union Councils' || order.council === councilFilter) &&
      (methodFilter === 'All Payment Methods' || order.method === methodFilter)
    )
  })

  const updateStatus = (id, status) => {
    setOrders((currentOrders) => currentOrders.map((order) => (
      order.id === id
        ? { ...order, status, planted: status === 'Planted' && !order.planted ? 'Today' : order.planted }
        : order
    )))
  }

  return (
    <div className="space-y-3">
      <section className="grid gap-2 rounded-xl border border-[#e8eee9] bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-2.5">
        <label className="relative block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#587264]" size={15} aria-hidden="true" />
          <span className="sr-only">Search orders by ID, donor, or phone</span>
          <input
            className="h-10 w-full rounded-lg border border-[#e8eee9] bg-[#fbfcfb] pl-9 pr-3 text-xs text-[#123b27] outline-none placeholder:text-[#7b8d82] focus:border-[#176b2d]"
            placeholder="Search Order ID, donor, or phone..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          <span className="sr-only">Filter by status</span>
          <select className="h-10 w-full rounded-lg border border-[#e8eee9] bg-[#fbfcfb] px-3 text-xs text-[#365442] outline-none focus:border-[#176b2d]" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option>All Statuses</option>
            <option>Paid</option>
            <option>Planted</option>
            <option>SafePay Pending</option>
            <option>Confirmed</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Filter by Union Council</span>
          <select className="h-10 w-full rounded-lg border border-[#e8eee9] bg-[#fbfcfb] px-3 text-xs text-[#365442] outline-none focus:border-[#176b2d]" value={councilFilter} onChange={(event) => setCouncilFilter(event.target.value)}>
            <option>All Union Councils</option>
            {councils.map((council) => <option key={council}>{council}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Filter by payment method</span>
          <select className="h-10 w-full rounded-lg border border-[#e8eee9] bg-[#fbfcfb] px-3 text-xs text-[#365442] outline-none focus:border-[#176b2d]" value={methodFilter} onChange={(event) => setMethodFilter(event.target.value)}>
            <option>All Payment Methods</option>
            <option>SafePay</option>
            <option>Free Pledge</option>
          </select>
        </label>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#e8eee9]/70 bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h2 className="m-0 text-sm font-semibold text-[#12602a] sm:text-base">All Tree Orders</h2>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#e7f4e9] px-2.5 py-1 text-[10px] font-semibold text-[#17632c]">{filteredOrders.length} orders shown</span>
            <button className="inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-[#176b2d] px-2.5 text-[10px] font-semibold text-white sm:hidden" type="button" onClick={() => exportCsv(filteredOrders)}>
              <ArrowDownToLine size={13} aria-hidden="true" /> CSV
            </button>
          </div>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[790px] border-collapse text-left text-[10px] text-[#263f31]">
            <thead className="text-[10px] font-semibold text-[#476253]">
              <tr className="border-b border-[#e8eee9]">
                <th className="px-1.5 py-2">Order ID &amp; Date</th>
                <th className="px-1.5 py-2">Donor &amp; Phone</th>
                <th className="px-1.5 py-2">Union Council</th>
                <th className="px-1.5 py-2">Trees &amp; Payment</th>
                <th className="px-1.5 py-2">Status</th>
                <th className="px-1.5 py-2 text-right">Planting &amp; Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => <OrderRow key={order.id} order={order} onStatusChange={updateStatus} />)}
            </tbody>
          </table>
          {filteredOrders.length === 0 && <p className="m-0 px-2 py-8 text-center text-sm text-[#587264]">No orders match these filters.</p>}
        </div>

        <div className="space-y-2.5 md:hidden">
          {filteredOrders.map((order) => <OrderCard key={order.id} order={order} onStatusChange={updateStatus} />)}
          {filteredOrders.length === 0 && <p className="m-0 px-2 py-8 text-center text-sm text-[#587264]">No orders match these filters.</p>}
          <button className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[#eaf4ec] text-xs font-semibold text-[#176b2d]" type="button" onClick={() => exportCsv(filteredOrders)}>
            <ArrowDownToLine size={14} aria-hidden="true" /> Export CSV
          </button>
        </div>
      </section>
    </div>
  )
}

export default OrdersPage
