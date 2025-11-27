from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import date, timedelta
from app.core.db import get_db
from app.modules.metrics.utils import get_users_stats, get_leads_stats, get_projects_stats

router = APIRouter(prefix="/metrics", tags=["Metrics"])


@router.get("/users")
async def get_users_metrics(
        days_ago: int = Query(None, description="Количество дней назад (например: 1 для вчера, 2 для позавчера)"),
        db: AsyncSession = Depends(get_db)
):
    custom_date = None
    if days_ago is not None:
        custom_date = date.today() - timedelta(days=days_ago)

    return await get_users_stats(db, custom_date)


@router.get("/leads")
async def get_leads_metrics(
        days_ago: int = Query(None, description="Количество дней назад (например: 1 для вчера, 2 для позавчера)"),
        db: AsyncSession = Depends(get_db)
):
    custom_date = None
    if days_ago is not None:
        custom_date = date.today() - timedelta(days=days_ago)

    return await get_leads_stats(db, custom_date)


@router.get("/projects")
async def get_projects_metrics(
        days_ago: int = Query(None, description="Количество дней назад (например: 1 для вчера, 2 для позавчера)"),
        db: AsyncSession = Depends(get_db)
):
    custom_date = None
    if days_ago is not None:
        custom_date = date.today() - timedelta(days=days_ago)

    return await get_projects_stats(db, custom_date)