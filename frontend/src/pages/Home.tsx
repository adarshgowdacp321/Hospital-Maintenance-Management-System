import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Home() {
  const [overview, setOverview] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      window.location.href = '/login'
      return
    }
    axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/v1/reports/overview`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => setOverview(r.data))
      .catch(() => { window.location.href = '/login' })
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-3xl mb-4">Dashboard</h1>
      {overview ? (
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded shadow">Equipment: {overview.equipment_count}</div>
          <div className="p-4 bg-white rounded shadow">Maintenance: {overview.maintenance_count}</div>
          <div className="p-4 bg-white rounded shadow">Open Work Orders: {overview.open_work_orders}</div>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}
