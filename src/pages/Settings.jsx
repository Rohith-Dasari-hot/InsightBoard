import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import Button from '../components/common/Button.jsx'
import ConfirmModal from '../components/common/ConfirmModal.jsx'

function Toggle({ label, hint, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
      <span><span className="block text-sm font-semibold">{label}</span><span className="muted">{hint}</span></span>
      <input type="checkbox" role="switch" className="h-5 w-5 accent-brand-700" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}

export default function Settings() {
  const { settings, setSettings, notify, resetData } = useApp()
  const [pw, setPw] = useState({ current: '', next: '' })
  const [pwError, setPwError] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  const set = (patch) => { setSettings({ ...settings, ...patch }); notify('Settings saved') }

  const changePassword = (e) => {
    e.preventDefault()
    if (!pw.current) return setPwError('Enter your current password')
    if (pw.next.length < 6) return setPwError('New password must be at least 6 characters')
    setPwError(''); setPw({ current: '', next: '' }); notify('Password updated')
  }

  return (
    <>
      <PageHeader title="Settings" description="Choose how InsightBoard looks and what it tells you about." />
      <div className="max-w-2xl space-y-6">
        <section className="card">
          <h2 className="mb-3 font-bold">Theme</h2>
          <div className="flex gap-2">
            {['light', 'dark', 'system'].map((t) => (
              <button key={t} onClick={() => set({ theme: t })} className={`rounded-md border px-4 py-2 text-sm font-semibold capitalize ${settings.theme === t ? 'border-brand-700 bg-brand-700 text-white' : 'border-slate-300 dark:border-slate-700'}`}>{t}</button>
            ))}
          </div>
        </section>

        <section className="card divide-y divide-slate-100 dark:divide-slate-800">
          <h2 className="pb-3 font-bold">Notifications</h2>
          <Toggle label="Email notifications" hint="Get order and revenue updates by email." checked={settings.emailNotif} onChange={(v) => set({ emailNotif: v })} />
          <Toggle label="Push notifications" hint="Show alerts in your browser." checked={settings.pushNotif} onChange={(v) => set({ pushNotif: v })} />
          <Toggle label="Weekly digest" hint="A summary of performance every Monday." checked={settings.weeklyDigest} onChange={(v) => set({ weeklyDigest: v })} />
        </section>

        <form onSubmit={changePassword} className="card space-y-4" noValidate>
          <h2 className="font-bold">Change password</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="cp">Current password</label><input id="cp" type="password" className="input" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} /></div>
            <div><label className="label" htmlFor="np">New password</label><input id="np" type="password" className="input" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} /></div>
          </div>
          {pwError && <p className="text-sm text-red-600" role="alert">{pwError}</p>}
          <Button type="submit">Update password</Button>
        </form>

        <section className="card">
          <h2 className="font-bold">Demo data</h2>
          <p className="muted mt-1 mb-4">Restore the original users, orders and products. Your changes and preferences will be cleared.</p>
          <Button variant="danger" onClick={() => setConfirmReset(true)}>Reset demo data</Button>
        </section>
      </div>
      {confirmReset && <ConfirmModal title="Reset demo data" message="All changes you made will be lost and you'll be logged out." confirmLabel="Reset data" onConfirm={resetData} onClose={() => setConfirmReset(false)} />}
    </>
  )
}
