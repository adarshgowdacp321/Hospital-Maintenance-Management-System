from typing import Optional
from pydantic import BaseModel


class ComplaintBase(BaseModel):
    title: str
    description: Optional[str]
    reported_by: Optional[int]
    equipment_id: Optional[int]
    department: str
    status: str


class ComplaintCreate(ComplaintBase):
    pass


class ComplaintUpdate(BaseModel):
    title: Optional[str]
    description: Optional[str]
    reported_by: Optional[int]
    equipment_id: Optional[int]
    department: Optional[str]
    status: Optional[str]


class ComplaintOut(ComplaintBase):
    id: int

    class Config:
        orm_mode = True
