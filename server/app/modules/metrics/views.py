from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.db import get_db
from typing import List
from app.modules.metrics.schemas import ProjectsTimeSeriesPoint, LeadsTimeSeriesPoint, UsersTimeSeriesPoint
from app.modules.metrics.utils import get_projects_count, get_leads_count, get_users_count
from app.models.project import Project
from app.models.lead import Lead
from app.models.user import User

router = APIRouter(prefix="/metrics", tags=["Metrics"])

@router.get("/projects", response_model=List[ProjectsTimeSeriesPoint])
async def get_projects_metrics(
    days: int = 30,
    db: AsyncSession = Depends(get_db)
):
    return await get_projects_count(db, days)

@router.get("/leads", response_model=List[LeadsTimeSeriesPoint])
async def get_leads_metrics(
    days: int = 30,
    db: AsyncSession = Depends(get_db)
):
    return await get_leads_count(db, days)

@router.get("/users", response_model=List[UsersTimeSeriesPoint])
async def get_users_metrics(
    days: int = 30,
    db: AsyncSession = Depends(get_db)
):
    return await get_users_count(db, days)