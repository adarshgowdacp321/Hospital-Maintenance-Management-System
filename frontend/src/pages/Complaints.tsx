import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Complaint } from '../types'
import Pagination from '../components/Pagination'

const defaultComplaint = {
  title: '',
  description: '',
  equipment_id: undefined,
  department: 'Clinical Engineering',
  status: 'open',
}

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [equipmentOptions, setEquipmentOptions] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [form, setForm] = useState(defaultComplaint)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [hasNext, setHasNext] = useState(false)

  const refresh = () => {
    api.get('/api/v1/complaints', { params: { search, status: statusFilter || undefined, page, page_size: pageSize } })
      .then((response) => {
        setComplaints(response.data)
        setHasNext(response.data.length === pageSize)
      })
      .catch(() => { window.location.href = '/login' })
  }

  useEffect(() => {
    refresh()
    api.get('/api/v1/equipment')
      .then((response) => setEquipmentOptions(response.data))
      .catch(() => {})
  }, [search, statusFilter, page, pageSize])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    try {
      await api.post('/api/v1/complaints', {
        title: form.title,
        description: form.description,
        equipment_id: form.equipment_id,
        department: form.department,
        status: form.status,
      })
      setForm(defaultComplaint)
      setShowForm(false)
      refresh()
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Unable to submit complaint.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Issue management</p>
          <h1 className="text-3xl font-semibold text-slate-950 dark:text-slate-100">Complaints</h1>
          <p className="mt-2 text-sm text-slate-500">Capture facility complaints, track resolution status, and build accountability.</p>
        </div>
        <button
          onClick={() => setShowForm((prev) => !prev)}
          className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          {showForm ? 'Close complaint form' : 'New complaint'}
        </button>
      </div>
      <Pagination page={page} setPage={setPage} pageSize={pageSize} setPageSize={setPageSize} hasNext={hasNext} />

      <div className="grid gap-4 md:grid-cols-[1fr_auto] items-end">
        <div className="grid gap-4 md:grid-cols-2">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search complaints"
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
          />
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
          >
            <option value="">All statuses</option>
            <option value="open">Open</option>
            <option value="in_progress">In progress</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Title</span>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Department</span>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="Clinical Engineering">Clinical Engineering</option>
                <option value="Nursing">Nursing</option>
                <option value="Pharmacy">Pharmacy</option>
                <option value="Facilities">Facilities</option>
              </select>
            </label>
            <label className="block md:col-span-2">
              <span className="text-sm text-slate-500 dark:text-slate-300">Description</span>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={4}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="text-sm text-slate-500 dark:text-slate-300">Equipment</span>
              <select
                value={form.equipment_id ?? ''}
                onChange={(e) => setForm({ ...form, equipment_id: e.target.value ? Number(e.target.value) : undefined })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="">Select equipment (optional)</option>
                {equipmentOptions.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Status</span>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="open">Open</option>
                <option value="in_progress">In progress</option>
                <option value="closed">Closed</option>
              </select>
            </label>
          </div>
          {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
          <button className="mt-6 rounded-3xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">Submit complaint</button>
        </form>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {complaints.map((complaint) => (
          <div key={complaint.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-100">{complaint.title}</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{complaint.department}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">{complaint.status}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{complaint.description || 'No description available.'}</p>
            <p className="mt-4 text-sm text-slate-500">Equipment ID: {complaint.equipment_id ?? 'Unassigned'}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
