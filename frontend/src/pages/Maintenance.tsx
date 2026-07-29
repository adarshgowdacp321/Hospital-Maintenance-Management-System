import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { MaintenanceRequest } from '../types'
import Pagination from '../components/Pagination'

interface MaintenanceForm {
  title: string
  description: string
  equipment_id?: number
  scheduled_date: string
  due_date: string
  status: string
  assigned_to?: number
  request_type: string
  priority: string
  estimated_cost: number
}

const defaultForm: MaintenanceForm = {
  title: '',
  description: '',
  equipment_id: undefined,
  scheduled_date: '',
  due_date: '',
  status: 'scheduled',
  assigned_to: undefined,
  request_type: 'preventive',
  priority: 'medium',
  estimated_cost: 0,
}

export default function MaintenancePage() {
  const [items, setItems] = useState<MaintenanceRequest[]>([])
  const [search, setSearch] = useState('')
  const [equipmentOptions, setEquipmentOptions] = useState<any[]>([])
  const [form, setForm] = useState<MaintenanceForm>(defaultForm)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [hasNext, setHasNext] = useState(false)

  const refresh = () => {
    api.get('/api/v1/maintenance', { params: { search, page, page_size: pageSize } })
      .then((response) => {
        setItems(response.data)
        setHasNext(response.data.length === pageSize)
      })
      .catch(() => { window.location.href = '/login' })
  }

  useEffect(() => {
    refresh()
    api.get('/api/v1/equipment').then((response) => setEquipmentOptions(response.data)).catch(() => {})
  }, [search, page, pageSize])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    try {
      await api.post('/api/v1/maintenance', {
        title: form.title,
        description: form.description,
        equipment_id: form.equipment_id,
        scheduled_date: form.scheduled_date || null,
        due_date: form.due_date || null,
        status: form.status,
        assigned_to: form.assigned_to,
        request_type: form.request_type,
        priority: form.priority,
        estimated_cost: Number(form.estimated_cost),
      })
      setForm(defaultForm)
      setShowForm(false)
      refresh()
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Unable to create request.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Maintenance workflow</p>
          <h1 className="text-3xl font-semibold text-slate-950 dark:text-slate-100">Maintenance Requests</h1>
          <p className="mt-2 text-sm text-slate-500">Create requests, assign technicians and monitor priorities.</p>
        </div>
        <button
          onClick={() => setShowForm((prev) => !prev)}
          className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          {showForm ? 'Hide request form' : 'New maintenance'}
        </button>
      </div>
      <Pagination page={page} setPage={setPage} pageSize={pageSize} setPageSize={setPageSize} hasNext={hasNext} />

      {showForm && (
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Title</span>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Assigned equipment</span>
              <select
                value={form.equipment_id ?? ''}
                onChange={(e) => setForm({ ...form, equipment_id: e.target.value ? Number(e.target.value) : undefined })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="">Select equipment</option>
                {equipmentOptions.map((item) => (
                  <option key={item.id} value={item.id}>{item.name} — {item.location}</option>
                ))}
              </select>
            </label>
            <label className="block md:col-span-2">
              <span className="text-sm text-slate-500 dark:text-slate-300">Description</span>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Request type</span>
              <select
                value={form.request_type}
                onChange={(e) => setForm({ ...form, request_type: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="preventive">Preventive</option>
                <option value="corrective">Corrective</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Priority</span>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Estimated cost ($)</span>
              <input
                type="number"
                value={form.estimated_cost}
                onChange={(e) => setForm({ ...form, estimated_cost: Number(e.target.value) })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>
          </div>
          {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
          <button className="mt-6 rounded-3xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">Create request</button>
        </form>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-100">{item.title}</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.request_type} · {item.priority} priority</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">{item.status}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description || 'No description provided.'}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-4 text-sm dark:bg-slate-950">
                <p className="text-slate-500 dark:text-slate-400">Scheduled</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">{item.scheduled_date || 'N/A'}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 text-sm dark:bg-slate-950">
                <p className="text-slate-500 dark:text-slate-400">Due</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">{item.due_date || 'N/A'}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
