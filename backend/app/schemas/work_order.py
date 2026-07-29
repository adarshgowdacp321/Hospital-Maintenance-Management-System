from typing import Optional
from pydantic import BaseModel


class WorkOrderBase(BaseModel):
    title: str
    description: Optional[str]
    equipment_id: Optional[int]
    maintenance_id: Optional[int]
    requested_by: Optional[int]
    assigned_to: Optional[int]
    status: str
    priority: str
    cost: Optional[int] = 0


class WorkOrderCreate(WorkOrderBase):
    pass


class WorkOrderUpdate(BaseModel):
    title: Optional[str]
    description: Optional[str]
    equipment_id: Optional[int]
    maintenance_id: Optional[int]
    requested_by: Optional[int]
    assigned_to: Optional[int]
    status: Optional[str]
    priority: Optional[str]
    cost: Optional[int]


class WorkOrderOut(WorkOrderBase):
    id: int

    class Config:
        orm_mode = True
