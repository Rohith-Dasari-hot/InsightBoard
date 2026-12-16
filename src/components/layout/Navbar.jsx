import { Link, useLocation } from 'react-router-dom'
import { Menu, Bell, Moon, Sun } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { initials } from '../../utils/format'

const titles = { '/': 'Overview', '/analytics': 'Analytics', '/users': 'Users', '/orders': 'Orders', '/products': 'Products', '/notifications': 'Notifications', '/reports': 'Reports', '/profile': 'Profile', '/settings': 'Settings' }

export default function Navbar({ onMenu }) {
  const { pathname } = useLocation()
  const { notifications, profile, settings, setSettings } = useApp()
  const unread = notifications.filter((n) => !n.read).length
  const dark = document.documentElement.classList.contains('dark')

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 sm:px-8">
      <div className="flex items-center gap-3">
        <button className="rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden" onClick={onMenu} aria-label="Open menu"><Menu size={20} /></button>
        <span className="font-bold">{titles[pathname] || 'InsightBoard'}</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          className="rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Toggle theme"
          onClick={() => setSettings({ ...settings, theme: dark ? 'light' : 'dark' })}
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <Link to="/notifications" className="relative rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label={`Notifications, ${unread} unread`}>
          <Bell size={18} />
          {unread > 0 && <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-white">{unread}</span>}
        </Link>
        <Link to="/profile" className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-700 text-xs font-bold text-white" aria-label="Profile">{initials(profile.name)}</Link>
      </div>
    </header>
  )
}
