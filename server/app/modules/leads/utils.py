from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_
from app.models.lead import Lead
from app.models.project import Project as ProjectModel
from app.modules.leads.schemas import LeadCreate, LeadUpdate, Project as ProjectSchema
from typing import List, Optional

async def create_lead(db: AsyncSession, data: LeadCreate) -> tuple[Lead, ProjectSchema]:
    lead = Lead(**data.model_dump())
    db.add(lead)
    await db.commit()
    await db.refresh(lead)
    result = await db.execute(select(ProjectModel).where(ProjectModel.id == lead.project_id))
    project = result.scalar()
    return lead, ProjectSchema(id=project.id, name=project.name)

async def get_leads(
    db: AsyncSession,
    skip: int = 0,
    limit: int = 100,
    name: Optional[str] = None,
    email: Optional[str] = None,
    phone: Optional[str] = None,
    status: Optional[str] = None,
    project_id: Optional[int] = None,
) -> List[tuple[Lead, ProjectSchema]]:
    query = select(Lead, ProjectModel).join(ProjectModel, Lead.project_id == ProjectModel.id)
    filters = []

    if name and name.strip():
        filters.append(Lead.name.ilike(f"%{name.strip()}%"))
    if email and email.strip():
        filters.append(Lead.email.ilike(f"%{email.strip()}%"))
    if phone and phone.strip():
        filters.append(Lead.phone.ilike(f"%{phone.strip()}%"))
    if status and status.strip():
        filters.append(Lead.status == status.strip())
    if project_id is not None:
        filters.append(Lead.project_id == project_id)

    if filters:
        query = query.where(*filters)

    query = query.order_by(Lead.id.desc()).offset(skip).limit(limit)
    result = await db.execute(query)
    return [
        (lead, ProjectSchema(id=project.id, name=project.name))
        for lead, project in result.all()
    ]

async def get_leads_by_project(
    db: AsyncSession,
    project_id: int,
    skip: int = 0,
    limit: int = 100,
) -> List[tuple[Lead, ProjectSchema]]:
    return await get_leads(db, skip=skip, limit=limit, project_id=project_id)


async def get_lead(db: AsyncSession, lead_id: int) -> Optional[Lead]:
    result = await db.execute(select(Lead).where(Lead.id == lead_id))
    return result.scalars().first()

async def update_lead(db: AsyncSession, lead_id: int, data: dict) -> Optional[Lead]:
    lead = await get_lead(db, lead_id)
    if not lead: return None
    for field, value in data.items():
        setattr(lead, field, value)
    await db.commit()
    await db.refresh(lead)
    return lead

async def delete_lead(db: AsyncSession, lead_id: int) -> bool:
    lead = await get_lead(db, lead_id)
    if not lead: return False

    await db.delete(lead)
    await db.commit()
    return True