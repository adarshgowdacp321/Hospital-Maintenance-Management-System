from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base


class WorkOrder(Base):
    __tablename__ = 'work_orders'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False)
    description = Column(String, nullable=True)
    equipment_id = Column(Integer, ForeignKey('equipment.id', ondelete='SET NULL'), nullable=True)
    maintenance_id = Column(Integer, ForeignKey('maintenance_requests.id', ondelete='SET NULL'), nullable=True)
    requested_by = Column(Integer, ForeignKey('users.id', ondelete='SET NULL'), nullable=True)
    assigned_to = Column(Integer, ForeignKey('users.id', ondelete='SET NULL'), nullable=True)
    status = Column(String(50), nullable=False, default='open')
    priority = Column(String(50), nullable=False, default='medium')
    cost = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

    equipment = relationship('Equipment', back_populates='work_orders')
    maintenance = relationship('MaintenanceRequest', back_populates='work_orders')
    requested_user = relationship('User', foreign_keys=[requested_by])
    assigned_user = relationship('User', foreign_keys=[assigned_to])
