# app/modules/users/views.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.modules.users.schemas import UserCreate, UserUpdate, UserOut, ProjectOut
from app.modules.users import utils
from app.modules.leads import utils as leads_utils
from app.modules.leads.schemas import LeadOut
from app.modules.users.utils import hash_password
from app.modules.auth.views import current_user
from app.modules.auth.schemas import AuthUser

router = APIRouter(prefix="/users", tags=["Users"])

@router.post("/", response_model=UserOut, status_code=status.HTTP_201_CREATED)
async def create_user_endpoint(data: UserCreate, db: AsyncSession = Depends(get_db)):

    existing = await utils.get_user_by_email(db, data.email)
    if existing:
        raise HTTPException(status_code=400, detail="User with this email already exists")
    user = await utils.create_user(db, data)
    print("Created user:", user.email, user.id, user.password_hash)
    return user

@router.get("/", response_model=list[UserOut])
async def list_users(db: AsyncSession = Depends(get_db), skip: int = 0, limit: int = 50):
    users = await utils.get_users(db, skip=skip, limit=limit)
    return users

@router.get("/me")
async def get_me(user: AuthUser = Depends(current_user)):
    
    if not user:
        raise HTTPException(404, "User not found")
    return user

@router.get("/{user_id}", response_model=UserOut)
async def get_user_endpoint(user_id: int, db: AsyncSession = Depends(get_db)):
    user = await utils.get_user(db, user_id)
    if not user:
        raise HTTPException(404, "User not found")
    return user

@router.put("/{user_id}", response_model=UserOut)
async def update_user_endpoint(user_id: int, data: UserUpdate, db: AsyncSession = Depends(get_db)):
    user = await utils.update_user(db, user_id, data)
    if not user:
        raise HTTPException(404, "User not found")
    return user

@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user_endpoint(user_id: int, db: AsyncSession = Depends(get_db)):
    ok = await utils.delete_user(db, user_id)
    if not ok:
        raise HTTPException(404, "User not found")
    return {"status": "deleted"}

@router.get("/{user_id}/projects", response_model=list[ProjectOut])
async def user_projects(user_id: int, db: AsyncSession = Depends(get_db)):
    pr = await utils.get_user_projects(db, user_id)
    if pr is None:
        raise HTTPException(404, "User not found")
    return pr

@router.get("/{user_id}/leads", response_model=list[LeadOut])
async def user_leads(
        user_id: int,
        skip: int = 0,
        limit: int = 100,
        db: AsyncSession = Depends(get_db)):
    user = await utils.get_user(db, user_id)
    if not user:
        raise HTTPException(404, "User not found")
    leads = await leads_utils.get_user_leads(db, user, skip, limit)
    return leads

@router.get("/role/{role_name}", response_model=list[UserOut])
async def by_role(role_name: str, db: AsyncSession = Depends(get_db)):
    return await utils.get_users_by_role(db, role_name)