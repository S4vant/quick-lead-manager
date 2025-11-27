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
        project_id: Optional[int] = None
) -> List[tuple[Lead, ProjectSchema]]:

    query = select(Lead, ProjectModel).join(ProjectModel, Lead.project_id == ProjectModel.id)
    filters = []
    if name:
        filters.append(Lead.name.ilike(f"%{name}%"))
    if email:
        filters.append(Lead.email.ilike(f"%{email}%"))
    if phone:
        filters.append(Lead.phone.ilike(f"%{phone}%"))
    if status:
        filters.append(Lead.status == status)
    if project_id:
        filters.append(Lead.project_id == project_id)
    if filters:
        query = query.where(or_(*filters))

    result = await db.execute(query.offset(skip).limit(limit))
    return [
        (lead, ProjectSchema(id=project.id, name=project.name))
        for lead, project in result.all()
    ]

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