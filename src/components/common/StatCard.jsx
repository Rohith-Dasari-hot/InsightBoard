import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ title, value, change, sub, icon: Icon }) {
  const up = change >= 0
  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <p className="muted">{title}</p>
        {Icon && <Icon size={18} className="text-brand-600" />}
      </div>
      <p className="mt-2 text-2xl font-extrabold tracking-tight">{value}</p>
      <div className="mt-1 flex items-center gap-2 text-sm">
        {change !== undefined && (
          <span className={`inline-flex items-center gap-1 font-semibold ${up ? 'text-emerald-600' : 'text-red-600'}`}>
            {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {Math.abs(change).toFixed(1)}%
          </span>
        )}
        {sub && <span className="muted">{sub}</span>}
      </div>
    </div>
  )
}
