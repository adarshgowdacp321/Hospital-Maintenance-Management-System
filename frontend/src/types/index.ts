export type UserRole = 'admin' | 'manager' | 'technician' | 'staff'

export interface User {
  id: number
  username: string
  email: string
  full_name?: string
  role: UserRole
  is_active?: boolean
}

export interface Equipment {
  id: number
  name: string
  category: string
  serial_number: string
  location: string
  status: string
  purchase_date?: string
  warranty_until?: string
  downtime_hours?: number
}

export interface MaintenanceRequest {
  id: number
  title: string
  description?: string
  equipment_id?: number
  scheduled_date?: string
  due_date?: string
  status: string
  assigned_to?: number
  request_type: string
  priority: string
  estimated_cost?: number
}

export interface WorkOrder {
  id: number
  title: string
  description?: string
  equipment_id?: number
  maintenance_id?: number
  requested_by?: number
  assigned_to?: number
  status: string
  priority: string
  cost?: number
}

export interface Complaint {
  id: number
  title: string
  description?: string
  reported_by?: number
  equipment_id?: number
  department: string
  status: string
}

export interface InventoryPart {
  id: number
  part_name: string
  sku: string
  quantity: number
  location: string
  threshold?: number
}

export interface NotificationItem {
  id: number
  message: string
  level: string
  user_id: number
  is_read: boolean
}

export interface ReportOverview {
  equipment_count: number
  maintenance_count: number
  open_work_orders: number
  technician_count: number
  inventory_count: number
}
