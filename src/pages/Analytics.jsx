import { useMemo, useState } from 'react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import DateRange from '../components/common/DateRange.jsx'
import StatCard from '../components/common/StatCard.jsx'
import { byMonth, byYear, byCategory, inRange, latestDate, revenueOf } from '../utils/analytics'
import { money, num, compact } from '../utils/format'

const COLORS = ['#0d9488', '#f59e0b', '#6366f1', '#ef4444', '#0ea5e9', '#84cc16']

export default function Analytics() {
  const { orders } = useApp()
  const max = useMemo(() => latestDate(orders), [orders])
  const [range, setRange] = useState({ from: '', to: '' })
  const [view, setView] = useState('monthly')

  const filtered = useMemo(() => inRange(orders, range), [orders, range])
  const trend = view === 'monthly' ? byMonth(filtered) : byYear(filtered)
  const cats = byCategory(filtered)
  const revenue = revenueOf(filtered)

  return (
    <>
      <PageHeader title="Analytics" description="Explore revenue trends and category performance." />
      <div className="card mb-6"><DateRange value={range} onChange={setRange} max={max} /></div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard title="Revenue in range" value={money(revenue)} />
        <StatCard title="Orders in range" value={num(filtered.length)} />
        <StatCard title="Average order value" value={money(filtered.length ? revenue / filtered.filter((o) => o.status !== 'Cancelled').length : 0)} />
      </div>

      <div className="card mb-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-bold">Revenue trend</h2>
          <div className="flex rounded-md border border-slate-300 p-0.5 text-sm dark:border-slate-700">
            {['monthly', 'yearly'].map((v) => (
              <button key={v} onClick={() => setView(v)} className={`rounded px-3 py-1 font-semibold capitalize ${view === v ? 'bg-brand-700 text-white' : ''}`}>{v}</button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          {view === 'monthly' ? (
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.3} />
              <XAxis dataKey="label" fontSize={12} /><YAxis fontSize={12} tickFormatter={compact} />
              <Tooltip formatter={(v) => money(v)} />
              <Line type="monotone" dataKey="revenue" stroke="#0d9488" strokeWidth={2} dot={false} />
            </LineChart>
          ) : (
            <BarChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.3} />
              <XAxis dataKey="label" fontSize={12} /><YAxis fontSize={12} tickFormatter={compact} />
              <Tooltip formatter={(v) => money(v)} />
              <Bar dataKey="revenue" fill="#0d9488" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 font-bold">Share of revenue by category</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={cats} dataKey="revenue" nameKey="label" innerRadius={55} outerRadius={95} paddingAngle={2}>
                {cats.map((c, i) => <Cell key={c.key} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v) => money(v)} /><Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h2 className="mb-4 font-bold">Orders by category</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={cats} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.3} />
              <XAxis type="number" fontSize={12} /><YAxis type="category" dataKey="label" fontSize={12} width={80} />
              <Tooltip />
              <Bar dataKey="orders" fill="#f59e0b" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  )
}
