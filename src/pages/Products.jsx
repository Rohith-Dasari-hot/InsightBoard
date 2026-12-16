import { useMemo, useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import SearchBar from '../components/common/SearchBar.jsx'
import DataTable from '../components/common/DataTable.jsx'
import Button from '../components/common/Button.jsx'
import Badge from '../components/common/Badge.jsx'
import FormModal from '../components/common/FormModal.jsx'
import ConfirmModal from '../components/common/ConfirmModal.jsx'
import { CATEGORIES } from '../data/mock'
import { money2 } from '../utils/format'

const availability = (p) => (p.stock === 0 ? 'Out of stock' : p.stock < 10 ? 'Low stock' : 'In stock')
const fields = [
  { name: 'name', label: 'Product name', type: 'text', required: true },
  { name: 'category', label: 'Category', type: 'select', options: CATEGORIES },
  { name: 'price', label: 'Price (INR)', type: 'number', required: true, min: 0.01 },
  { name: 'stock', label: 'Stock', type: 'number', required: true, min: 0 },
]

export default function Products() {
  const { products, productActions } = useApp()
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('All')
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const rows = useMemo(() => products.filter((p) =>
    (category === 'All' || p.category === category) && p.name.toLowerCase().includes(q.toLowerCase())), [products, q, category])

  const columns = [
    { key: 'name', label: 'Product', sortable: true, render: (p) => <span className="font-semibold">{p.name}</span> },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'price', label: 'Price', sortable: true, render: (p) => money2(p.price) },
    { key: 'stock', label: 'Stock', sortable: true },
    { key: 'availability', label: 'Availability', sortable: true, sortValue: (p) => p.stock, render: (p) => <Badge>{availability(p)}</Badge> },
    { key: 'actions', label: '', render: (p) => (
      <div className="flex gap-1">
        <button className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label={`Edit ${p.name}`} onClick={() => setEditing(p)}><Pencil size={16} /></button>
        <button className="rounded p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950" aria-label={`Delete ${p.name}`} onClick={() => setDeleting(p)}><Trash2 size={16} /></button>
      </div>) },
  ]

  return (
    <>
      <PageHeader title="Products" description="Keep prices, stock and availability up to date.">
        <Button icon={Plus} onClick={() => setEditing('new')}>Add product</Button>
      </PageHeader>
      <div className="mb-4 flex flex-wrap gap-3">
        <SearchBar value={q} onChange={setQ} placeholder="Search products" />
        <select className="input w-auto" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">{['All', ...CATEGORIES].map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <DataTable columns={columns} rows={rows} />

      {editing && (
        <FormModal
          title={editing === 'new' ? 'Add product' : 'Edit product'}
          fields={fields}
          initial={editing === 'new' ? { name: '', category: CATEGORIES[0], price: '', stock: '' } : editing}
          onClose={() => setEditing(null)}
          onSubmit={(v) => (editing === 'new' ? productActions.add(v) : productActions.update(editing.id, v))}
        />
      )}
      {deleting && (
        <ConfirmModal title="Delete product" message={`${deleting.name} will be permanently removed. This can't be undone.`} onConfirm={() => productActions.remove(deleting.id, deleting.name)} onClose={() => setDeleting(null)} />
      )}
    </>
  )
}
