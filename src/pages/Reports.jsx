import { useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import DateRange from '../components/common/DateRange.jsx'
import StatCard from '../components/common/StatCard.jsx'
import Button from '../components/common/Button.jsx'
import { byMonth, byCategory, inRange, latestDate, revenueOf } from '../utils/analytics'
import { downloadCsv } from '../utils/csv'
import { money, num } from '../utils/format'

export default function Reports() {
  const { orders, notify } = useApp()
  const max = useMemo(() => latestDate(orders), [orders])
  const [range, setRange] = useState({ from: max.slice(0, 4) + '-01-01', to: max })

  const filtered = useMemo(() => inRange(orders, range), [orders, range])
  const monthly = byMonth(filtered)
  const cats = byCategory(filtered)
  const revenue = revenueOf(filtered)
  const valid = filtered.filter((o) => o.status !== 'Cancelled').length
  const stamp = `${range.from || 'start'}_to_${range.to || 'latest'}`

  const exportOrders = () => {
    if (!filtered.length) return notify('No orders in this date range')
    downloadCsv(`orders_${stamp}.csv`, filtered.map(({ id, date, customer, email, productName, category, qty, amount, status, payment }) => ({ id, date, customer, email, product: productName, category, quantity: qty, amount, status, payment })))
  }
  const exportRevenue = () => {
    if (!monthly.length) return notify('No revenue in this date range')
    downloadCsv(`monthly_revenue_${stamp}.csv`, monthly.map((m) => ({ month: m.key, orders: m.orders, revenue: m.revenue })))
  }

  return (
    <>
      <PageHeader title="Reports" description="Summarise performance for a date range and export it as CSV.">
        <div className="flex gap-2">
          <Button variant="secondary" icon={Download} onClick={exportRevenue}>Export revenue CSV</Button>
          <Button icon={Download} onClick={exportOrders}>Export orders CSV</Button>
        </div>
      </PageHeader>
      <div className="card mb-6"><DateRange value={range} onChange={setRange} max={max} /></div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Revenue" value={money(revenue)} />
        <StatCard title="Orders" value={num(filtered.length)} sub={`${filtered.length - valid} cancelled`} />
        <StatCard title="Average order value" value={money(valid ? revenue / valid : 0)} />
        <StatCard title="Top category" value={cats[0]?.label || '—'} sub={cats[0] ? money(cats[0].revenue) : ''} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-3 font-bold">Revenue by month</h2>
          <table className="w-full text-sm">
            <thead className="text-left text-slate-500"><tr><th className="py-2 font-semibold">Month</th><th className="font-semibold">Orders</th><th className="text-right font-semibold">Revenue</th></tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {monthly.map((m) => <tr key={m.key}><td className="py-2">{m.label}</td><td>{m.orders}</td><td className="text-right font-semibold">{money(m.revenue)}</td></tr>)}
              {!monthly.length && <tr><td colSpan={3} className="py-8 text-center text-slate-500">No orders in this date range.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2 className="mb-3 font-bold">Revenue by category</h2>
          <ul className="space-y-4">
            {cats.map((c) => (
              <li key={c.key}>
                <div className="mb-1 flex justify-between text-sm"><span>{c.label}</span><span className="font-semibold">{money(c.revenue)}</span></div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-2 rounded-full bg-brand-600" style={{ width: `${(c.revenue / cats[0].revenue) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
