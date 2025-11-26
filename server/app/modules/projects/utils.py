from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.project import Project
from app.models.user import User
from app.modules.projects.schemas import ProjectCreate
import secrets
from typing import List, Optional

def generate_api_key() -> str:
    return f"sk_{secrets.token_urlsafe(32)}"

async def create_project(db: AsyncSession, data: ProjectCreate) -> Project:
    api_key = generate_api_key()
    project = Project(
        name=data.name,
        description=data.description,
        api_key=api_key
    )
    db.add(project)
    await db.commit()
    await db.refresh(project)
    return project

async def get_project(db: AsyncSession, project_id: int):
    result = await db.execute(select(Project).where(Project.id == project_id))
    project = result.scalar_one_or_none()
    return project

async def get_projects(db: AsyncSession, skip: int = 0, limit: int = 50) -> List[Project]:
    result = await db.execute(select(Project).offset(skip).limit(limit))
    return result.scalars().all()

async def get_project_by_api_key(db: AsyncSession, api_key: str) -> Optional[Project]:
    result = await db.execute(select(Project).where(Project.api_key == api_key))
    return result.scalars().first()

async def update_project(db: AsyncSession, project_id: int, data: dict) -> Optional[Project]:
    project = await get_project(db, project_id)
    if not project:
        return None
    for field, value in data.items():
        setattr(project, field, value)
    await db.commit()
    await db.refresh(project)
    return project

async def delete_project(db: AsyncSession, project_id: int) -> bool:
    project = await get_project(db, project_id)
    if not project:
        return False

    await db.delete(project)
    await db.commit()
    return True

async def add_user_to_project(db: AsyncSession, project_id: int, user_id: int) -> bool:
    project = await get_project(db, project_id)
    user = await db.get(User, user_id)
    if not project or not user:
        return False
    if user not in project.users:
        project.users.append(user)
        await db.commit()

    return True

async def remove_user_from_project(db: AsyncSession, project_id: int, user_id: int) -> bool:
    project = await get_project(db, project_id)
    user = await db.get(User, user_id)
    if not project or not user:
        return False
    if user in project.users:
        project.users.remove(user)
        await db.commit()
    return True

async def get_project_users(db: AsyncSession, project_id: int) -> List[User]:
    project = await get_project(db, project_id)
    if not project:
        return []
    await db.refresh(project, attribute_names=["users"])
    return project.users

async def get_user_projects(db: AsyncSession, user_id: int) -> List[Project]:
    user = await db.get(User, user_id)
    if not user:
        return []
    await db.refresh(user, attribute_names=["projects"])
    return user.projects