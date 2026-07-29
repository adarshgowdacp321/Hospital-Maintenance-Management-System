from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base


class Complaint(Base):
    __tablename__ = 'complaints'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False)
    description = Column(String, nullable=True)
    reported_by = Column(Integer, ForeignKey('users.id', ondelete='SET NULL'), nullable=True)
    equipment_id = Column(Integer, ForeignKey('equipment.id', ondelete='SET NULL'), nullable=True)
    department = Column(String(100), nullable=False, default='General')
    status = Column(String(50), nullable=False, default='open')
    created_at = Column(DateTime, default=datetime.utcnow)

    equipment = relationship('Equipment', back_populates='complaints')
    reporter = relationship('User', foreign_keys=[reported_by])
