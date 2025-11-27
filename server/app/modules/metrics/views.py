from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.db import get_db
from app.modules.metrics.schemas import MetricTimeSeries, MonthlyTimeSeries, RolesTimeSeries
from app.modules.metrics.utils import get_stats, get_users_monthly_stats, get_roles_monthly_stats

router = APIRouter(prefix="/metrics", tags=["Metrics"])

@router.get("/", response_model=MetricTimeSeries)
async def get_metrics(
    days: int = Query(360, description="Количество дней для анализа (по умолчанию 360)"),
    db: AsyncSession = Depends(get_db)):
    return await get_stats(db, days)

@router.get("/users/", response_model=MonthlyTimeSeries)
async def get_users_monthly_metrics(
    db: AsyncSession = Depends(get_db)):
    return await get_users_monthly_stats(db)

@router.get("/roles/", response_model=RolesTimeSeries)
async def get_roles_monthly_metrics(
    db: AsyncSession = Depends(get_db)):
    return await get_roles_monthly_stats(db)