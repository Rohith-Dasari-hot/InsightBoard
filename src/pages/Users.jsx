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
import { ROLES, USER_STATUS } from '../data/mock'
import { fmtDate } from '../utils/format'

const fields = [
  { name: 'name', label: 'Full name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'role', label: 'Role', type: 'select', options: ROLES },
  { name: 'status', label: 'Status', type: 'select', options: USER_STATUS },
]

export default function Users() {
  const { users, userActions } = useApp()
  const [q, setQ] = useState('')
  const [role, setRole] = useState('All')
  const [status, setStatus] = useState('All')
  const [editing, setEditing] = useState(null) // null | 'new' | user
  const [deleting, setDeleting] = useState(null)

  const rows = useMemo(() => users.filter((u) =>
    (role === 'All' || u.role === role) && (status === 'All' || u.status === status) &&
    (u.name + u.email).toLowerCase().includes(q.toLowerCase())), [users, q, role, status])

  const columns = [
    { key: 'name', label: 'Name', sortable: true, render: (u) => <div><p className="font-semibold">{u.name}</p><p className="muted">{u.email}</p></div> },
    { key: 'role', label: 'Role', sortable: true },
    { key: 'status', label: 'Status', sortable: true, render: (u) => <Badge>{u.status}</Badge> },
    { key: 'joined', label: 'Joined', sortable: true, render: (u) => fmtDate(u.joined) },
    { key: 'actions', label: '', render: (u) => (
      <div className="flex gap-1">
        <button className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label={`Edit ${u.name}`} onClick={() => setEditing(u)}><Pencil size={16} /></button>
        <button className="rounded p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950" aria-label={`Delete ${u.name}`} onClick={() => setDeleting(u)}><Trash2 size={16} /></button>
      </div>) },
  ]

  return (
    <>
      <PageHeader title="Users" description="Manage who can access InsightBoard.">
        <Button icon={Plus} onClick={() => setEditing('new')}>Add user</Button>
      </PageHeader>
      <div className="mb-4 flex flex-wrap gap-3">
        <SearchBar value={q} onChange={setQ} placeholder="Search by name or email" />
        <select className="input w-auto" value={role} onChange={(e) => setRole(e.target.value)} aria-label="Filter by role">{['All', ...ROLES].map((r) => <option key={r}>{r}</option>)}</select>
        <select className="input w-auto" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">{['All', ...USER_STATUS].map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      <DataTable columns={columns} rows={rows} />

      {editing && (
        <FormModal
          title={editing === 'new' ? 'Add user' : 'Edit user'}
          fields={fields}
          initial={editing === 'new' ? { name: '', email: '', role: 'Viewer', status: 'Active' } : editing}
          onClose={() => setEditing(null)}
          onSubmit={(v) => (editing === 'new' ? userActions.add({ ...v, joined: new Date().toISOString().slice(0, 10) }) : userActions.update(editing.id, v))}
        />
      )}
      {deleting && (
        <ConfirmModal title="Delete user" message={`${deleting.name} will be permanently removed. This can't be undone.`} onConfirm={() => userActions.remove(deleting.id, deleting.name)} onClose={() => setDeleting(null)} />
      )}
    </>
  )
}
