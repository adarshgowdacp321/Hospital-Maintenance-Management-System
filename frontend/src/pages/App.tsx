import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import Login from './Login'
import Register from './Register'
import Dashboard from './Dashboard'
import EquipmentPage from './Equipment'
import MaintenancePage from './Maintenance'
import WorkOrdersPage from './WorkOrders'
import ComplaintsPage from './Complaints'
import InventoryPage from './Inventory'
import TechniciansPage from './Technicians'
import NotificationsPage from './Notifications'
import ReportsPage from './Reports'
import { isAuthenticated } from '../utils/auth'

function PrivateRoute({ children }: { children: JSX.Element }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />
}

function PublicRoute({ children }: { children: JSX.Element }) {
  return isAuthenticated() ? <Navigate to="/" replace /> : children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="equipment" element={<EquipmentPage />} />
        <Route path="maintenance" element={<MaintenancePage />} />
        <Route path="work-orders" element={<WorkOrdersPage />} />
        <Route path="complaints" element={<ComplaintsPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="technicians" element={<TechniciansPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="reports" element={<ReportsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
