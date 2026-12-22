// Moved unchanged from pages/OrdersPage.jsx (a component file may only export components).
import { initialOrders } from '@/features/admin/data/orders.js'

export function exportCsv(orders) {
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
