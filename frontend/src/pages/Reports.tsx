import React, { useEffect, useRef, useState } from 'react'
import Chart from 'chart.js/auto'
import api from '../services/api'

type AnalyticsData = {
  maintenance_by_status: Array<{ status: string; count: number }>
  complaint_by_department: Array<{ department: string; count: number }>
  top_equipment: Array<{ name: string; downtime_hours: number }>
  monthly_work: Array<{ month: string; orders: number }>
}

export default function ReportsPage() {
  const [overview, setOverview] = useState<any>(null)
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const statusChartRef = useRef<HTMLCanvasElement | null>(null)
  const monthChartRef = useRef<HTMLCanvasElement | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.get('/api/v1/reports/overview')
      .then((response) => setOverview(response.data))
      .catch(() => setError('Failed to load overview.'))

    api.get('/api/v1/reports/analytics')
      .then((response) => setAnalytics(response.data))
      .catch(() => setError('Failed to load analytics.'))
  }, [])

  useEffect(() => {
    if (!analytics || !statusChartRef.current || !monthChartRef.current) return

    const statusCtx = statusChartRef.current.getContext('2d')
    const monthCtx = monthChartRef.current.getContext('2d')
    if (!statusCtx || !monthCtx) return

    new Chart(statusCtx, {
      type: 'bar',
      data: {
        labels: analytics.maintenance_by_status.map((item) => item.status),
        datasets: [{
          label: 'Requests',
          data: analytics.maintenance_by_status.map((item) => item.count),
          backgroundColor: ['#0ea5e9', '#22c55e', '#f97316', '#a855f7'],
        }],
      },
      options: { responsive: true, plugins: { legend: { display: false } } },
    })

    new Chart(monthCtx, {
      type: 'line',
      data: {
        labels: analytics.monthly_work.map((item) => item.month),
        datasets: [{
          label: 'Work orders',
          data: analytics.monthly_work.map((item) => item.orders),
          borderColor: '#0ea5e9',
          backgroundColor: 'rgba(14,165,233,0.25)',
          fill: true,
          tension: 0.4,
        }],
      },
      options: { responsive: true, plugins: { legend: { display: false } } },
    })
  }, [analytics])

  const download = async (url: string, label: string) => {
    try {
      const response = await api.get(url, { responseType: 'blob' })
      const blob = new Blob([response.data], { type: response.headers['content-type'] })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = `${label}`
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch {
      setError('Export failed. Please try again.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Reports & exports</p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-100">Analytics hub</h1>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button onClick={() => download('/api/v1/reports/export/pdf', 'HMS_Summary.pdf')} className="rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              Export PDF
            </button>
            <button onClick={() => download('/api/v1/reports/export/excel', 'HMS_Summary.xlsx')} className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              Export Excel
            </button>
          </div>
        </div>
        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Work order trends</p>
            <div className="mt-6 h-[300px]"><canvas ref={monthChartRef} className="h-full w-full" /></div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Maintenance status</p>
            <div className="mt-6 h-[300px]"><canvas ref={statusChartRef} className="h-full w-full" /></div>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Key results</p>
          <div className="mt-5 space-y-4">
            <div className="rounded-3xl bg-slate-950/95 p-5 text-slate-100">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Equipment</p>
              <p className="mt-2 text-3xl font-semibold">{overview?.equipment_count ?? '--'}</p>
            </div>
            <div className="rounded-3xl bg-slate-950/95 p-5 text-slate-100">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Open work orders</p>
              <p className="mt-2 text-3xl font-semibold">{overview?.open_work_orders ?? '--'}</p>
            </div>
            <div className="rounded-3xl bg-slate-950/95 p-5 text-slate-100">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Inventory items</p>
              <p className="mt-2 text-3xl font-semibold">{overview?.inventory_count ?? '--'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
