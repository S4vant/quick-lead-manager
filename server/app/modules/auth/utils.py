
from passlib.context import CryptContext 
import secrets
from starlette.concurrency import run_in_threadpool
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.user import User
from app.modules.users.schemas import UserCreate
from passlib.context import CryptContext
from starlette.concurrency import run_in_threadpool
from typing import Optional
from sqlalchemy import select
from datetime import datetime

pwd_context = CryptContext(
    schemes=["argon2"],
    deprecated="auto"
)
# Асинхронное хеширование строки
async def hash_password(password: str) -> str:
    hashed = await run_in_threadpool(pwd_context.hash, password)
    return hashed

# ---------- CREATE ----------
async def create_user(db: AsyncSession, data: UserCreate):
    try:
        hashed = await hash_password(data.password)
        print("Hashed password:", hashed, flush=True)

        user = User(
            email=data.email,
            password_hash=hashed,
            first_name=data.first_name,
            last_name=data.last_name,
            role_id=data.role_id,
            is_active=True,
            created_at=datetime.now()
        )
        print("Creating user in DB:", user.email, user.password_hash, flush=True)

        db.add(user)
        await db.commit()
        await db.refresh(user)
        return user
    except Exception as e:
        print("ERROR in create_user:", e, flush=True)
        raise


async def verify_password(plain_password: str, hashed_password: str) -> bool:
    # обязательно await
    return await run_in_threadpool(pwd_context.verify, plain_password, hashed_password)

def generate_session_token() -> str:
    return secrets.token_urlsafe(32)

async def get_user_by_email(db: AsyncSession, email: str) -> Optional[User]:
    q = await db.execute(select(User).where(User.email == email))
    return q.scalars().first()
