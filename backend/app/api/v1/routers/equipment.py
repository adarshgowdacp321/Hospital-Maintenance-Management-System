from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.dependencies import get_db, require_manager
from app.models.equipment import Equipment
from app.models.maintenance import MaintenanceRequest
from app.models.work_order import WorkOrder
from app.models.complaint import Complaint
from app.schemas.equipment import EquipmentCreate, EquipmentOut, EquipmentUpdate

router = APIRouter()


@router.get('/', response_model=List[EquipmentOut])
def list_equipment(
    search: Optional[str] = None,
    status: Optional[str] = None,
    category: Optional[str] = None,
    page: int = 1,
    page_size: int = 20,
    db: Session = Depends(get_db),
):
    query = db.query(Equipment)
    if search:
        search_term = f'%{search.lower()}%'
        query = query.filter(
            Equipment.name.ilike(search_term)
            | Equipment.category.ilike(search_term)
            | Equipment.serial_number.ilike(search_term)
            | Equipment.location.ilike(search_term)
        )
    if status:
        query = query.filter(Equipment.status == status)
    if category:
        query = query.filter(Equipment.category == category)
    results = query.offset((page - 1) * page_size).limit(page_size).all()
    return results


@router.post('/', response_model=EquipmentOut, status_code=status.HTTP_201_CREATED)
def create_equipment(equipment_in: EquipmentCreate, db: Session = Depends(get_db), manager=Depends(require_manager)):
    equipment = Equipment(**equipment_in.dict())
    db.add(equipment)
    db.commit()
    db.refresh(equipment)
    return equipment


@router.get('/{equipment_id}', response_model=EquipmentOut)
def get_equipment(equipment_id: int, db: Session = Depends(get_db)):
    equipment = db.query(Equipment).filter(Equipment.id == equipment_id).first()
    if not equipment:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Equipment not found')
    return equipment


@router.get('/{equipment_id}/history')
def equipment_history(equipment_id: int, db: Session = Depends(get_db)):
    equipment = db.query(Equipment).filter(Equipment.id == equipment_id).first()
    if not equipment:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Equipment not found')

    maintenance = db.query(MaintenanceRequest).filter(MaintenanceRequest.equipment_id == equipment_id).all()
    work_orders = db.query(WorkOrder).filter(WorkOrder.equipment_id == equipment_id).all()
    complaints = db.query(Complaint).filter(Complaint.equipment_id == equipment_id).all()

    return {
        'equipment': equipment,
        'maintenance_history': maintenance,
        'work_orders': work_orders,
        'complaints': complaints,
    }


@router.put('/{equipment_id}', response_model=EquipmentOut)
def update_equipment(equipment_id: int, equipment_in: EquipmentUpdate, db: Session = Depends(get_db), manager=Depends(require_manager)):
    equipment = db.query(Equipment).filter(Equipment.id == equipment_id).first()
    if not equipment:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Equipment not found')
    for field, value in equipment_in.dict(exclude_unset=True).items():
        setattr(equipment, field, value)
    db.commit()
    db.refresh(equipment)
    return equipment


@router.delete('/{equipment_id}', response_model=None)
def delete_equipment(equipment_id: int, db: Session = Depends(get_db), manager=Depends(require_manager)):
    equipment = db.query(Equipment).filter(Equipment.id == equipment_id).first()
    if not equipment:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Equipment not found')
    db.delete(equipment)
    db.commit()
    return None
