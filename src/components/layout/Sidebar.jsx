import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LineChart, Users, ShoppingCart, Package, Bell, FileText, UserCircle, Settings, LogOut } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'

const main = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/analytics', label: 'Analytics', icon: LineChart },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/reports', label: 'Reports', icon: FileText },
]
const prefs = [
  { to: '/profile', label: 'Profile', icon: UserCircle },
  { to: '/settings', label: 'Settings', icon: Settings },
]

const link = ({ isActive }) =>
  `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
    isActive ? 'bg-brand-700 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
  }`

export default function Sidebar({ open, onClose }) {
  const { logout } = useApp()
  const navigate = useNavigate()
  const Item = ({ to, label, icon: Icon }) => (
    <NavLink to={to} end={to === '/'} className={link} onClick={onClose}>
      <Icon size={18} /> {label}
    </NavLink>
  )

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-slate-200 bg-white p-4 transition-transform dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-6 flex items-center gap-2 px-2">
          <img src="/logo.svg" alt="" className="h-8 w-8" />
          <span className="text-lg font-extrabold tracking-tight">InsightBoard</span>
        </div>
        <nav className="space-y-1">{main.map((i) => <Item key={i.to} {...i} />)}</nav>
        <p className="mb-1 mt-6 px-3 text-xs font-semibold text-slate-400">Preferences</p>
        <nav className="space-y-1">
          {prefs.map((i) => <Item key={i.to} {...i} />)}
          <button
            onClick={() => { logout(); navigate('/login') }}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <LogOut size={18} /> Log out
          </button>
        </nav>
      </aside>
    </>
  )
}
