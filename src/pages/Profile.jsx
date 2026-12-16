import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import Button from '../components/common/Button.jsx'
import { initials } from '../utils/format'

export default function Profile() {
  const { profile, setProfile, notify } = useApp()
  const [form, setForm] = useState(profile)
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const save = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Name is required')
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email address')
    setError('')
    setProfile(form)
    notify('Profile saved')
  }

  return (
    <>
      <PageHeader title="Profile" description="Your personal details." />
      <form onSubmit={save} className="card max-w-2xl space-y-5" noValidate>
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-700 text-xl font-bold text-white">{initials(form.name)}</span>
          <div><p className="font-bold">{profile.name}</p><p className="muted">{profile.role}</p></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="n">Full name</label><input id="n" className="input" value={form.name} onChange={set('name')} /></div>
          <div><label className="label" htmlFor="e">Email</label><input id="e" className="input" type="email" value={form.email} onChange={set('email')} /></div>
          <div><label className="label" htmlFor="p">Phone</label><input id="p" className="input" value={form.phone} onChange={set('phone')} /></div>
          <div><label className="label" htmlFor="r">Role</label><input id="r" className="input" value={form.role} onChange={set('role')} /></div>
        </div>
        {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
        <Button type="submit">Save changes</Button>
      </form>
    </>
  )
}
