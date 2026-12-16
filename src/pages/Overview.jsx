import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { IndianRupee, Users as UsersIcon, ShoppingCart } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from 'recharts'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import StatCard from '../components/common/StatCard.jsx'
import { byMonth, byCategory, inRange, latestDate, shift, revenueOf, growth } from '../utils/analytics'
import { money, num, timeAgo, compact } from '../utils/format'

export default function Overview() {
  const { orders, users, notifications } = useApp()

  const d = useMemo(() => {
    const ref = latestDate(orders)
    const cur = inRange(orders, { from: shift(ref, -29), to: ref })
    const prev = inRange(orders, { from: shift(ref, -59), to: shift(ref, -30) })
    return {
      revenue: revenueOf(cur), revenueGrowth: growth(revenueOf(cur), revenueOf(prev)),
      count: cur.length, countGrowth: growth(cur.length, prev.length),
      monthly: byMonth(orders).slice(-12),
      categories: byCategory(orders),
      delivered: orders.filter((o) => o.status === 'Delivered').length,
    }
  }, [orders])

  const active = users.filter((u) => u.status === 'Active').length

  return (
    <>
      <PageHeader title="Overview" description="How the business is doing over the last 30 days." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Revenue" value={money(d.revenue)} change={d.revenueGrowth} sub="vs previous 30 days" icon={IndianRupee} />
        <StatCard title="Orders" value={num(d.count)} change={d.countGrowth} sub="vs previous 30 days" icon={ShoppingCart} />
        <StatCard title="Users" value={num(users.length)} sub={`${active} active`} icon={UsersIcon} />
        <StatCard title="Fulfilment rate" value={`${((d.delivered / orders.length) * 100).toFixed(0)}%`} sub="orders delivered" icon={ShoppingCart} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h2 className="mb-4 font-bold">Revenue, last 12 months</h2>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={d.monthly}>
              <defs><linearGradient id="rev" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0d9488" stopOpacity={0.3} /><stop offset="100%" stopColor="#0d9488" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.3} />
              <XAxis dataKey="label" fontSize={12} /><YAxis fontSize={12} tickFormatter={compact} />
              <Tooltip formatter={(v) => money(v)} />
              <Area type="monotone" dataKey="revenue" stroke="#0d9488" strokeWidth={2} fill="url(#rev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-bold">Recent activity</h2><Link to="/notifications" className="text-sm font-semibold text-brand-700 dark:text-brand-400">View all</Link></div>
          <ul className="space-y-4">
            {notifications.slice(0, 5).map((n) => (
              <li key={n.id} className="flex gap-3 text-sm">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? 'bg-slate-300' : 'bg-amber-500'}`} />
                <div><p>{n.text}</p><p className="muted">{timeAgo(n.time)}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card mt-6">
        <h2 className="mb-4 font-bold">Revenue by category</h2>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={d.categories}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.3} />
            <XAxis dataKey="label" fontSize={12} /><YAxis fontSize={12} tickFormatter={compact} />
            <Tooltip formatter={(v) => money(v)} />
            <Bar dataKey="revenue" fill="#0d9488" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  )
}
