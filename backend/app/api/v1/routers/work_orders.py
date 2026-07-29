from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.dependencies import get_db, require_technician_or_higher
from app.models.work_order import WorkOrder
from app.schemas.work_order import WorkOrderCreate, WorkOrderOut, WorkOrderUpdate

router = APIRouter()


@router.get('/', response_model=List[WorkOrderOut])
def list_work_orders(
    search: Optional[str] = None,
    status: Optional[str] = None,
    priority: Optional[str] = None,
    page: int = 1,
    page_size: int = 20,
    db: Session = Depends(get_db),
):
    query = db.query(WorkOrder)
    if search:
        search_term = f'%{search.lower()}%'
        query = query.filter(WorkOrder.title.ilike(search_term) | WorkOrder.description.ilike(search_term))
    if status:
        query = query.filter(WorkOrder.status == status)
    if priority:
        query = query.filter(WorkOrder.priority == priority)
    return query.offset((page - 1) * page_size).limit(page_size).all()


@router.post('/', response_model=WorkOrderOut, status_code=status.HTTP_201_CREATED)
def create_work_order(work_order_in: WorkOrderCreate, db: Session = Depends(get_db), user=Depends(require_technician_or_higher)):
    work_order = WorkOrder(**work_order_in.dict())
    db.add(work_order)
    db.commit()
    db.refresh(work_order)
    return work_order


@router.get('/{work_order_id}', response_model=WorkOrderOut)
def get_work_order(work_order_id: int, db: Session = Depends(get_db)):
    work_order = db.query(WorkOrder).filter(WorkOrder.id == work_order_id).first()
    if not work_order:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Work order not found')
    return work_order


@router.put('/{work_order_id}', response_model=WorkOrderOut)
def update_work_order(work_order_id: int, work_order_in: WorkOrderUpdate, db: Session = Depends(get_db), user=Depends(require_technician_or_higher)):
    work_order = db.query(WorkOrder).filter(WorkOrder.id == work_order_id).first()
    if not work_order:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Work order not found')
    for field, value in work_order_in.dict(exclude_unset=True).items():
        setattr(work_order, field, value)
    db.commit()
    db.refresh(work_order)
    return work_order


@router.delete('/{work_order_id}', response_model=None)
def delete_work_order(work_order_id: int, db: Session = Depends(get_db), user=Depends(require_technician_or_higher)):
    work_order = db.query(WorkOrder).filter(WorkOrder.id == work_order_id).first()
    if not work_order:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Work order not found')
    db.delete(work_order)
    db.commit()
    return None
