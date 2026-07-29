from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.dependencies import get_db, require_staff_or_higher
from app.models.complaint import Complaint
from app.schemas.complaint import ComplaintCreate, ComplaintOut, ComplaintUpdate

router = APIRouter()


@router.get('/', response_model=List[ComplaintOut])
def list_complaints(
    search: Optional[str] = None,
    status: Optional[str] = None,
    page: int = 1,
    page_size: int = 20,
    db: Session = Depends(get_db),
):
    query = db.query(Complaint)
    if search:
        search_term = f'%{search.lower()}%'
        query = query.filter(Complaint.title.ilike(search_term) | Complaint.description.ilike(search_term))
    if status:
        query = query.filter(Complaint.status == status)
    return query.offset((page - 1) * page_size).limit(page_size).all()


@router.post('/', response_model=ComplaintOut, status_code=status.HTTP_201_CREATED)
def create_complaint(complaint_in: ComplaintCreate, db: Session = Depends(get_db), user=Depends(require_staff_or_higher)):
    complaint = Complaint(**complaint_in.dict())
    db.add(complaint)
    db.commit()
    db.refresh(complaint)
    return complaint


@router.get('/{complaint_id}', response_model=ComplaintOut)
def get_complaint(complaint_id: int, db: Session = Depends(get_db)):
    complaint = db.query(Complaint).filter(Complaint.id == complaint_id).first()
    if not complaint:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Complaint not found')
    return complaint


@router.put('/{complaint_id}', response_model=ComplaintOut)
def update_complaint(complaint_id: int, complaint_in: ComplaintUpdate, db: Session = Depends(get_db), user=Depends(require_staff_or_higher)):
    complaint = db.query(Complaint).filter(Complaint.id == complaint_id).first()
    if not complaint:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Complaint not found')
    for field, value in complaint_in.dict(exclude_unset=True).items():
        setattr(complaint, field, value)
    db.commit()
    db.refresh(complaint)
    return complaint


@router.delete('/{complaint_id}', response_model=None)
def delete_complaint(complaint_id: int, db: Session = Depends(get_db), user=Depends(require_staff_or_higher)):
    complaint = db.query(Complaint).filter(Complaint.id == complaint_id).first()
    if not complaint:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Complaint not found')
    db.delete(complaint)
    db.commit()
    return None
