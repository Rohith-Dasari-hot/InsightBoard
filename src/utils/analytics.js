// Helpers that turn raw orders into chart-ready data.
export const isRevenue = (o) => o.status !== 'Cancelled'
export const revenueOf = (orders) => orders.filter(isRevenue).reduce((s, o) => s + o.amount, 0)
export const inRange = (orders, { from, to }) => orders.filter((o) => (!from || o.date >= from) && (!to || o.date <= to))
export const latestDate = (orders) => orders.reduce((m, o) => (o.date > m ? o.date : m), '2000-01-01')
export const shift = (iso, days) => {
  const d = new Date(iso + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}
export const monthLabel = (k) => {
  const [y, m] = k.split('-')
  return new Date(y, m - 1).toLocaleString('en', { month: 'short' }) + ' ' + y.slice(2)
}

function group(orders, keyFn, labelFn) {
  const map = {}
  orders.filter(isRevenue).forEach((o) => {
    const k = keyFn(o)
    map[k] ??= { key: k, label: labelFn(k), revenue: 0, orders: 0 }
    map[k].revenue += o.amount
    map[k].orders += 1
  })
  return Object.values(map).sort((a, b) => a.key.localeCompare(b.key))
}
export const byMonth = (orders) => group(orders, (o) => o.date.slice(0, 7), monthLabel)
export const byYear = (orders) => group(orders, (o) => o.date.slice(0, 4), (k) => k)
export const byCategory = (orders) =>
  group(orders, (o) => o.category, (k) => k).sort((a, b) => b.revenue - a.revenue)
export const growth = (cur, prev) => (prev ? ((cur - prev) / prev) * 100 : 0)
