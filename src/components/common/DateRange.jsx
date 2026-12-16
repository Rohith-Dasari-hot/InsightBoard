import { shift } from '../../utils/analytics'

// value: { from, to } (ISO dates). `max` is the latest date in the data.
export default function DateRange({ value, onChange, max }) {
  const presets = [
    ['Last 30 days', { from: shift(max, -29), to: max }],
    ['Last 90 days', { from: shift(max, -89), to: max }],
    ['This year', { from: max.slice(0, 4) + '-01-01', to: max }],
    ['All time', { from: '', to: '' }],
  ]
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div>
        <label className="label" htmlFor="from">From</label>
        <input id="from" type="date" className="input" value={value.from} max={value.to || max} onChange={(e) => onChange({ ...value, from: e.target.value })} />
      </div>
      <div>
        <label className="label" htmlFor="to">To</label>
        <input id="to" type="date" className="input" value={value.to} min={value.from} max={max} onChange={(e) => onChange({ ...value, to: e.target.value })} />
      </div>
      <div className="flex flex-wrap gap-2">
        {presets.map(([label, v]) => (
          <button key={label} onClick={() => onChange(v)} className="rounded-md border border-slate-300 px-3 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
