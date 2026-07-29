from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.dependencies import get_db, require_manager, require_staff_or_higher
from app.core.security import get_password_hash
from app.models.user import User
from app.schemas.user import UserCreate, UserOut

router = APIRouter()


@router.get('/', response_model=List[UserOut])
def list_technicians(db: Session = Depends(get_db), user=Depends(require_staff_or_higher)):
    return db.query(User).filter(User.role == 'technician').all()


@router.post('/', response_model=UserOut, status_code=status.HTTP_201_CREATED)
def add_technician(user_in: UserCreate, db: Session = Depends(get_db), manager=Depends(require_manager)):
    if user_in.role != 'technician':
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='Role must be technician')
    existing = db.query(User).filter((User.username == user_in.username) | (User.email == user_in.email)).first()
    if existing:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='User already exists')
    user = User(
        username=user_in.username,
        email=user_in.email,
        full_name=user_in.full_name,
        hashed_password=get_password_hash(user_in.password),
        role='technician',
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user
