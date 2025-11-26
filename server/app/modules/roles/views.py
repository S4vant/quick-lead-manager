from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import APIRouter, Depends
from app.core.db import get_db
from app.modules.roles.schemas import RoleCreate, RoleUpdate
from app.modules.roles.utils import (
    get_all_roles, def_get_role, def_create_role,
    get_role_by_name, def_update_role, def_delete_role, get_role_by_name
)
from app.modules.roles.schemas import RoleCreate, RoleUpdate, RoleOut

router = APIRouter(prefix="/roles", tags=["Roles"])


@router.get("/", response_model=list[RoleOut])
async def get_roles(db: AsyncSession = Depends(get_db)):
    return await get_all_roles(db)



# @router.get("/{role_id}", response_model=RoleOut)
# async def get_role(role_id: int, db: AsyncSession):
#     role = await get_role(db, role_id)
#     if not role:
#         raise HTTPException(404, "Role not found")
#     return role
@router.get("/{role_id}", response_model=RoleOut)
async def get_role(role_id: int, db: AsyncSession = Depends(get_db)):
    role = await def_get_role(db, role_id)
    if not role:
        raise HTTPException(status_code=404, detail="Role not found")
    return role

@router.post("/", response_model=RoleOut)
async def create_role(data: RoleCreate, db: AsyncSession = Depends(get_db)):
    exists = await get_role_by_name(db, data.name)
    if exists:
        raise HTTPException(400, "Role already exists")
    return await def_create_role(db, data)

@router.put("/{role_id}", response_model=RoleOut)
async def view_update_role(role_id: int, data: RoleUpdate, db: AsyncSession = Depends(get_db)):
    role = await def_update_role(db, role_id, data)
    if not role:
        raise HTTPException(404, "Role not found")
    return role

@router.delete("/{role_id}")
async def delete_role(role_id: int, db: AsyncSession = Depends(get_db)):
    role = await def_delete_role(db, role_id)
    if not role:
        raise HTTPException(404, "Role not found")
    return {"detail": "Role deleted"}

@router.get("/by-name/{role_name}", response_model=RoleOut)
async def get_role_by_name_view(role_name: str, db: AsyncSession = Depends(get_db)):
    role = await get_role_by_name(db, role_name)
    if not role:
        raise HTTPException(status_code=404, detail="Role not found")
    return role