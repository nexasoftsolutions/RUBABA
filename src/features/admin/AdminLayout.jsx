import { Outlet, useLocation } from 'react-router'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import { useState } from 'react'
import './admin.css'

const pageDetails = {
  '/admin/dashboard': { title: 'Campaign Dashboard', description: 'Live overview of donations, planted trees, Union Councils, and SafePay status.', showAction: false },
  '/admin/orders': { title: 'Orders & Planting', description: 'Track confirmed tree orders, manage planting proof photos, and export the filtered list as Excel.', showAction: false },
  '/admin/trees': { title: 'Trees Catalog', description: 'Add new tree species with pricing and descriptions, or manage previously added trees.', showAction: false },
  '/admin/areas': { title: 'Areas & Union Councils', description: 'Add new Union Councils or cities and manage active plantation areas.', showAction: false },
  '/admin/volunteers': { title: 'Volunteer Applications', description: 'Review volunteer sign-ups, contact applicants on WhatsApp, or delete requests.', showAction: false },
  '/admin/applications': { title: 'Contact Applications', description: 'Review contact form submissions, approve requests, contact applicants on WhatsApp, or delete submissions.', showAction: false },
  '/admin/safepay': { title: 'SafePay Pending Payments', description: 'Orders stuck in Pending Payment for more than 10 minutes. Re-verify trackers or record manual settlement.', showAction: false },
  '/admin/reports': { title: 'Monthly Reports', description: 'Export monthly donation and plantation summaries in CSV or Excel format.', showAction: false },
}

const LOGIN_PATHS = ['/admin', '/admin/', '/admin/login']

function AdminLayout() {

  const { pathname } = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pagePath = `/admin/${pathname.split('/')[2] || 'dashboard'}`
  const currentPage = pageDetails[pagePath] || pageDetails['/admin/dashboard']

  if (LOGIN_PATHS.includes(pathname)) {
    return (
      <div className="admin-root">
        <Outlet />
      </div>
    )
  }

  return (
    <div className="admin-root min-h-screen bg-[#f5f8f6] text-[#123b27]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          className="fixed inset-0 z-25 border-0 bg-[#0d2216]/40 md:hidden"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="min-h-screen md:ml-55 lg:ml-62">
        <Header
          title={currentPage.title}
          description={currentPage.description}
          onMenuClick={() => setSidebarOpen(true)}
          onExport={undefined}
          exportLabel={currentPage.exportLabel}
          showAction={currentPage.showAction}
        />
        <main className="mx-auto w-full max-w-[1600px] px-3 py-4 sm:px-5 sm:py-5 lg:px-7 lg:py-7">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
