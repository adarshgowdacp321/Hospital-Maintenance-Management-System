import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { InventoryPart } from '../types'
import Pagination from '../components/Pagination'
import { getUserRole } from '../utils/auth'

const defaultPart = {
  part_name: '',
  sku: '',
  quantity: 0,
  location: '',
  threshold: 0,
}

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryPart[]>([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(defaultPart)
  const [error, setError] = useState<string | null>(null)
  const userRole = getUserRole()
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [hasNext, setHasNext] = useState(false)

  const refresh = () => {
    api.get('/api/v1/inventory', { params: { search, page, page_size: pageSize } })
      .then((response) => {
        setItems(response.data)
        setHasNext(response.data.length === pageSize)
      })
      .catch(() => { window.location.href = '/login' })
  }

  useEffect(() => {
    refresh()
  }, [search, page, pageSize])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    try {
      await api.post('/api/v1/inventory', {
        ...form,
        quantity: Number(form.quantity),
        threshold: Number(form.threshold),
      })
      setForm(defaultPart)
      setShowForm(false)
      refresh()
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Unable to add inventory part.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Inventory control</p>
          <h1 className="text-3xl font-semibold text-slate-950 dark:text-slate-100">Inventory</h1>
          <p className="mt-2 text-sm text-slate-500">Track parts, manage thresholds and keep stock levels healthy.</p>
        </div>
        {userRole === 'manager' && (
          <button
            onClick={() => setShowForm((prev) => !prev)}
            className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            {showForm ? 'Hide inventory form' : 'Add inventory part'}
          </button>
        )}
      </div>
      <Pagination page={page} setPage={setPage} pageSize={pageSize} setPageSize={setPageSize} hasNext={hasNext} />

      <div className="grid gap-4 md:grid-cols-[1fr_auto] items-end">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search parts, SKU, location"
          className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
        />
        {userRole !== 'manager' && <p className="text-sm text-slate-500">Manager access required to add inventory.</p>}
      </div>

      {showForm && userRole === 'manager' && (
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Part name</span>
              <input
                value={form.part_name}
                onChange={(e) => setForm({ ...form, part_name: e.target.value })}
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">SKU</span>
              <input
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Quantity</span>
              <input
                type="number"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-500 dark:text-slate-300">Location</span>
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="text-sm text-slate-500 dark:text-slate-300">Threshold</span>
              <input
                type="number"
                value={form.threshold}
                onChange={(e) => setForm({ ...form, threshold: Number(e.target.value) })}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
          </div>
          {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
          <button className="mt-6 rounded-3xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">Add part</button>
        </form>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {items.map((item) => {
          const lowStock = item.threshold !== undefined && item.quantity <= item.threshold
          return (
            <div key={item.id} className={`rounded-3xl border p-6 shadow-sm ${lowStock ? 'border-red-300 bg-red-50 dark:border-red-700 dark:bg-red-950/40' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'}`}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-100">{item.part_name}</h2>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">SKU {item.sku} · {item.location}</p>
                </div>
                {lowStock ? (
                  <span className="rounded-full bg-red-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-red-700 dark:bg-red-900 dark:text-red-200">Low stock</span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">Healthy</span>
                )}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-4 text-sm dark:bg-slate-950">
                  <p className="text-slate-500 dark:text-slate-400">Quantity</p>
                  <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">{item.quantity}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-sm dark:bg-slate-950">
                  <p className="text-slate-500 dark:text-slate-400">Threshold</p>
                  <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">{item.threshold ?? '—'}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
