from fastapi import APIRouter, Query, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List, Optional

from app.core.db import get_db
from app.models.project import Project as ProjectModel
from app.modules.leads.schemas import LeadCreate, LeadUpdate, LeadOut, Project as ProjectSchema
from app.modules.leads import utils
from app.core.rabbit import publish_lead
router = APIRouter(prefix="/leads", tags=["Leads"])

@router.post("/")
async def create_lead(data: LeadCreate, db: AsyncSession = Depends(get_db)):
    """
    Публикуем лид в очередь RabbitMQ для асинхронной обработки воркером
    """
    try:
        project_id = getattr(data, "project_id")
        project_exist = await db.scalar(select(ProjectModel).where(ProjectModel.id == project_id))
        if project_exist is None:
            raise HTTPException(status_code=400, detail="Project not found")
        lead_obj, project = await utils.create_lead(db, data)
        return LeadOut(
            **lead_obj.__dict__,
            project=project)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/", response_model=List[LeadOut])
async def list_leads(
        name: Optional[str] = Query(None),
        email: Optional[str] = Query(None),
        phone: Optional[str] = Query(None),
        status: Optional[str] = Query(None),
        project_id: Optional[int] = Query(None),
        skip: int = Query(0, ge=0),
        limit: int = Query(100, ge=1, le=500),
        db: AsyncSession = Depends(get_db)):
    leads_with_projects = await utils.get_leads(
        db, skip, limit, name, email, phone, status, project_id
    )
    return [
        LeadOut(**lead.__dict__, project=project)
        for lead, project in leads_with_projects
    ]

@router.get("/{lead_id}", response_model=LeadOut)
async def get_lead(lead_id: int, db: AsyncSession = Depends(get_db)):
    lead = await utils.get_lead(db, lead_id)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    result = await db.execute(select(ProjectModel).where(ProjectModel.id == lead.project_id))
    project = result.scalar()
    return LeadOut(
        **lead.__dict__,
        project=ProjectSchema(id=project.id, name=project.name))

@router.patch("/{lead_id}", response_model=LeadOut)
async def update_lead(lead_id: int, data: LeadUpdate, db: AsyncSession = Depends(get_db)):
    updated = await utils.update_lead(db, lead_id, data.model_dump(exclude_unset=True))
    if not updated:
        raise HTTPException(status_code=404, detail="Lead not found")
    result = await db.execute(select(ProjectModel).where(ProjectModel.id == updated.project_id))
    project = result.scalar()
    return LeadOut(
        **updated.__dict__,
        project=ProjectSchema(id=project.id, name=project.name))

@router.delete("/{lead_id}")
async def delete_lead(lead_id: int, db: AsyncSession = Depends(get_db)):
    if not await utils.delete_lead(db, lead_id):
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"message": "Lead deleted"}