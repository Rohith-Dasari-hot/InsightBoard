import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import SearchBar from '../components/common/SearchBar.jsx'
import DataTable from '../components/common/DataTable.jsx'
import Badge from '../components/common/Badge.jsx'
import Modal from '../components/common/Modal.jsx'
import { ORDER_STATUS } from '../data/mock'
import { fmtDate, money2 } from '../utils/format'

export default function Orders() {
  const { orders, updateOrder } = useApp()
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('All')
  const [selectedId, setSelectedId] = useState(null)

  const rows = useMemo(() => orders.filter((o) =>
    (status === 'All' || o.status === status) &&
    (o.id + o.customer + o.productName).toLowerCase().includes(q.toLowerCase())), [orders, q, status])

  const selected = orders.find((o) => o.id === selectedId)

  const columns = [
    { key: 'id', label: 'Order', sortable: true, render: (o) => <span className="font-semibold">{o.id}</span> },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'productName', label: 'Product', sortable: true },
    { key: 'date', label: 'Date', sortable: true, render: (o) => fmtDate(o.date) },
    { key: 'amount', label: 'Amount', sortable: true, render: (o) => money2(o.amount) },
    { key: 'status', label: 'Status', sortable: true, render: (o) => <Badge>{o.status}</Badge> },
  ]

  return (
    <>
      <PageHeader title="Orders" description="Select an order to see its details or update its status." />
      <div className="mb-4 flex flex-wrap gap-3">
        <SearchBar value={q} onChange={setQ} placeholder="Search by order, customer or product" />
        <select className="input w-auto" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">{['All', ...ORDER_STATUS].map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      <DataTable columns={columns} rows={rows} onRowClick={(o) => setSelectedId(o.id)} pageSize={10} />

      {selected && (
        <Modal title={`Order ${selected.id}`} onClose={() => setSelectedId(null)} wide>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
            {[['Customer', selected.customer], ['Email', selected.email], ['Product', selected.productName], ['Category', selected.category], ['Quantity', selected.qty], ['Total', money2(selected.amount)], ['Order date', fmtDate(selected.date)], ['Payment', selected.payment], ['Ship to', selected.address]].map(([k, v]) => (
              <div key={k}><dt className="muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-6">
            <label className="label" htmlFor="st">Status</label>
            <select id="st" className="input" value={selected.status} onChange={(e) => updateOrder(selected.id, { status: e.target.value })}>
              {ORDER_STATUS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </Modal>
      )}
    </>
  )
}
