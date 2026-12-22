import { Navigate, Route, Routes, useLocation } from 'react-router'
import Dashboard from './Components/Dashboard.jsx'
import OrdersPage, { exportAllOrdersCsv } from './Components/OrdersPage.jsx'
import TreesPage from './Components/TreesPage.jsx'
import AreasPage from './Components/AreasPage.jsx'
import VolunteersPage from './Components/VolunteersPage.jsx'
import SafePayPage from './Components/SafePayPage.jsx'
import ReportsPage from './Components/ReportsPage.jsx'
import LoginPage from './Components/LoginPage.jsx'
import Sidebar from './Components/Sidebar.jsx'
import Header from './Components/Header.jsx'
import { useState } from 'react'

const pageDetails = { 
  '/dashboard': { title: 'Campaign Dashboard', description: 'Live overview of donations, planted trees, Union Councils, and SafePay status.' },
  '/orders': { title: 'Orders & Planting', description: 'Track every tree order, update statuses, upload planting proof photos, and export CSV.', exportLabel: 'Export CSV' },
  '/trees': { title: 'Trees Catalog', description: 'Add new tree species with pricing and descriptions, or manage previously added trees.', showAction: false },
  '/areas': { title: 'Areas & Union Councils', description: 'Add new Union Councils or cities and manage active plantation areas.', showAction: false },
  '/volunteers': { title: 'Volunteer Applications', description: 'Review volunteer sign-ups, contact applicants on WhatsApp, or delete requests.', showAction: false },
  '/safepay': { title: 'SafePay Pending Payments', description: 'Orders stuck in Pending Payment for more than 10 minutes. Re-verify trackers or record manual settlement.', showAction: false },
  '/reports': { title: 'Monthly Reports', description: 'Export monthly donation and plantation summaries in CSV or Excel format.', showAction: false },
}

function SectionPlaceholder({ title }) {
  return (
    <section className="rounded-2xl border border-[#e8eee9] bg-white p-6 shadow-[0_5px_18px_rgb(22_57_37_/_5%)] sm:p-8">
      <h2 className="m-0 text-xl font-semibold text-[#12602a]">{title}</h2>
      <p className="mb-0 mt-2 text-sm text-[#587264]">This section is ready for its dashboard content.</p>
    </section>
  )
}

function AdminLayout() {

  const { pathname } = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const currentPage = pageDetails[pathname] || pageDetails['/dashboard']

  return (
    <div className="min-h-screen bg-[#f5f8f6] text-[#123b27]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          className="fixed inset-0 z-[25] border-0 bg-[#0d2216]/40 md:hidden"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="min-h-screen md:ml-[220px] lg:ml-[248px]">
        <Header
          title={currentPage.title}
          description={currentPage.description}
          onMenuClick={() => setSidebarOpen(true)}
          onExport={pathname === '/orders' ? exportAllOrdersCsv : undefined}
          exportLabel={currentPage.exportLabel}
          showAction={currentPage.showAction}
        />
        <main className="mx-auto w-full max-w-[1600px] px-3 py-4 sm:px-5 sm:py-5 lg:px-7 lg:py-7">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/trees" element={<TreesPage />} />
            <Route path="/areas" element={<AreasPage />} />
            <Route path="/volunteers" element={<VolunteersPage />} />
            <Route path="/safepay" element={<SafePayPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

function App() {
  const { pathname } = useLocation()

  if (pathname === '/' || pathname === '/login') {
    return <LoginPage />
  }

  return <AdminLayout />
}

export default App
