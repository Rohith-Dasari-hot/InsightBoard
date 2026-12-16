import { useState } from 'react'
import { CheckCheck, ShoppingCart, DollarSign, Users, Package, FileText } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import Button from '../components/common/Button.jsx'
import { timeAgo } from '../utils/format'

const icons = { order: ShoppingCart, revenue: DollarSign, user: Users, product: Package, report: FileText }

export default function Notifications() {
  const { notifications, setNotifications } = useApp()
  const [tab, setTab] = useState('all')
  const unread = notifications.filter((n) => !n.read).length
  const list = tab === 'unread' ? notifications.filter((n) => !n.read) : notifications
  const toggle = (id) => setNotifications((l) => l.map((n) => (n.id === id ? { ...n, read: !n.read } : n)))

  return (
    <>
      <PageHeader title="Notifications" description={`${unread} unread`}>
        <Button variant="secondary" icon={CheckCheck} disabled={!unread} onClick={() => setNotifications((l) => l.map((n) => ({ ...n, read: true })))}>Mark all as read</Button>
      </PageHeader>
      <div className="mb-4 flex gap-2">
        {['all', 'unread'].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-md px-3 py-1.5 text-sm font-semibold capitalize ${tab === t ? 'bg-brand-700 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}>{t}</button>
        ))}
      </div>
      <div className="card divide-y divide-slate-100 p-0 dark:divide-slate-800">
        {list.map((n) => {
          const Icon = icons[n.type] || FileText
          return (
            <button key={n.id} onClick={() => toggle(n.id)} className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60" title="Select to mark as read or unread">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300"><Icon size={17} /></span>
              <span className="flex-1"><span className={`block text-sm ${n.read ? '' : 'font-bold'}`}>{n.text}</span><span className="muted">{timeAgo(n.time)}</span></span>
              {!n.read && <span className="h-2.5 w-2.5 rounded-full bg-amber-500" aria-label="Unread" />}
            </button>
          )
        })}
        {!list.length && <p className="px-5 py-10 text-center text-slate-500">You're all caught up.</p>}
      </div>
    </>
  )
}
