from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime
from app.db.base import Base


class InventoryPart(Base):
    __tablename__ = 'inventory_parts'

    id = Column(Integer, primary_key=True, index=True)
    part_name = Column(String(150), nullable=False)
    sku = Column(String(100), unique=True, nullable=False)
    quantity = Column(Integer, nullable=False, default=0)
    location = Column(String(150), nullable=False)
    threshold = Column(Integer, default=0)
    unit_price = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
