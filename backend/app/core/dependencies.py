from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.security import decode_access_token
from app.db.session import SessionLocal
from app.models.user import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl='/api/v1/auth/login')


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> User:
    try:
        payload = decode_access_token(token)
        user_id: int = int(payload.get('sub'))
        role = payload.get('role')
    except Exception:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Invalid authentication credentials')

    user = db.query(User).filter(User.id == user_id, User.is_active == True).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='User not found')
    user.role = role
    return user


def require_admin(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role != 'admin':
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='Admin access required')
    return current_user


def require_manager(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role not in ['admin', 'manager']:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='Manager access required')
    return current_user


def require_technician_or_higher(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role not in ['admin', 'manager', 'technician']:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='Technician or higher role required')
    return current_user


def require_staff_or_higher(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role not in ['admin', 'manager', 'technician', 'staff']:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='Staff or higher role required')
    return current_user
