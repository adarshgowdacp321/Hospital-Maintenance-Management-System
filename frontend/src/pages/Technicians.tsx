import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { User } from '../types'
import { getUserRole } from '../utils/auth'

const defaultForm = {
  username: '',
  email: '',
  full_name: '',
  password: '',
}

export default function TechniciansPage() {
  const [technicians, setTechnicians] = useState<User[]>([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(defaultForm)
  const [error, setError] = useState<string | null>(null)
  const userRole = getUserRole()

  const refresh = () => {
    api.get('/api/v1/technicians', { params: { search } })
      .then((response) => setTechnicians(response.data))
      .catch(() => { window.location.href = '/login' })
  }

  useEffect(() => {
    refresh()
  }, [search])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    try {
      await api.post('/api/v1/technicians', { ...form, role: 'technician', password: form.password })
      setForm(defaultForm)
      setShowForm(false)
      refresh()
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Unable to add technician')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Technicians</h2>
          <p className="text-sm text-slate-500">Manage field service technicians and assignments.</p>
        </div>
        {userRole === 'manager' && (
          <button onClick={() => setShowForm((s) => !s)} className="rounded-3xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-900">{showForm ? 'Close' : 'Add Technician'}</button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_auto] items-end">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search technicians"
          className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
        />
      </div>

      {showForm && userRole === 'manager' && (
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm text-slate-500">Full name</span>
              <input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="mt-2 w-full rounded-3xl border px-4 py-3" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500">Username</span>
              <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required className="mt-2 w-full rounded-3xl border px-4 py-3" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500">Email</span>
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required type="email" className="mt-2 w-full rounded-3xl border px-4 py-3" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500">Password</span>
              <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required type="password" className="mt-2 w-full rounded-3xl border px-4 py-3" />
            </label>
          </div>
          {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
          <button className="mt-4 rounded-3xl bg-cyan-500 px-5 py-2 font-semibold text-slate-900">Create</button>
        </form>
      )}

      <div className="grid gap-4">
        {technicians.map((tech) => (
          <div key={tech.id} className="rounded-2xl border border-slate-200 p-4 bg-white shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">{tech.full_name || tech.username}</h3>
                <p className="text-sm text-slate-500">{tech.email}</p>
              </div>
              <div className="text-sm text-slate-500">Role: {tech.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
