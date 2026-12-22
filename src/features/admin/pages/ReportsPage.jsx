import { useMemo, useState } from 'react'
import { ArrowDownToLine, FileSpreadsheet, MapPinned, Trees } from 'lucide-react'

const reportRows = [
  { area: 'UC-85 Model Town', city: 'Lahore', orders: 198, pledged: 540, planted: 490, total: 138500 },
  { area: 'UC-14 Gulberg III', city: 'Lahore', orders: 164, pledged: 430, planted: 380, total: 112000 },
  { area: 'UC-51 Cavalry Ground', city: 'Lahore', orders: 142, pledged: 390, planted: 310, total: 96400 },
  { area: 'UC-22 Ichhra', city: 'Lahore', orders: 86, pledged: 210, planted: 165, total: 41200 },
  { area: 'UC-08 Saddar Town', city: 'Rawalpindi', orders: 52, pledged: 110, planted: 75, total: 24400 },
]

const months = ['December 2026', 'November 2026', 'October 2026']

function formatCurrency(value) {
  return `PKR ${value.toLocaleString('en-US')}`
}

function downloadFile(contents, mimeType, fileName) {
  const url = URL.createObjectURL(new Blob([contents], { type: mimeType }))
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
    : ['Union Council', 'City', 'Orders', 'Trees Pledged', 'Planted', 'Total (PKR)']
  const values = rows.map((row) => breakdown === 'city'
    ? [row.area, row.orders, row.pledged, row.planted, row.total]
    : [row.area, row.city, row.orders, row.pledged, row.planted, row.total])

  return [headers, ...values]
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
    .join('\r\n')
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function toExcelXml(rows, breakdown) {
  const data = breakdown === 'city'
    ? [['City', 'Orders', 'Trees Pledged', 'Planted', 'Total (PKR)'], ...rows.map((row) => [row.area, row.orders, row.pledged, row.planted, row.total])]
    : [['Union Council', 'City', 'Orders', 'Trees Pledged', 'Planted', 'Total (PKR)'], ...rows.map((row) => [row.area, row.city, row.orders, row.pledged, row.planted, row.total])]
  const xmlRows = data.map((row) => (
    `<Row>${row.map((cell) => `<Cell><Data ss:Type="String">${escapeXml(cell)}</Data></Cell>`).join('')}</Row>`
  )).join('')

  return `<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="Monthly Report"><Table>${xmlRows}</Table></Worksheet></Workbook>`
}

function MetricCard({ label, value, detail, Icon, highlight = false }) {
  return (
    <article className="min-w-0 rounded-[12px] border border-[#e8eee9]/70 bg-white p-4 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-5">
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
    <>
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[620px] border-collapse text-left text-[11px]">
          <thead className="text-[10px] font-semibold text-[#476253]">
            <tr className="border-b border-[#e8eee9]">
              <th className="px-2 py-2.5">{groupingByCity ? 'City' : 'Union Council'}</th>
              {!groupingByCity && <th className="px-2 py-2.5">City</th>}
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
                <td className="px-2 py-3 text-[#365442]">{row.orders}</td>
                <td className="px-2 py-3 text-[#365442]">{row.pledged.toLocaleString()}</td>
                <td className="px-2 py-3 text-[#176b2d]">{row.planted.toLocaleString()}</td>
                <td className="px-2 py-3 text-right font-medium text-[#176b2d]">{formatCurrency(row.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-2 lg:hidden">
        {rows.map((row) => (
          <article className="rounded-[8px] border border-[#e8eee9] bg-[#fbfcfb] p-3" key={row.area}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="m-0 text-xs font-semibold text-[#123b27]">{row.area}</h3>
                {!groupingByCity && <p className="mb-0 mt-1 text-[10px] text-[#587264]">{row.city}</p>}
              </div>
              <span className="shrink-0 text-xs font-semibold text-[#176b2d]">{formatCurrency(row.total)}</span>
            </div>
            <dl className="mb-0 mt-3 grid grid-cols-3 gap-2 border-t border-[#e8eee9] pt-2 text-[10px]">
              <div><dt className="text-[#587264]">Orders</dt><dd className="mb-0 mt-0.5 text-[#365442]">{row.orders}</dd></div>
              <div><dt className="text-[#587264]">Pledged</dt><dd className="mb-0 mt-0.5 text-[#365442]">{row.pledged.toLocaleString()}</dd></div>
              <div><dt className="text-[#587264]">Planted</dt><dd className="mb-0 mt-0.5 text-[#176b2d]">{row.planted.toLocaleString()}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </>
  )
}

function ReportsPage() {
  const [month, setMonth] = useState(months[0])
  const [breakdown, setBreakdown] = useState('area')

  const visibleRows = useMemo(() => {
    if (breakdown === 'area') return reportRows

    const cityTotals = new Map()
    reportRows.forEach((row) => {
      const current = cityTotals.get(row.city) || { area: row.city, city: row.city, orders: 0, pledged: 0, planted: 0, total: 0 }
      current.orders += row.orders
      current.pledged += row.pledged
      current.planted += row.planted
      current.total += row.total
      cityTotals.set(row.city, current)
    })
    return [...cityTotals.values()]
  }, [breakdown])

  const breakdownLabel = breakdown === 'area' ? 'Union Council' : 'City'

  function exportCsv() {
    downloadFile(toCsv(visibleRows, breakdown), 'text/csv;charset=utf-8', `sabz-civic-report-${month.replace(/\s+/g, '-')}.csv`)
  }

  function exportExcel() {
    downloadFile(toExcelXml(visibleRows, breakdown), 'application/vnd.ms-excel;charset=utf-8', `sabz-civic-report-${month.replace(/\s+/g, '-')}.xls`)
  }

  return (
    <div className="space-y-3">
      <section className="grid grid-cols-1 gap-2.5 rounded-[12px] border border-[#e8eee9] bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:grid-cols-2 xl:grid-cols-[minmax(160px,1fr)_minmax(180px,1fr)_auto_auto] xl:items-end">
        <label className="block text-[10px] font-medium text-[#365442]">
          Select Month
          <select
            className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#365442] outline-none focus:border-[#176b2d]"
            value={month}
            onChange={(event) => setMonth(event.target.value)}
          >
            {months.map((availableMonth) => <option key={availableMonth}>{availableMonth}</option>)}
          </select>
        </label>

        <label className="block text-[10px] font-medium text-[#365442]">
          Breakdown By
          <select
            className="mt-1.5 h-10 w-full rounded-[8px] border border-[#e8eee9] bg-[#f7faf8] px-3 text-xs font-normal text-[#365442] outline-none focus:border-[#176b2d]"
            value={breakdown}
            onChange={(event) => setBreakdown(event.target.value)}
          >
            <option value="area">By Union Council (Area)</option>
            <option value="city">By City</option>
          </select>
        </label>

        <button className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-[8px] bg-[#e7f4e9] px-3 text-[10px] font-semibold text-[#17632c] transition-colors hover:bg-[#d9eedc]" type="button" onClick={exportCsv}>
          <ArrowDownToLine size={14} aria-hidden="true" />
          Export CSV
        </button>
        <button className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-[8px] bg-[#176b2d] px-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#125623]" type="button" onClick={exportExcel}>
          <FileSpreadsheet size={14} aria-hidden="true" />
          Export Excel (.xls)
        </button>
      </section>

      <section className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard label="Monthly Donations" value="PKR 412,500" detail="642 paid orders" Icon={ArrowDownToLine} highlight />
        <MetricCard label="Trees Pledged / Planted" value="1,680 / 1,420" detail="84.5% verified planted" Icon={Trees} />
        <MetricCard label="Active Union Councils" value="18 UCs" detail="Top: UC-85 Model Town" Icon={MapPinned} highlight />
      </section>

      <section className="min-w-0 rounded-[12px] border border-[#e8eee9]/70 bg-white p-3 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="m-0 text-sm font-semibold text-[#12602a] sm:text-base">{month} — By {breakdownLabel}</h2>
          <span className="text-[10px] text-[#587264]">Preview of export rows</span>
        </div>
        <ReportTable rows={visibleRows} breakdown={breakdown} />
      </section>
    </div>
  )
}

export default ReportsPage
