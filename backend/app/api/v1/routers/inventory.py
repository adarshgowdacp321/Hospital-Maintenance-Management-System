from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.dependencies import get_db, require_manager
from app.models.inventory import InventoryPart
from app.schemas.inventory import InventoryCreate, InventoryOut, InventoryUpdate

router = APIRouter()


@router.get('/', response_model=List[InventoryOut])
def list_parts(
    search: Optional[str] = None,
    page: int = 1,
    page_size: int = 20,
    db: Session = Depends(get_db),
):
    query = db.query(InventoryPart)
    if search:
        search_term = f'%{search.lower()}%'
        query = query.filter(
            InventoryPart.part_name.ilike(search_term) | InventoryPart.sku.ilike(search_term) | InventoryPart.location.ilike(search_term)
        )
    return query.offset((page - 1) * page_size).limit(page_size).all()


@router.post('/', response_model=InventoryOut, status_code=status.HTTP_201_CREATED)
def add_part(part_in: InventoryCreate, db: Session = Depends(get_db), manager=Depends(require_manager)):
    part = InventoryPart(**part_in.dict())
    db.add(part)
    db.commit()
    db.refresh(part)
    return part


@router.put('/{part_id}', response_model=InventoryOut)
def update_part(part_id: int, part_in: InventoryUpdate, db: Session = Depends(get_db), manager=Depends(require_manager)):
    part = db.query(InventoryPart).filter(InventoryPart.id == part_id).first()
    if not part:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Inventory part not found')
    for field, value in part_in.dict(exclude_unset=True).items():
        setattr(part, field, value)
    db.commit()
    db.refresh(part)
    return part


@router.delete('/{part_id}', response_model=None)
def delete_part(part_id: int, db: Session = Depends(get_db), manager=Depends(require_manager)):
    part = db.query(InventoryPart).filter(InventoryPart.id == part_id).first()
    if not part:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Inventory part not found')
    db.delete(part)
    db.commit()
    return None
