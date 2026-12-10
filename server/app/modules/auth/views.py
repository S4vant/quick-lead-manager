from fastapi import APIRouter, Depends, Response, Cookie, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.role import Role
from datetime import datetime

from app.core.db import get_db
import app.modules.auth.utils as utils
from app.modules.auth.schemas import LoginSchema, AuthUser
from app.modules.users.schemas import UserOut, UserCreate
from app.modules.auth.service import (
    authenticate_user,
    create_session,
    get_session,
    delete_session,
    current_user,
)


router = APIRouter(tags=["Auth"], prefix="/auth")


@router.post("/register", response_model=UserOut, status_code=status.HTTP_201_CREATED)
async def register(data: UserCreate, db: AsyncSession = Depends(get_db)):
    existing = await utils.get_user_by_email(db, data.email)
    if existing:
        raise HTTPException(status_code=400, detail="User with this email already exists")

    role_id = getattr(data, "role_id", 3)
    role_exists = await db.scalar(select(Role.id).where(Role.id == role_id))
    if not role_exists:
        raise HTTPException(status_code=400, detail="Role not found")

    user = await utils.create_user(db, data)
    return user


@router.post("/login")
async def login(data: LoginSchema, response: Response, db: AsyncSession = Depends(get_db)):
    user = await authenticate_user(db, data.email, data.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    token = await create_session(db, user.id)
    if not token:
        raise HTTPException(status_code=500, detail="Can't create session")

    # ставим куку на переданном response
    response.set_cookie(
        key="session_id",
        value=token,
        httponly=True,
        samesite="none",   # dev: "lax" или "none" в связке с secure
        secure=True,     # в dev -> False, в проде -> True + https
        max_age=7*24*60*60,
        path="/",
        domain=None
    )

    # можно вернуть dict — cookie уже установлена в response
    return {"message": "logged in"}

@router.get("/me")
async def get_me(user: AuthUser = Depends(current_user)):
    
    if not user:
        raise HTTPException(404, "User not found")
    return user

@router.post("/logout")
async def logout(
    response: Response,
    session_id: str | None = Cookie(default=None),
    db: AsyncSession = Depends(get_db)
):
    if session_id:
        await delete_session(db, session_id)

    response.delete_cookie("session_id")

    return {"message": "logged out"}



