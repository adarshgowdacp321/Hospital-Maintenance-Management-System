from datetime import datetime
from sqlalchemy import Column, Integer, String, Date, DateTime
from sqlalchemy.orm import relationship
from app.db.base import Base


class Equipment(Base):
    __tablename__ = 'equipment'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    category = Column(String(100), nullable=False)
    serial_number = Column(String(100), unique=True, nullable=False)
    location = Column(String(150), nullable=False)
    status = Column(String(50), nullable=False, default='operational')
    downtime_hours = Column(Integer, default=0)
    purchase_date = Column(Date, nullable=True)
    warranty_until = Column(Date, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    maintenance_requests = relationship('MaintenanceRequest', back_populates='equipment')
    work_orders = relationship('WorkOrder', back_populates='equipment')
    complaints = relationship('Complaint', back_populates='equipment')
