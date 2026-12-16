import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import Button from '../components/common/Button.jsx'

export default function Login() {
  const { session, login } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@insightboard.com')
  const [password, setPassword] = useState('demo1234')
  const [error, setError] = useState('')

  if (session) return <Navigate to="/" replace />

  const submit = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address')
    if (password.length < 6) return setError('Password must be at least 6 characters')
    login(email)
    navigate('/')
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-brand-800 p-12 text-white lg:flex">
        <div className="flex items-center gap-2"><img src="/logo.svg" alt="" className="h-9 w-9" /><span className="text-xl font-extrabold">InsightBoard</span></div>
        <div>
          <h2 className="max-w-md text-4xl font-extrabold leading-tight tracking-tight">See how your business is doing, in one place.</h2>
          <p className="mt-4 max-w-md text-brand-100">Revenue, orders, customers and products, with reports you can export.</p>
        </div>
        <p className="text-sm text-brand-200">Demo build. Data is stored in your browser only.</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-4" noValidate>
          <h1 className="text-2xl font-extrabold">Log in to InsightBoard</h1>
          <p className="muted">Use any valid email and a password with 6 or more characters. Nothing is sent to a server.</p>
          <div><label className="label" htmlFor="email">Email</label><input id="email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div><label className="label" htmlFor="password">Password</label><input id="password" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
          {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
          <Button type="submit" className="w-full">Log in</Button>
        </form>
      </div>
    </div>
  )
}
