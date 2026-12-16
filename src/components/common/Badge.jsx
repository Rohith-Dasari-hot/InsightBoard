const tones = {
  green: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  amber: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  red: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
  blue: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
  slate: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
}
const map = {
  Active: 'green', Inactive: 'slate', Pending: 'amber',
  Processing: 'blue', Shipped: 'blue', Delivered: 'green', Cancelled: 'red',
  'In stock': 'green', 'Low stock': 'amber', 'Out of stock': 'red',
}

export default function Badge({ children }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[map[children] || 'slate']}`}>{children}</span>
}
