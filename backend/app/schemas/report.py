from pydantic import BaseModel


class ReportOverview(BaseModel):
    equipment_count: int
    maintenance_count: int
    open_work_orders: int
    technician_count: int
    inventory_count: int
