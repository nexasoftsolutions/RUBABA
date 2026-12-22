import { Building2, ChartNoAxesColumn, ClipboardList, FileText, LayoutDashboard, LogOut, Sprout, UsersRound, WalletCards, X } from 'lucide-react'
import { NavLink } from 'react-router'

const navigation = [
  { label: 'Dashboard', to: '/admin/dashboard', Icon: LayoutDashboard },
  { label: 'Orders & Planting', to: '/admin/orders', Icon: ClipboardList, count: '38' },
  { label: 'Trees', to: '/admin/trees', Icon: Sprout },
  { label: 'Areas (UCs)', to: '/admin/areas', Icon: Building2 },
  { label: 'Volunteers', to: '/admin/volunteers', Icon: UsersRound },
  { label: 'SafePay', to: '/admin/safepay', Icon: WalletCards, count: '4', warning: true },
  { label: 'Reports', to: '/admin/reports', Icon: FileText },
]

function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`fixed inset-y-0 left-0 z-30 flex w-[min(290px,calc(100vw-54px))] -translate-x-full flex-col border-r border-[#e8eee9] bg-white p-4 transition-transform md:w-[220px] md:translate-x-0 lg:w-[248px] ${isOpen ? 'translate-x-0' : ''}`} aria-label="Main navigation">
      <div className="flex min-h-12 items-center gap-2.5 border-b border-[#e8eee9] px-1 pb-4">
        <div className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-[#176b2d] text-white"><ChartNoAxesColumn size={17} aria-hidden="true" /></div>
        <div className="flex min-w-0 flex-col">
          <strong className="text-sm leading-tight">Sabz Civic</strong>
          <span className="text-[11px] text-[#587264]">Admin Console</span>
        </div>
        <button className="ml-auto grid place-items-center border-0 bg-transparent p-1 text-[#587264] md:hidden" type="button" onClick={onClose} aria-label="Close navigation">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <nav className="flex flex-col gap-1.5 pt-5">
        {navigation.map(({ label, to, Icon, count, warning }) => (
          <NavLink
            className={({ isActive }) => `flex min-h-10 w-full items-center gap-[11px] rounded-[9px] px-3 text-left no-underline transition-colors ${isActive ? 'bg-[#176b2d] font-semibold text-white' : 'bg-transparent text-[#254534] hover:bg-[#f2f7f3]'}`}
            key={label}
            to={to}
            onClick={onClose}
          >
            <Icon size={16} aria-hidden="true" />
            <span className="text-[13px]">{label}</span>
            {count && <span className={`ml-auto rounded-full px-[7px] py-[3px] text-[10px] font-bold ${warning ? 'bg-[#fff0df] text-[#a45b20]' : 'bg-[#e4f2e7] text-[#176b2d]'}`}>{count}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto flex items-center gap-2 border-t border-[#e8eee9] px-1 pt-3.5">
        <div className="flex min-w-0 flex-col">
          <strong className="text-xs leading-relaxed">Usman Raza</strong>
          <span className="text-[10px] text-[#587264]">Super Admin</span>
        </div>
        <button className="ml-auto grid size-[34px] shrink-0 place-items-center rounded-full border-0 bg-[#edf5ef] text-[#176b2d]" type="button" aria-label="Sign out">
          <LogOut size={16} aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
