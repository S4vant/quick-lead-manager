from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.models.role import Role, role_permissions
from app.models.permission import Permission
from app.modules.roles.schemas import RoleCreate, RoleUpdate
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload


BASE_ROLES = [
    {"name": "manager", "description": "Full manager access"},
    {"name": "operator", "description": "Operational staff"},
    {"name": "client", "description": "Client account"},
]


"""
Seed base roles into the database if they do not exist.
"""

async def seed_base_roles(session: AsyncSession):
    for data in BASE_ROLES:
        query = select(Role).where(Role.name == data["name"])
        exists = await session.scalar(query)

        if not exists:
            role = Role(**data)
            session.add(role)

    await session.commit()


async def get_all_roles(db: AsyncSession):
    result = await db.execute(
        select(Role)
    )
    roles = result.scalars().all()
    return roles


async def def_get_role(db: AsyncSession, role_id: int):
    result = await db.execute(
        select(Role)
        .options(selectinload(Role.permissions))
        .where(Role.id == role_id)
    )
    return result.scalar_one_or_none()


async def get_role_by_name(db: AsyncSession, name: str):
    result = await db.execute(select(Role).where(Role.name == name))
    return result.scalar_one_or_none()


async def get_permission_by_code(db: AsyncSession, code: str):
    result = await db.execute(select(Permission).where(Permission.code == code))
    return result.scalar_one_or_none()


async def def_create_role(db: AsyncSession, data: RoleCreate):
    role = Role(name=data.name, description=data.description, permissions=[])
    db.add(role)
    await db.flush()

    for code in data.permissions:
        perm = await get_permission_by_code(db, code)
        if perm:
            role.permissions.append(perm)

    await db.commit()
    await db.refresh(role)
    return role


async def def_update_role(db: AsyncSession, role_id: int, data: RoleUpdate):
    role = await def_get_role(db, role_id)
    if not role:
        return None

    role.name = data.name
    role.description = data.description

    # обновляем разрешения — стираем все и вставляем заново
    role.permissions.clear()

    for code in data.permissions:
        perm = await get_permission_by_code(db, code)
        if perm:
            role.permissions.append(perm)

    await db.commit()
    await db.refresh(role)
    return role


async def def_delete_role(db: AsyncSession, role_id: int):
    role = await def_get_role(db, role_id)
    if not role:
        return None

    await db.delete(role)
    await db.commit()
    return role

async def get_role_by_name(db: AsyncSession, role_name: str):
    result = await db.execute(select(Role).where(Role.name == role_name))
    return result.scalar_one_or_none()