from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime


# Базовая схема пользователя
class UserBase(BaseModel):
    email: EmailStr
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    role_id: int = Field(3, description="ID роли пользователя")


# Схема для создания пользователя
class UserCreate(UserBase):
    password: str = Field(min_length=6, max_length=72)

# Схема для обновления пользователя
class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    role_id: Optional[int] = Field(None, description="ID роли пользователя")
    password: Optional[str] = None
    is_active: Optional[bool] = None

# Схема для вывода информации о пользователе
class UserOut(UserBase):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Схема для вывода информации о проекте
class ProjectOut(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True
