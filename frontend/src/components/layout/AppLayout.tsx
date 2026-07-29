import React, { useEffect, useMemo, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { clearToken, getTokenPayload, getUserRole, isAuthenticated } from '../../utils/auth'

const navItems = [
  { path: '/', label: 'Dashboard' },
  { path: '/equipment', label: 'Equipment' },
  { path: '/maintenance', label: 'Maintenance' },
  { path: '/work-orders', label: 'Work Orders' },
  { path: '/complaints', label: 'Complaints' },
  { path: '/inventory', label: 'Inventory' },
  { path: '/technicians', label: 'Technicians' },
  { path: '/notifications', label: 'Notifications' },
  { path: '/reports', label: 'Reports' },
]

export default function AppLayout() {
  const navigate = useNavigate()
  const [darkMode, setDarkMode] = useState(false)
  const userPayload = getTokenPayload()
  const role = useMemo(() => getUserRole(), [])

  useEffect(() => {
    const stored = localStorage.getItem('hms_theme')
    const active = stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)
    setDarkMode(active)
    document.documentElement.classList.toggle('dark', active)
  }, [])

  const toggleTheme = () => {
    const next = !darkMode
    setDarkMode(next)
    localStorage.setItem('hms_theme', next ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', next)
  }

  const logout = () => {
    clearToken()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden lg:flex w-72 flex-col bg-slate-950 text-slate-100 border-r border-slate-800">
          <div className="px-8 py-10 border-b border-slate-800">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Enterprise Hospital</p>
            <h1 className="mt-4 text-3xl font-semibold">HMS Commander</h1>
            <p className="mt-2 text-sm text-slate-400">Maintenance & asset command center</p>
          </div>
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive ? 'bg-cyan-500/20 text-cyan-100' : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="px-6 pb-6">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Signed in as</p>
              <p className="mt-3 text-sm font-semibold">{userPayload?.sub || 'Unknown user'}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-cyan-300">{role}</p>
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col">
          <header className="flex items-center justify-between gap-4 border-b border-slate-200/70 bg-white/90 px-6 py-4 shadow-sm backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/90">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Welcome back</p>
              <h2 className="text-2xl font-semibold">Hospital operations dashboard</h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>{darkMode ? 'Light' : 'Dark'}</span>
                <span>{darkMode ? '☀️' : '🌙'}</span>
              </button>
              {isAuthenticated() && (
                <button
                  onClick={logout}
                  className="rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Logout
                </button>
              )}
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
