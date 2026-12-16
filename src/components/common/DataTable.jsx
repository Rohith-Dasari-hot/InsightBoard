import { useMemo, useState } from 'react'
import { ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react'

// columns: [{ key, label, sortable, render(row), sortValue(row) }]
export default function DataTable({ columns, rows, pageSize = 8, onRowClick, empty = 'Nothing matches your filters. Try clearing them.' }) {
  const [sort, setSort] = useState(null)
  const [page, setPage] = useState(1)

  const sorted = useMemo(() => {
    if (!sort) return rows
    const col = columns.find((c) => c.key === sort.key)
    const val = (r) => (col.sortValue ? col.sortValue(r) : r[col.key])
    return [...rows].sort((a, b) => {
      const x = val(a), y = val(b)
      const d = typeof x === 'number' ? x - y : String(x).localeCompare(String(y))
      return sort.dir === 'asc' ? d : -d
    })
  }, [rows, sort, columns])

  const pages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const current = Math.min(page, pages)
  const visible = sorted.slice((current - 1) * pageSize, current * pageSize)
  const toggle = (key) => setSort((s) => (s?.key === key ? (s.dir === 'asc' ? { key, dir: 'desc' } : null) : { key, dir: 'asc' }))

  return (
    <div className="card overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className="whitespace-nowrap px-4 py-3 font-semibold">
                  {c.sortable ? (
                    <button onClick={() => toggle(c.key)} className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white">
                      {c.label}
                      <ArrowUpDown size={13} className={sort?.key === c.key ? 'text-brand-600' : 'opacity-40'} />
                    </button>
                  ) : c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {visible.map((row) => (
              <tr
                key={row.id}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={onRowClick ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60' : ''}
              >
                {columns.map((c) => (
                  <td key={c.key} className="whitespace-nowrap px-4 py-3">{c.render ? c.render(row) : row[c.key]}</td>
                ))}
              </tr>
            ))}
            {!visible.length && (
              <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-slate-500">{empty}</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm dark:border-slate-800">
        <span className="muted">{rows.length} record{rows.length === 1 ? '' : 's'}</span>
        <div className="flex items-center gap-2">
          <button className="rounded p-1 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800" disabled={current === 1} onClick={() => setPage(current - 1)} aria-label="Previous page"><ChevronLeft size={18} /></button>
          <span>Page {current} of {pages}</span>
          <button className="rounded p-1 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800" disabled={current === pages} onClick={() => setPage(current + 1)} aria-label="Next page"><ChevronRight size={18} /></button>
        </div>
      </div>
    </div>
  )
}
