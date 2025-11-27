from pydantic import BaseModel, EmailStr
from app.modules.users.schemas import UserOut, UserCreate

class LoginSchema(BaseModel):
    email: EmailStr
    password: str


class AuthUser(BaseModel):
    id: int
    email: EmailStr
