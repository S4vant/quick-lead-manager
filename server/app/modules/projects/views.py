from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.modules.projects.schemas import ProjectCreate, ProjectUpdate, ProjectResponse
from app.modules.users.schemas import UserOut
from app.modules.projects import utils
from app.modules.leads import utils as leads_utils
from app.modules.leads.schemas import LeadOut

router = APIRouter(prefix="/projects", tags=["Projects"])

@router.post("/", response_model=ProjectResponse)
async def create_project(data: ProjectCreate, db: AsyncSession = Depends(get_db)):
    project = await utils.create_project(db, data)
    return project

@router.get("/", response_model=list[ProjectResponse])
async def list_projects(db: AsyncSession = Depends(get_db), skip: int = 0, limit: int = 50):
    return await utils.get_projects(db, skip, limit)

@router.get("/{project_id}", response_model=ProjectResponse)
async def get_project(project_id: int, db: AsyncSession = Depends(get_db)):
    project = await utils.get_project(db, project_id)
    if not project:
        raise HTTPException(404, "Project not found")
    return project

@router.put("/{project_id}", response_model=ProjectResponse)
async def update_project(project_id: int, data: ProjectUpdate, db: AsyncSession = Depends(get_db)):
    update_data = data.dict(exclude_unset=True)
    project = await utils.update_project(db, project_id, update_data)
    if not project:
        raise HTTPException(404, "Project not found")
    return project

@router.delete("/{project_id}")
async def delete_project(project_id: int, db: AsyncSession = Depends(get_db)):
    success = await utils.delete_project(db, project_id)
    if not success:
        raise HTTPException(404, "Project not found")
    return {"status": "deleted"}

# ------------------------ Project Leads ------------------------
@router.get("/{project_id}/leads", response_model=list[LeadOut])
async def get_project_leads(
    project_id: int,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db)
):
    leads = await leads_utils.get_leads_by_project(db, project_id, skip, limit)
    return [
        LeadOut(**lead.__dict__, project=project)
        for lead, project in leads
    ]

# ------------------------ Project Users (Relations) ------------------------
@router.get("/{project_id}/users", response_model=list[UserOut])
async def get_project_users(project_id: int, db: AsyncSession = Depends(get_db)):
    users = await utils.get_project_users(db, project_id)
    return users

@router.put("/{project_id}/users/{user_id}")
async def add_user(project_id: int, user_id: int, db: AsyncSession = Depends(get_db)):
    success = await utils.add_user_to_project(db, project_id, user_id)
    if not success:
        raise HTTPException(status_code=400, detail="Failed to add user to project")
    return {"status": "user added to project"}

@router.delete("/{project_id}/users/{user_id}")
async def remove_user_from_project(project_id: int, user_id: int, db: AsyncSession = Depends(get_db)):
    success = await utils.remove_user_from_project(db, project_id, user_id)
    if not success:
        raise HTTPException(400, "Failed to remove user from project")
    return {"status": "user removed from project"}
