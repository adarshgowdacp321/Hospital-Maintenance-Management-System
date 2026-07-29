import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { NotificationItem } from '../types'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const refresh = () => {
    api.get('/api/v1/notifications')
      .then((response) => setNotifications(response.data))
      .catch(() => { window.location.href = '/login' })
  }

  useEffect(() => {
    refresh()
  }, [])

  const markRead = (notificationId: number) => {
    api.post('/api/v1/notifications/mark-read', null, { params: { notification_id: notificationId } })
      .then(() => {
        setNotifications((prev) => prev.map((item) => item.id === notificationId ? { ...item, is_read: true } : item))
      })
  }

  const markAllRead = async () => {
    const unread = notifications.filter((n) => !n.is_read)
    await Promise.all(unread.map((n) => api.post('/api/v1/notifications/mark-read', null, { params: { notification_id: n.id } })))
    setNotifications((prev) => prev.map((i) => ({ ...i, is_read: true })))
  }

  const visible = filter === 'all' ? notifications : notifications.filter((n) => !n.is_read)
  const unreadCount = notifications.filter((n) => !n.is_read).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Notifications</h2>
          <p className="text-sm text-slate-500">System alerts and operational messages.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-slate-600">Unread: <span className="font-semibold">{unreadCount}</span></div>
          <button onClick={markAllRead} disabled={unreadCount === 0} className="rounded-3xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-900 disabled:opacity-60">Mark all read</button>
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={() => setFilter('all')} className={`px-3 py-1 rounded-2xl ${filter === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100'}`}>All</button>
        <button onClick={() => setFilter('unread')} className={`px-3 py-1 rounded-2xl ${filter === 'unread' ? 'bg-slate-900 text-white' : 'bg-slate-100'}`}>Unread</button>
      </div>

      <div className="grid gap-4">
        {visible.map((notification) => (
          <div key={notification.id} className={`rounded-2xl p-4 shadow-sm ${notification.is_read ? 'bg-white border border-slate-200' : 'bg-cyan-50 border border-cyan-200'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-sm font-semibold uppercase text-slate-700">{notification.level}</div>
                <p className="text-sm text-slate-600">{notification.message}</p>
              </div>
              {!notification.is_read ? (
                <button onClick={() => markRead(notification.id)} className="text-sm text-blue-600">Mark read</button>
              ) : (
                <span className="text-sm text-slate-400">Read</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

