from typing import Optional
from pydantic import BaseModel


class InventoryBase(BaseModel):
    part_name: str
    sku: str
    quantity: int
    location: str
    threshold: Optional[int]
    unit_price: Optional[int] = 0


class InventoryCreate(InventoryBase):
    pass


class InventoryUpdate(BaseModel):
    part_name: Optional[str]
    sku: Optional[str]
    quantity: Optional[int]
    location: Optional[str]
    threshold: Optional[int]
    unit_price: Optional[int]


class InventoryOut(InventoryBase):
    id: int

    class Config:
        orm_mode = True
