from fastapi import APIRouter, Query, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.db import get_db
from app.modules.leads.schemas import LeadCreate, LeadUpdate, LeadOut
from app.modules.leads import utils

router = APIRouter(prefix="/leads", tags=["Leads"])

@router.post("/", response_model=LeadOut)
async def create_lead(data: LeadCreate, db: AsyncSession = Depends(get_db)):
    try:
        return await utils.create_lead(db, data)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/", response_model=List[LeadOut])
async def list_leads(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    db: AsyncSession = Depends(get_db)
):
    return await utils.get_leads(db, skip, limit)

@router.get("/project/{project_id}", response_model=List[LeadOut])
async def get_project_leads(
    project_id: int,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    db: AsyncSession = Depends(get_db)
):
    leads = await utils.get_leads_by_project(db, project_id, skip, limit)
    return leads

@router.get("/{lead_id}", response_model=LeadOut)
async def get_lead(lead_id: int, db: AsyncSession = Depends(get_db)):
    lead = await utils.get_lead(db, lead_id)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead

@router.patch("/{lead_id}", response_model=LeadOut)
async def update_lead(lead_id: int, data: LeadUpdate, db: AsyncSession = Depends(get_db)):
    updated = await utils.update_lead(db, lead_id, data)
    if not updated:
        raise HTTPException(status_code=404, detail="Lead not found")
    return updated

@router.delete("/{lead_id}")
async def delete_lead(lead_id: int, db: AsyncSession = Depends(get_db)):
    if not await utils.delete_lead(db, lead_id):
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"message": "Lead deleted"}