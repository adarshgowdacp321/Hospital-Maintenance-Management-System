import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { WorkOrder } from '../types'
import Pagination from '../components/Pagination'

interface WorkOrderForm {
  title: string
  description: string
  equipment_id: number | undefined
  assigned_to: number | undefined
  status: string
  priority: string
  cost: number
}

const defaultWorkOrder: WorkOrderForm = {
  title: '',
  description: '',
  equipment_id: undefined,
  assigned_to: undefined,
  status: 'pending',
  priority: 'medium',
  cost: 0,
}

export default function WorkOrdersPage() {
  const [orders, setOrders] = useState<WorkOrder[]>([])
  const [equipmentOptions, setEquipmentOptions] = useState<any[]>([])
  const [technicians, setTechnicians] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')
  const [form, setForm] = useState<WorkOrderForm>(defaultWorkOrder)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [hasNext, setHasNext] = useState(false)

  const refresh = () => {
    api.get('/api/v1/work-orders', {
      params: {
        search,
        status: statusFilter || undefined,
        priority: priorityFilter || undefined,
        page,
        page_size: pageSize,
      },
    })
      .then((response) => {
        setOrders(response.data)
        setHasNext(response.data.length === pageSize)
      })
      .catch(() => { window.location.href = '/login' })
  }

  useEffect(() => {
    refresh()
    api.get('/api/v1/equipment').then((response) => setEquipmentOptions(response.data)).catch(() => {})
    api.get('/api/v1/technicians').then((response) => setTechnicians(response.data)).catch(() => {})
  }, [search, statusFilter, priorityFilter, page, pageSize])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    try {
      if (editingId) {
        await api.put(`/api/v1/work-orders/${editingId}`, {
          title: form.title,
          description: form.description,
          equipment_id: form.equipment_id,
          assigned_to: form.assigned_to,
          status: form.status,
          priority: form.priority,
          cost: Number(form.cost),
        })
      } else {
        await api.post('/api/v1/work-orders', {
          title: form.title,
          description: form.description,
          equipment_id: form.equipment_id,
          assigned_to: form.assigned_to,
          status: form.status,
          priority: form.priority,
          cost: Number(form.cost),
        })
      }
      setForm(defaultWorkOrder)
      setShowForm(false)
      setEditingId(null)
      refresh()
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Unable to create work order.')
    }
  }

  const handleEdit = (order: WorkOrder) => {
  setForm({
    title: order.title ?? '',
    description: order.description ?? '',
    equipment_id: order.equipment_id ?? undefined,
    assigned_to: order.assigned_to ?? undefined,
    status: order.status ?? 'pending',
    priority: order.priority ?? 'medium',
    cost: order.cost ?? 0,
  })

  setEditingId(order.id)
  setShowForm(true)
}
  const handleDelete = async (orderId: number) => {
    if (!window.confirm('Delete this work order?')) return
    try {
      await api.delete(`/api/v1/work-orders/${orderId}`)
      setOrders((prev) => prev.filter((o) => o.id !== orderId))
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Unable to delete work order.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Work order operations</p>
          <h1 className="text-3xl font-semibold text-slate-950 dark:text-slate-100">Work Orders</h1>
          <p className="mt-2 text-sm text-slate-500">Track material work orders, assignments and completion deadlines.</p>
        </div>
        <button
          onClick={() => setShowForm((prev) => !prev)}
          className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          {showForm ? 'Hide work order form' : 'New work order'}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_auto] items-end">
        <div className="grid gap-4 md:grid-cols-3">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search work orders"
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
          />
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
          >
            <option value="">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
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
              <span className="text-sm text-slate-500 dark:text-slate-300">Equipment</span>
              <select
                value={form.equipment_id ?? ''}
                onChange={(e) => setForm({ ...form, equipment_id: e.target.value ? Number(e.target.value) : undefined })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="">Select equipment</option>
                {equipmentOptions.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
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
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Assigned technician</span>
              <select
                value={form.assigned_to ?? ''}
                onChange={(e) => setForm({ ...form, assigned_to: e.target.value ? Number(e.target.value) : undefined })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="">Unassigned</option>
                {technicians.map((tech) => (
                  <option key={tech.id} value={tech.id}>{tech.full_name || tech.username}</option>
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
                <option value="pending">Pending</option>
                <option value="in_progress">In progress</option>
                <option value="completed">Completed</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Priority</span>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Estimated cost</span>
              <input
                type="number"
                value={form.cost}
                onChange={(e) => setForm({ ...form, cost: Number(e.target.value) })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
          </div>

          {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
          <button className="mt-6 rounded-3xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">Create work order</button>
        </form>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {orders.map((order) => (
          <div key={order.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-100">{order.title}</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Equipment: {order.equipment_id ?? 'Any'} · Assigned: {order.assigned_to ?? 'Unassigned'}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="space-y-2 text-right">
                  <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">{order.status}</span>
                  <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">{order.priority}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(order)} className="rounded-full px-3 py-1 bg-amber-200 text-amber-800 text-sm">Edit</button>
                  <button onClick={() => handleDelete(order.id)} className="rounded-full px-3 py-1 bg-red-200 text-red-800 text-sm">Delete</button>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{order.description || 'No additional details.'}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-4 text-sm dark:bg-slate-950">
                <p className="text-slate-500 dark:text-slate-400">Cost estimate</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">${order.cost ?? 0}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 text-sm dark:bg-slate-950">
                <p className="text-slate-500 dark:text-slate-400">Requested by</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">{order.requested_by ?? 'Team'}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
