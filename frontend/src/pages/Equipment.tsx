import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Equipment } from '../types'
import { getUserRole } from '../utils/auth'

const defaultForm = {
  name: '',
  category: '',
  serial_number: '',
  location: '',
  status: 'operational',
  downtime_hours: 0,
}

export default function EquipmentPage() {
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(defaultForm)
  const [error, setError] = useState<string | null>(null)
  const role = getUserRole()

  const refresh = () => {
    setLoading(true)
    api.get('/api/v1/equipment', { params: { search } })
      .then((response) => setEquipment(response.data))
      .catch(() => { window.location.href = '/login' })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    refresh()
  }, [search])

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    try {
      await api.post('/api/v1/equipment', form)
      setForm(defaultForm)
      setShowForm(false)
      refresh()
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Unable to create equipment.')
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this equipment record?')) return
    await api.delete(`/api/v1/equipment/${id}`)
    refresh()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Asset Registry</p>
          <h1 className="text-3xl font-semibold text-slate-950 dark:text-slate-100">Equipment Management</h1>
          <p className="mt-2 text-sm text-slate-500">View the full asset inventory and scan equipment via QR codes.</p>
        </div>
        {role === 'admin' || role === 'manager' ? (
          <button
            onClick={() => setShowForm((prev) => !prev)}
            className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            {showForm ? 'Hide form' : 'Add equipment'}
          </button>
        ) : null}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-100">Equipment catalog</h2>
            <p className="mt-1 text-sm text-slate-500">Search across categories, locations, and statuses.</p>
          </div>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search equipment"
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Name</span>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Category</span>
              <input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Serial #</span>
              <input
                value={form.serial_number}
                onChange={(e) => setForm({ ...form, serial_number: e.target.value })}
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Location</span>
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Status</span>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="operational">Operational</option>
                <option value="needs maintenance">Needs maintenance</option>
                <option value="maintenance required">Maintenance required</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Downtime hrs</span>
              <input
                type="number"
                value={form.downtime_hours}
                onChange={(e) => setForm({ ...form, downtime_hours: Number(e.target.value) })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>
          </div>
          {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
          <button type="submit" className="mt-6 rounded-3xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
            Save equipment
          </button>
        </form>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        {loading && <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">Loading equipment records...</div>}
        {equipment.map((item) => (
          <div key={item.id} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-300 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-100">{item.name}</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.category} · {item.location}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">{item.status}</span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-4 text-sm dark:bg-slate-950">
                <p className="text-slate-500 dark:text-slate-400">Serial #</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">{item.serial_number}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 text-sm dark:bg-slate-950">
                <p className="text-slate-500 dark:text-slate-400">Downtime</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">{item.downtime_hours} hrs</p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <img
                alt="QR code"
                src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(item.serial_number)}`}
                className="h-28 w-28 rounded-2xl border border-slate-200 bg-white p-2 dark:border-slate-700"
              />
              {(role === 'admin' || role === 'manager') && (
                <button
                  onClick={() => handleDelete(item.id)}
                  className="rounded-3xl bg-red-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-400"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
