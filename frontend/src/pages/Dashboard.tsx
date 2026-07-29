import React, { useEffect, useRef, useState } from 'react'
import Chart from 'chart.js/auto'
import api from '../services/api'
import { ReportOverview } from '../types'

export default function Dashboard() {
  const [overview, setOverview] = useState<ReportOverview | null>(null)
  const [activity, setActivity] = useState<string[]>([])
  const chartRef = useRef<HTMLCanvasElement | null>(null)
  const chartInstanceRef = useRef<Chart | null>(null)

  useEffect(() => {
    api.get('/api/v1/reports/overview')
      .then((response) => setOverview(response.data))
      .catch(() => {
        window.location.href = '/login'
      })

    api.get('/api/v1/reports/analytics')
      .then((response) => {
        const updates = response.data.top_equipment.map((item: any) => `Top downtime: ${item.name} (${item.downtime_hours} hrs)`)
        setActivity([`Dashboard refreshed with latest insights`, ...updates])
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!overview || !chartRef.current) return

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy()
    }

    const ctx = chartRef.current.getContext('2d')
    if (!ctx) return

    chartInstanceRef.current = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Equipment', 'Maintenance', 'Open Work Orders', 'Technicians', 'Inventory'],
        datasets: [
          {
            data: [overview.equipment_count, overview.maintenance_count, overview.open_work_orders, overview.technician_count, overview.inventory_count],
            backgroundColor: ['#0ea5e9', '#14b8a6', '#f97316', '#8b5cf6', '#22c55e'],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom', labels: { color: '#64748b' } },
        },
      },
    })
  }, [overview])

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3 xl:grid-cols-4">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Total Equipment</p>
          <p className="mt-4 text-4xl font-semibold text-slate-950 dark:text-slate-100">{overview?.equipment_count ?? '--'}</p>
          <p className="mt-3 text-sm text-slate-500">Asset inventory spread across the facility.</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Active Maintenance</p>
          <p className="mt-4 text-4xl font-semibold text-slate-950 dark:text-slate-100">{overview?.maintenance_count ?? '--'}</p>
          <p className="mt-3 text-sm text-slate-500">Scheduled and in-progress service requests.</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Open Work Orders</p>
          <p className="mt-4 text-4xl font-semibold text-slate-950 dark:text-slate-100">{overview?.open_work_orders ?? '--'}</p>
          <p className="mt-3 text-sm text-slate-500">Live assignments pending completion.</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Technician Pool</p>
          <p className="mt-4 text-4xl font-semibold text-slate-950 dark:text-slate-100">{overview?.technician_count ?? '--'}</p>
          <p className="mt-3 text-sm text-slate-500">Active maintenance specialists available.</p>
        </article>
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Monthly Snapshot</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-100">Healthcare Operations</h2>
            </div>
          </div>
          <div className="mt-8 h-[320px]">
            <canvas ref={chartRef} className="h-full w-full" />
          </div>
        </div>

        <aside className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Recent Activity</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-950 dark:text-slate-100">Live operations feed</h2>
          </div>
          <div className="space-y-3">
            {activity.length === 0 ? (
              <p className="text-sm text-slate-500">Loading the most recent system updates...</p>
            ) : (
              activity.map((item, index) => (
                <div key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  {item}
                </div>
              ))
            )}
          </div>
        </aside>
      </section>
    </div>
  )
}
