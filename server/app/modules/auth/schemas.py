from pydantic import BaseModel, EmailStr
from datetime import datetime

class LoginSchema(BaseModel):
    email: EmailStr
    password: str


class AuthUser(BaseModel):
    id: int
    email: EmailStr
    created_at: datetime
