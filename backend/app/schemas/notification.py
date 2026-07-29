from typing import Optional
from pydantic import BaseModel


class NotificationBase(BaseModel):
    message: str
    level: str
    user_id: int
    is_read: Optional[bool] = False


class NotificationCreate(NotificationBase):
    pass


class NotificationUpdate(BaseModel):
    message: Optional[str]
    level: Optional[str]
    is_read: Optional[bool]


class NotificationOut(NotificationBase):
    id: int

    class Config:
        orm_mode = True
