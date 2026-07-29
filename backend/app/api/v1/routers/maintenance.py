from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.dependencies import get_db, require_technician_or_higher
from app.models.maintenance import MaintenanceRequest
from app.schemas.maintenance import MaintenanceCreate, MaintenanceOut, MaintenanceUpdate

router = APIRouter()


@router.get('/', response_model=List[MaintenanceOut])
def list_maintenance(
    search: Optional[str] = None,
    status: Optional[str] = None,
    request_type: Optional[str] = None,
    page: int = 1,
    page_size: int = 20,
    db: Session = Depends(get_db),
):
    query = db.query(MaintenanceRequest)
    if search:
        search_term = f'%{search.lower()}%'
        query = query.filter(
            MaintenanceRequest.title.ilike(search_term)
            | MaintenanceRequest.description.ilike(search_term)
        )
    if status:
        query = query.filter(MaintenanceRequest.status == status)
    if request_type:
        query = query.filter(MaintenanceRequest.request_type == request_type)
    return query.offset((page - 1) * page_size).limit(page_size).all()


@router.post('/', response_model=MaintenanceOut, status_code=status.HTTP_201_CREATED)
def create_maintenance(maintenance_in: MaintenanceCreate, db: Session = Depends(get_db), user=Depends(require_technician_or_higher)):
    maintenance = MaintenanceRequest(**maintenance_in.dict())
    db.add(maintenance)
    db.commit()
    db.refresh(maintenance)
    return maintenance


@router.get('/{maintenance_id}', response_model=MaintenanceOut)
def get_maintenance(maintenance_id: int, db: Session = Depends(get_db)):
    maintenance = db.query(MaintenanceRequest).filter(MaintenanceRequest.id == maintenance_id).first()
    if not maintenance:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Maintenance request not found')
    return maintenance


@router.put('/{maintenance_id}', response_model=MaintenanceOut)
def update_maintenance(maintenance_id: int, maintenance_in: MaintenanceUpdate, db: Session = Depends(get_db), user=Depends(require_technician_or_higher)):
    maintenance = db.query(MaintenanceRequest).filter(MaintenanceRequest.id == maintenance_id).first()
    if not maintenance:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Maintenance request not found')
    for field, value in maintenance_in.dict(exclude_unset=True).items():
        setattr(maintenance, field, value)
    db.commit()
    db.refresh(maintenance)
    return maintenance


@router.delete('/{maintenance_id}', response_model=None)
def delete_maintenance(maintenance_id: int, db: Session = Depends(get_db), user=Depends(require_technician_or_higher)):
    maintenance = db.query(MaintenanceRequest).filter(MaintenanceRequest.id == maintenance_id).first()
    if not maintenance:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Maintenance request not found')
    db.delete(maintenance)
    db.commit()
    return None
