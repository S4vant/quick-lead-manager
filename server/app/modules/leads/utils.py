from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.lead import Lead
from app.modules.leads.schemas import LeadCreate, LeadUpdate
from typing import List, Optional

async def create_lead(db: AsyncSession, data: LeadCreate) -> Lead:
    lead = Lead(**data.model_dump())
    db.add(lead)
    await db.commit()
    await db.refresh(lead)
    return lead

async def get_lead(db: AsyncSession, lead_id: int) -> Optional[Lead]:
    result = await db.execute(select(Lead).where(Lead.id == lead_id))
    return result.scalars().first()

async def get_leads(db: AsyncSession, skip: int = 0, limit: int = 100) -> List[Lead]:
    result = await db.execute(select(Lead).offset(skip).limit(limit))
    return result.scalars().all()

async def get_leads_by_project(db: AsyncSession, project_id: int, skip: int = 0, limit: int = 100) -> List[Lead]:
    result = await db.execute(
        select(Lead)
        .where(Lead.project_id == project_id)
        .offset(skip)
        .limit(limit)
    )
    return result.scalars().all()

async def update_lead(db: AsyncSession, lead_id: int, data: LeadUpdate) -> Optional[Lead]:
    lead = await get_lead(db, lead_id)
    if not lead:
        return None
    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(lead, field, value)
    await db.commit()
    await db.refresh(lead)
    return lead

async def delete_lead(db: AsyncSession, lead_id: int) -> bool:
    lead = await get_lead(db, lead_id)
    if not lead:
        return False
    await db.delete(lead)
    await db.commit()
    return True