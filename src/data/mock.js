// Mock datasets. Generated with a seeded random number generator so the data is the same on every machine.
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const r = rng(42)
const pick = (a) => a[Math.floor(r() * a.length)]
const iso = (d) => d.toISOString().slice(0, 10)

export const ROLES = ['Admin', 'Manager', 'Analyst', 'Viewer']
export const USER_STATUS = ['Active', 'Inactive', 'Pending']
export const CATEGORIES = ['Electronics', 'Clothing', 'Home', 'Beauty', 'Sports', 'Books']
export const ORDER_STATUS = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']

const first = ['Olivia', 'Liam', 'Emma', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason', 'Isabella', 'Lucas', 'Mia', 'Aarav', 'Priya', 'Diego', 'Chloe', 'Kenji']
const last = ['Smith', 'Johnson', 'Patel', 'Garcia', 'Kim', 'Nguyen', 'Brown', 'Davis', 'Rossi', 'Khan', 'Martin', 'Lopez']

export const seedUsers = Array.from({ length: 24 }, (_, i) => {
  const name = `${pick(first)} ${pick(last)}`
  return {
    id: i + 1,
    name,
    email: `${name.toLowerCase().replace(' ', '.')}${i}@example.com`,
    role: i === 0 ? 'Admin' : pick(ROLES),
    status: pick(['Active', 'Active', 'Active', 'Inactive', 'Pending']),
    joined: iso(new Date(Date.UTC(2025, 0, 1 + Math.floor(r() * 700)))),
  }
})

const productList = [
  ['Wireless Headphones', 'Electronics', 129], ['Smart Watch', 'Electronics', 249], ['Laptop Stand', 'Electronics', 49],
  ['Denim Jacket', 'Clothing', 89], ['Running Tee', 'Clothing', 29], ['Wool Scarf', 'Clothing', 39],
  ['Ceramic Mug Set', 'Home', 34], ['Desk Lamp', 'Home', 59], ['Throw Blanket', 'Home', 64],
  ['Face Serum', 'Beauty', 42], ['Lip Balm Trio', 'Beauty', 15], ['Yoga Mat', 'Sports', 45],
  ['Trail Backpack', 'Sports', 110], ['Resistance Bands', 'Sports', 22], ['Data Science Handbook', 'Books', 38], ['Design Systems Guide', 'Books', 32],
]
export const seedProducts = productList.map(([name, category, price], i) => ({
  id: i + 1, name, category, price: price * 80, stock: pick([0, 4, 8, 25, 60, 120, 240]),
}))

export const seedOrders = (() => {
  const start = Date.UTC(2025, 0, 1)
  const end = Date.UTC(2026, 11, 15)
  const orders = Array.from({ length: 280 }, (_, i) => {
    const date = iso(new Date(start + Math.pow(r(), 0.7) * (end - start)))
    const u = pick(seedUsers)
    const p = pick(seedProducts)
    const qty = 1 + Math.floor(r() * 4)
    return {
      customer: u.name, email: u.email, productName: p.name, category: p.category, qty,
      amount: p.price * qty, date,
      status: pick(['Delivered', 'Delivered', 'Delivered', 'Shipped', 'Processing', 'Pending', 'Cancelled']),
      payment: pick(['Credit card', 'PayPal', 'Bank transfer']),
      address: `${10 + Math.floor(r() * 890)} ${pick(['Maple', 'Oak', 'Cedar', 'Pine', 'Lake'])} St`,
    }
  })
  return orders.sort((a, b) => b.date.localeCompare(a.date)).map((o, i) => ({ id: `ORD-${3000 - i}`, ...o }))
})()

const now = Date.now()
export const seedNotifications = [
  { id: 1, text: 'Order ORD-2998 was marked as delivered', type: 'order', read: false, time: now - 12 * 60000 },
  { id: 2, text: 'Revenue passed its monthly target', type: 'revenue', read: false, time: now - 3 * 3600000 },
  { id: 3, text: '3 new users joined this week', type: 'user', read: false, time: now - 9 * 3600000 },
  { id: 4, text: 'Wireless Headphones is running low on stock', type: 'product', read: true, time: now - 26 * 3600000 },
  { id: 5, text: 'Your weekly report is ready to export', type: 'report', read: true, time: now - 50 * 3600000 },
]
