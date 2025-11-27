from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from datetime import date, timedelta
from typing import List
from app.modules.metrics.schemas import ProjectsTimeSeriesPoint, LeadsTimeSeriesPoint, UsersTimeSeriesPoint
from app.models.project import Project
from app.models.lead import Lead
from app.models.user import User

async def get_projects_count(db: AsyncSession, days: int = 30) -> List[ProjectsTimeSeriesPoint]:
    end_date = date.today()
    start_date = end_date - timedelta(days=days)
    result = await db.execute(
        select(
            func.date(Project.created_at).label('date'),
            func.count(Project.id).label('projects_count')
        ).where(
            Project.created_at >= start_date,
            Project.created_at <= end_date
        ).group_by(func.date(Project.created_at))
    )
    return [ProjectsTimeSeriesPoint(date=row.date, projects_count=row.projects_count) for row in result]


async def get_leads_count(db: AsyncSession, days: int = 30) -> List[LeadsTimeSeriesPoint]:
    end_date = date.today()
    start_date = end_date - timedelta(days=days)
    result = await db.execute(
        select(
            func.date(Lead.created_at).label('date'),
            func.count(Lead.id).label('leads_count')
        ).where(
            Lead.created_at >= start_date,
            Lead.created_at <= end_date
        ).group_by(func.date(Lead.created_at))
    )
    return [LeadsTimeSeriesPoint(date=row.date, leads_count=row.leads_count) for row in result]

async def get_users_count(db: AsyncSession, days: int = 30) -> List[UsersTimeSeriesPoint]:
    return []