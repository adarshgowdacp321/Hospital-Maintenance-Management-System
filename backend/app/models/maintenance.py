from datetime import datetime
from sqlalchemy import Column, Integer, String, Date, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base


class MaintenanceRequest(Base):
    __tablename__ = 'maintenance_requests'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False)
    description = Column(String, nullable=True)
    equipment_id = Column(Integer, ForeignKey('equipment.id', ondelete='SET NULL'), nullable=True)
    scheduled_date = Column(Date, nullable=True)
    due_date = Column(Date, nullable=True)
    status = Column(String(50), nullable=False, default='scheduled')
    assigned_to = Column(Integer, ForeignKey('users.id', ondelete='SET NULL'), nullable=True)
    request_type = Column(String(50), nullable=False)
    priority = Column(String(50), nullable=False, default='medium')
    estimated_cost = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

    equipment = relationship('Equipment', back_populates='maintenance_requests')
    assigned_user = relationship('User', foreign_keys=[assigned_to])
    work_orders = relationship('WorkOrder', back_populates='maintenance')
