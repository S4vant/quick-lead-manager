from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, and_
from datetime import datetime, date, timedelta
from typing import Dict, List, Tuple
from app.models.user import User
from app.models.project import Project
from app.models.lead import Lead
from app.modules.metrics.schemas import (
    DailyMetric, MetricTimeSeries,
    MonthlyMetric, MonthlyTimeSeries,
    RolesMonthlyMetric, RolesTimeSeries
)

def _get_date_range(days: int = 360) -> Tuple[date, date]:
    end_date = date.today()
    return end_date - timedelta(days=days), end_date

def _get_last_12_months() -> List[Tuple[int, int]]:
    current = datetime.now()
    return [
        ((current.year - (i // 12)), (current.month - (i % 12)) or 12)
        for i in range(12)
    ]

async def _get_daily_counts(db: AsyncSession, model, start_date: date, end_date: date) -> Dict[date, int]:
    result = await db.execute(
        select(
            func.date(model.created_at).label('date'),
            func.count(model.id).label('count')
        ).where(
            and_(
                func.date(model.created_at) >= start_date,
                func.date(model.created_at) <= end_date
            )
        ).group_by(func.date(model.created_at))
    )
    return {row.date: row.count for row in result.fetchall()}

async def _get_monthly_counts(db: AsyncSession, model, **filters) -> Dict[Tuple[int, int], int]:
    query = select(
        func.extract('year', model.created_at).label('year'),
        func.extract('month', model.created_at).label('month'),
        func.count(model.id).label('count')
    )
    if filters:
        query = query.where(and_(*[getattr(model, k) == v for k, v in filters.items()]))
    query = query.group_by(
        func.extract('year', model.created_at),
        func.extract('month', model.created_at)
    )
    result = await db.execute(query)
    return {(int(row.year), int(row.month)): row.count for row in result.fetchall()}

async def get_stats(db: AsyncSession, days: int = 360) -> MetricTimeSeries:
    start_date, end_date = _get_date_range(days)
    users_data = await _get_daily_counts(db, User, start_date, end_date)
    projects_data = await _get_daily_counts(db, Project, start_date, end_date)
    leads_data = await _get_daily_counts(db, Lead, start_date, end_date)
    all_dates = sorted(set(users_data.keys()) | set(projects_data.keys()) | set(leads_data.keys()))

    combined_data = [
        DailyMetric(
            date=date_val,
            users_count=users_data.get(date_val, 0),
            projects_count=projects_data.get(date_val, 0),
            leads_count=leads_data.get(date_val, 0)
        )
        for date_val in all_dates
    ]
    return MetricTimeSeries(data=combined_data)

async def get_users_monthly_stats(db: AsyncSession) -> MonthlyTimeSeries:
    months = _get_last_12_months()
    users_data = await _get_monthly_counts(db, User)
    data = [
        MonthlyMetric(
            month=f"{year}-{month:02d}",
            mean_users=users_data.get((year, month), 0)
        )
        for year, month in reversed(months)
    ]
    return MonthlyTimeSeries(data=data)

async def get_roles_monthly_stats(db: AsyncSession) -> RolesTimeSeries:
    months = _get_last_12_months()
    managers_data = await _get_monthly_counts(db, User, role_id=1)
    operators_data = await _get_monthly_counts(db, User, role_id=2)
    clients_data = await _get_monthly_counts(db, User, role_id=3)

    data = [
        RolesMonthlyMetric(
            date=f"{year}-{month:02d}",
            managers_count=managers_data.get((year, month), 0),
            operators_count=operators_data.get((year, month), 0),
            clients_count=clients_data.get((year, month), 0)
        )
        for year, month in reversed(months)
    ]
    return RolesTimeSeries(data=data)