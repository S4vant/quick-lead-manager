from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from datetime import datetime, timedelta, date
from app.modules.metrics.schemas import MetricsResponse, PeriodStats
from app.models.project import Project
from app.models.lead import Lead
from app.models.user import User

async def get_metrics(db: AsyncSession, model, custom_date: date = None) -> MetricsResponse:
    now = datetime.now()
    last_24h = await db.execute(
        select(func.count(model.id)).where(
            model.created_at >= (now - timedelta(hours=24))
        )
    )
    last_week = await db.execute(
        select(func.count(model.id)).where(
            model.created_at >= (now - timedelta(days=7))
        )
    )
    last_month = await db.execute(
        select(func.count(model.id)).where(
            model.created_at >= (now - timedelta(days=30))
        )
    )
    last_90_days = await db.execute(
        select(func.count(model.id)).where(
            model.created_at >= (now - timedelta(days=90))
        )
    )
    last_year = await db.execute(
        select(func.count(model.id)).where(
            model.created_at >= (now - timedelta(days=365))
        )
    )
    custom_period = None
    if custom_date:
        start_of_day = datetime.combine(custom_date, datetime.min.time())
        end_of_day = datetime.combine(custom_date, datetime.max.time())
        custom_count = await db.execute(
            select(func.count(model.id)).where(
                model.created_at >= start_of_day,
                model.created_at <= end_of_day
            )
        )
        custom_period = PeriodStats(
            period_count=custom_count.scalar() or 0,
            period_name=f"За {custom_date}"
        )
    return MetricsResponse(
        last_24_hours=last_24h.scalar() or 0,
        last_week=last_week.scalar() or 0,
        last_month=last_month.scalar() or 0,
        last_90_days=last_90_days.scalar() or 0,
        last_year=last_year.scalar() or 0,
        custom_period=custom_period
    )

async def get_users_stats(db: AsyncSession, custom_date: date = None) -> MetricsResponse:
    return await get_metrics(db, User, custom_date)

async def get_leads_stats(db: AsyncSession, custom_date: date = None) -> MetricsResponse:
    return await get_metrics(db, Lead, custom_date)

async def get_projects_stats(db: AsyncSession, custom_date: date = None) -> MetricsResponse:
    return await get_metrics(db, Project, custom_date)