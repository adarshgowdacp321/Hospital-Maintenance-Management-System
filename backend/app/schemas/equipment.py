from datetime import date
from typing import Optional
from pydantic import BaseModel


class EquipmentBase(BaseModel):
    name: str
    category: str
    serial_number: str
    location: str
    status: str
    downtime_hours: Optional[int] = 0
    purchase_date: Optional[date]
    warranty_until: Optional[date]


class EquipmentCreate(EquipmentBase):
    pass


class EquipmentUpdate(BaseModel):
    name: Optional[str]
    category: Optional[str]
    serial_number: Optional[str]
    location: Optional[str]
    status: Optional[str]
    downtime_hours: Optional[int]
    purchase_date: Optional[date]
    warranty_until: Optional[date]


class EquipmentOut(EquipmentBase):
    id: int

    class Config:
        orm_mode = True
