import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { seedUsers, seedOrders, seedProducts, seedNotifications } from '../data/mock'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

const nextId = (list) => list.reduce((m, x) => Math.max(m, typeof x.id === 'number' ? x.id : 0), 0) + 1

export function AppProvider({ children }) {
  const [session, setSession] = useLocalStorage('ib_session', null)
  const [profile, setProfile] = useLocalStorage('ib_profile', { name: 'Alex Morgan', email: 'admin@insightboard.com', role: 'Administrator', phone: '+1 555 0100' })
  const [settings, setSettings] = useLocalStorage('ib_settings', { theme: 'light', emailNotif: true, pushNotif: false, weeklyDigest: true })
  const [users, setUsers] = useLocalStorage('ib_users', seedUsers)
  const [orders, setOrders] = useLocalStorage('ib_orders', seedOrders)
  const [products, setProducts] = useLocalStorage('ib_products', seedProducts)
  const [notifications, setNotifications] = useLocalStorage('ib_notifications', seedNotifications)
  const [toast, setToast] = useState(null)

  // Apply the theme (light, dark or follow the system) to the <html> element.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => document.documentElement.classList.toggle('dark', settings.theme === 'dark' || (settings.theme === 'system' && media.matches))
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [settings.theme])

  const notify = useCallback((message) => {
    setToast(message)
    setTimeout(() => setToast(null), 2600)
  }, [])

  const log = (text, type) => setNotifications((l) => [{ id: Date.now(), text, type, read: false, time: Date.now() }, ...l])

  // Generic CRUD helpers so every module works the same way.
  const crud = (setList, noun, labelOf, type) => ({
    add: (item) => { setList((l) => [{ ...item, id: nextId(l) }, ...l]); log(`${noun} "${labelOf(item)}" was added`, type); notify(`${noun} added`) },
    update: (id, patch) => { setList((l) => l.map((x) => (x.id === id ? { ...x, ...patch } : x))); notify(`${noun} saved`) },
    remove: (id, label) => { setList((l) => l.filter((x) => x.id !== id)); log(`${noun} "${label}" was deleted`, type); notify(`${noun} deleted`) },
  })

  const value = {
    session, profile, setProfile, settings, setSettings, toast, notify,
    users, orders, products, notifications, setNotifications,
    userActions: crud(setUsers, 'User', (u) => u.name, 'user'),
    productActions: crud(setProducts, 'Product', (p) => p.name, 'product'),
    updateOrder: (id, patch) => { setOrders((l) => l.map((o) => (o.id === id ? { ...o, ...patch } : o))); notify('Order updated') },
    login: (email) => setSession({ email, at: Date.now() }),
    logout: () => setSession(null),
    resetData: () => {
      Object.keys(localStorage).filter((k) => k.startsWith('ib_')).forEach((k) => localStorage.removeItem(k))
      window.location.href = '/login'
    },
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
