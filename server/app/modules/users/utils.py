# app/modules/users/utils.py
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.user import User
from app.models.lead import Lead
from app.models.project import Project
from app.modules.users.schemas import UserCreate, UserUpdate
from passlib.context import CryptContext
from sqlalchemy.orm import selectinload
from starlette.concurrency import run_in_threadpool
from typing import List, Optional
pwd_context = CryptContext(
    schemes=["argon2"],
    deprecated="auto"
)
# Асинхронное хеширование строки
async def hash_password(password: str) -> str:
    hashed = await run_in_threadpool(pwd_context.hash, password)
    return hashed[30:90]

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
        )
        print("Creating user in DB:", user.email, user.password_hash, flush=True)

        db.add(user)
        await db.commit()
        await db.refresh(user)
        return user
    except Exception as e:
        print("ERROR in create_user:", e, flush=True)
        raise


# ---------- GET ----------
async def get_user(db: AsyncSession, user_id: int) -> Optional[User]:
    q = await db.execute(select(User).where(User.id == user_id))
    return q.scalars().first()

async def get_user_by_email(db: AsyncSession, email: str) -> Optional[User]:
    q = await db.execute(select(User).where(User.email == email))
    return q.scalars().first()

async def get_users(db: AsyncSession, skip: int = 0, limit: int = 50) -> List[User]:
    q = await db.execute(select(User).offset(skip).limit(limit))
    return q.scalars().all()

# ---------- UPDATE ----------
async def update_user(db: AsyncSession, user_id: int, data: UserUpdate) -> Optional[User]:
    user = await get_user(db, user_id)
    if not user:
        return None

    if data.email is not None:
        user.email = data.email
    if data.first_name is not None:
        user.first_name = data.first_name
    if data.last_name is not None:
        user.last_name = data.last_name
    if data.role_id is not None:
        user.role_id = data.role_id
    if data.password is not None:
        user.password_hash = await hash_password(data.password)
    if data.is_active is not None:
        user.is_active = data.is_active

    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user

# ---------- DELETE ----------
async def delete_user(db: AsyncSession, user_id: int) -> bool:
    user = await get_user(db, user_id)
    if not user:
        return False
    await db.delete(user)
    await db.commit()
    return True

# ---------- PROJECT RELATIONS ----------
async def get_user_projects(db: AsyncSession, user_id: int):
    result = await db.execute(
        select(User)
        .options(selectinload(User.projects))
        .where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user:
        return None
    return user.projects

async def get_users_by_role(db: AsyncSession, role_name: str):
    from app.models.role import Role
    q = await db.execute(
        select(User).join(Role).where(Role.name == role_name)
    )
    return q.scalars().all()

# ---------- LEADS RELATIONS ----------
async def get_user_leads(db: AsyncSession, user: User, skip: int = 0, limit: int = 100) -> List[Lead]:
    user_project_ids = [project.id for project in user.projects]
    result = await db.execute(
        select(Lead)
        .options(selectinload(Lead.project))
        .where(Lead.project_id.in_(user_project_ids))
        .offset(skip)
        .limit(limit)
    )
    return result.scalars().all()