function escapeXml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function downloadExcelWorkbook(rows, fileName, sheetName) {
  const xmlRows = rows.map((row) => (
    `<Row>${row.map((value) => {
      const type = typeof value === 'number' && Number.isFinite(value) ? 'Number' : 'String'
      return `<Cell><Data ss:Type="${type}">${escapeXml(value)}</Data></Cell>`
    }).join('')}</Row>`
  )).join('')
  const workbook = `<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="${escapeXml(sheetName)}"><Table>${xmlRows}</Table></Worksheet></Workbook>`
  const url = URL.createObjectURL(new Blob([workbook], { type: 'application/vnd.ms-excel;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}

export function exportExcelTable(rows, fileName, sheetName) {
  downloadExcelWorkbook(rows, fileName, sheetName)
}

export function exportOrdersExcel(orders) {
  const headers = ['Order ID', 'Date', 'Donor', 'Phone', 'Union Council', 'Trees', 'Payment', 'Status']
  const rows = orders.map(({ id, date, donor, phone, council, trees, payment, status }) => [
    id, date, donor, phone, council, trees, payment, status,
  ])
  downloadExcelWorkbook([headers, ...rows], 'rubaba-tree-orders.xls', 'Orders')
}

export function exportDashboardMonthlyReportExcel(report) {
  const rows = [
    ['RUBABA Monthly Dashboard Report', report.month],
    ['Generated on', report.generatedOn],
    [],
    ['Metric', 'Value'],
    ['Donations this month', report.donationsThisMonth],
    ['Orders today', report.ordersToday],
    ['Orders this month', report.ordersThisMonth],
    ['Total orders (excluding cancelled)', report.totalOrders],
    ['Trees pledged', report.totalTrees],
    ['Trees planted', report.plantedTrees],
    ['Trees queued', report.queuedTrees],
    ['Registered users', report.registeredUsers ?? 'Unavailable'],
    ['Active Union Councils', report.activeAreaCount],
    ['Approved volunteers', report.approvedVolunteers],
    ['Pending SafePay (over 10 minutes)', report.pendingSafePayCount],
    ['Pending volunteer applications', report.pendingVolunteers],
    [],
    ['Top Union Councils', 'Trees pledged', 'Trees planted', 'Progress (%)'],
    ...report.topCouncils.map((council) => [
      council.name,
      council.trees,
      council.planted,
      council.progress,
    ]),
  ]
  downloadExcelWorkbook(rows, report.fileName, 'Monthly Report')
}
