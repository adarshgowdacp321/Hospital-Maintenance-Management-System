from datetime import date
from typing import Optional
from pydantic import BaseModel


class MaintenanceBase(BaseModel):
    title: str
    description: Optional[str]
    equipment_id: Optional[int]
    scheduled_date: Optional[date]
    due_date: Optional[date]
    status: str
    assigned_to: Optional[int]
    request_type: str
    priority: str
    estimated_cost: Optional[int] = 0


class MaintenanceCreate(MaintenanceBase):
    pass


class MaintenanceUpdate(BaseModel):
    title: Optional[str]
    description: Optional[str]
    equipment_id: Optional[int]
    scheduled_date: Optional[date]
    due_date: Optional[date]
    status: Optional[str]
    assigned_to: Optional[int]
    request_type: Optional[str]
    priority: Optional[str]
    estimated_cost: Optional[int]


class MaintenanceOut(MaintenanceBase):
    id: int

    class Config:
        orm_mode = True
